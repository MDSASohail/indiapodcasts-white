// client/src/pages/admin/pages/AdminMessages.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdMail, MdSearch, MdFilterList, MdClose,
  MdCheckCircle, MdMarkEmailRead, MdReply,
  MdDelete, MdPhone, MdVisibility, MdCircle,
  MdRefresh
} from 'react-icons/md'
import {
  adminFetchAllMessages,
  adminUpdateMessageStatus,
  adminDeleteMessage,
} from '@store/slices/messagesSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

function StatusBadge({ status }) {
  const map = {
    unread:  { cls: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20', icon: MdCircle,        label: 'Unread'  },
    read:    { cls: 'bg-blue-400/10   text-blue-400   border-blue-400/20',   icon: MdMarkEmailRead, label: 'Read'    },
    replied: { cls: 'bg-green-400/10  text-green-400  border-green-400/20',  icon: MdCheckCircle,   label: 'Replied' },
  }
  const { cls, icon: Icon, label } = map[status] || map.unread
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${cls}`}>
      <Icon className="text-xs" />{label}
    </span>
  )
}

function Toast({ message, type, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, x: '-50%' }}
      animate={{ opacity: 1, y: 0,  x: '-50%' }}
      exit={{   opacity: 0, y: 40,  x: '-50%' }}
      className={`fixed bottom-6 left-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-sm font-medium border
        ${type === 'success'
          ? 'bg-green-400/10 border-green-400/20 text-green-400'
          : 'bg-red-400/10 border-red-400/20 text-red-400'}`}
    >
      {message}
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100"><MdClose className="text-base" /></button>
    </motion.div>
  )
}

function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl"
      >
        <h3 className="font-heading font-semibold text-white text-base mb-2">Confirm Delete</h3>
        <p className="text-muted text-sm mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-medium">Delete</button>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Message Detail Modal ─────────────────────────────────────────────────────

function MessageDetailModal({ message, onUpdateStatus, onClose }) {
  const [replyText, setReplyText] = useState('')
  const [sending, setSending]     = useState(false)

  const handleSendReply = async () => {
    if (!replyText.trim()) return
    setSending(true)
    await new Promise(r => setTimeout(r, 800))
    setSending(false)
    onUpdateStatus(message._id, 'replied')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.96, y: 16  }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MdMail className="text-primary text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white text-sm truncate max-w-[260px]">
              {message.subject}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Sender */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold text-sm font-heading">{message.name?.charAt(0)}</span>
              </div>
              <div>
                <p className="text-white font-medium text-sm">{message.name}</p>
                <p className="text-muted text-xs">{message.email}</p>
                {message.phone && (
                  <p className="text-muted text-xs flex items-center gap-1 mt-0.5">
                    <MdPhone className="text-sm" /> {message.phone}
                  </p>
                )}
              </div>
            </div>
            <div className="flex-shrink-0 text-right">
              <StatusBadge status={message.status} />
              <p className="text-muted text-xs mt-1">{new Date(message.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Message */}
          <div className="bg-darker border border-border rounded-xl p-4">
            <p className="text-white/90 text-sm leading-relaxed">{message.message}</p>
          </div>

          {/* Status actions */}
          <div className="flex gap-2">
            <button
              onClick={() => onUpdateStatus(message._id, 'read')}
              disabled={message.status === 'read' || message.status === 'replied'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-400/10 border border-blue-400/20 text-blue-400 hover:bg-blue-400/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <MdMarkEmailRead className="text-sm" /> Mark as Read
            </button>
            <button
              onClick={() => onUpdateStatus(message._id, 'replied')}
              disabled={message.status === 'replied'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-green-400/10 border border-green-400/20 text-green-400 hover:bg-green-400/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <MdCheckCircle className="text-sm" /> Mark as Replied
            </button>
          </div>

          {/* Quick reply */}
          <div className="border-t border-border pt-5">
            <p className="text-xs font-medium text-white/80 mb-2 flex items-center gap-2">
              <MdReply className="text-base text-primary" />
              Quick Reply to {message.email}
            </p>
            <textarea
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              rows={4}
              placeholder={`Hi ${message.name?.split(' ')[0]},\n\nThank you for reaching out...`}
              className="w-full bg-darker border border-border rounded-xl px-4 py-3 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
            />
            <div className="flex gap-3 mt-3 justify-end">
              <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all">Cancel</button>
              <button
                onClick={handleSendReply}
                disabled={!replyText.trim() || sending}
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {sending
                  ? <><span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" /> Sending…</>
                  : <><MdReply className="text-base" /> Send Reply</>
                }
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10

export default function AdminMessages() {
  const dispatch = useDispatch()
  const { adminAll: messages, adminLoading, adminError } = useSelector(s => s.messages)

  const [search, setSearch]             = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [page, setPage]                 = useState(1)
  const [selected, setSelected]         = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast]               = useState(null)

  useEffect(() => {
    dispatch(adminFetchAllMessages())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const stats = {
    total:   messages.length,
    unread:  messages.filter(m => m.status === 'unread').length,
    read:    messages.filter(m => m.status === 'read').length,
    replied: messages.filter(m => m.status === 'replied').length,
  }

  const filtered = useMemo(() => {
    return messages.filter(m => {
      const matchSearch = m.name?.toLowerCase().includes(search.toLowerCase()) ||
                          m.subject?.toLowerCase().includes(search.toLowerCase()) ||
                          m.email?.toLowerCase().includes(search.toLowerCase())
      const matchStatus = filterStatus === 'all' || m.status === filterStatus
      return matchSearch && matchStatus
    })
  }, [messages, search, filterStatus])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage  = () => setPage(1)

  const handleUpdateStatus = async (id, status) => {
    try {
      await dispatch(adminUpdateMessageStatus({ id, status })).unwrap()
      const label = status.charAt(0).toUpperCase() + status.slice(1)
      showToast(`Message marked as ${label}.`)
      // Update selected if open
      setSelected(prev => prev?._id === id ? { ...prev, status } : prev)
    } catch (err) {
      showToast(err || 'Failed to update.', 'error')
    }
  }

  const handleDelete = async () => {
    try {
      await dispatch(adminDeleteMessage(deleteTarget._id)).unwrap()
      showToast('Message deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleOpenMessage = async (msg) => {
    if (msg.status === 'unread') {
      await handleUpdateStatus(msg._id, 'read')
    }
    setSelected(msg)
  }

  const handleMarkAllRead = async () => {
    const unread = messages.filter(m => m.status === 'unread')
    await Promise.all(unread.map(m => dispatch(adminUpdateMessageStatus({ id: m._id, status: 'read' }))))
    showToast(`${unread.length} messages marked as read.`)
  }

  if (adminLoading && messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading messages…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Messages</h1>
          <p className="text-muted text-sm mt-0.5">{stats.total} total messages</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => dispatch(adminFetchAllMessages())} className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all" title="Refresh">
            <MdRefresh className="text-lg" />
          </button>
          {stats.unread > 0 && (
            <button onClick={handleMarkAllRead} className="flex items-center gap-2 bg-blue-400/10 hover:bg-blue-400/20 border border-blue-400/20 text-blue-400 font-medium text-sm px-4 py-2.5 rounded-lg transition-all">
              <MdMarkEmailRead className="text-lg" /> Mark All Read ({stats.unread})
            </button>
          )}
        </div>
      </div>

      {adminError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">{adminError}</div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total',   value: stats.total,   cls: 'text-white',      bg: 'bg-white/5',      border: 'border-border'        },
          { label: 'Unread',  value: stats.unread,  cls: 'text-yellow-400', bg: 'bg-yellow-400/5', border: 'border-yellow-400/20' },
          { label: 'Read',    value: stats.read,    cls: 'text-blue-400',   bg: 'bg-blue-400/5',   border: 'border-blue-400/20'   },
          { label: 'Replied', value: stats.replied, cls: 'text-green-400',  bg: 'bg-green-400/5',  border: 'border-green-400/20'  },
        ].map(s => (
          <div key={s.label} className={`${s.bg} border ${s.border} rounded-xl px-4 py-3 flex items-center justify-between`}>
            <span className="text-sm text-muted">{s.label}</span>
            <span className={`font-heading font-bold text-xl ${s.cls}`}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input value={search} onChange={e => { setSearch(e.target.value); resetPage() }} placeholder="Search by name, email, or subject…" className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all" />
        </div>
        <div className="relative">
          <MdFilterList className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
          <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); resetPage() }} className="bg-card border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
            <option value="all">All Status</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
          </select>
        </div>
      </div>

      {/* Messages list */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="divide-y divide-border">
          <AnimatePresence mode="popLayout">
            {paginated.length === 0 ? (
              <div className="text-center py-16 text-muted">
                <MdMail className="text-4xl mx-auto mb-2 opacity-30" />
                <p className="text-sm">{adminLoading ? 'Loading…' : 'No messages found.'}</p>
              </div>
            ) : (
              paginated.map(msg => (
                <motion.div
                  key={msg._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`flex items-start gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors cursor-pointer group ${msg.status === 'unread' ? 'bg-yellow-400/[0.02]' : ''}`}
                  onClick={() => handleOpenMessage(msg)}
                >
                  <div className="flex-shrink-0 mt-1.5">
                    {msg.status === 'unread'
                      ? <span className="w-2 h-2 rounded-full bg-primary block" />
                      : <span className="w-2 h-2 rounded-full bg-transparent block" />
                    }
                  </div>
                  <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary text-sm font-bold font-heading">{msg.name?.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className={`text-sm truncate ${msg.status === 'unread' ? 'text-white font-semibold' : 'text-white/80 font-medium'}`}>{msg.name}</p>
                        <p className={`text-sm truncate mt-0.5 ${msg.status === 'unread' ? 'text-white/90' : 'text-white/60'}`}>{msg.subject}</p>
                        <p className="text-xs text-muted mt-0.5 line-clamp-1">{msg.message}</p>
                      </div>
                      <div className="flex-shrink-0 text-right space-y-1.5">
                        <p className="text-xs text-muted">{new Date(msg.createdAt).toLocaleDateString()}</p>
                        <StatusBadge status={msg.status} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" onClick={e => e.stopPropagation()}>
                    <button onClick={() => handleOpenMessage(msg)} className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all" title="View">
                      <MdVisibility className="text-base" />
                    </button>
                    <button onClick={() => handleUpdateStatus(msg._id, 'replied')} disabled={msg.status === 'replied'} className="p-1.5 rounded-md text-muted hover:text-green-400 hover:bg-green-400/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all" title="Mark replied">
                      <MdReply className="text-base" />
                    </button>
                    <button onClick={() => setDeleteTarget(msg)} className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all" title="Delete">
                      <MdDelete className="text-base" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-border">
            <p className="text-xs text-muted">Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}</p>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)} className={`w-7 h-7 rounded-md text-xs font-medium transition-all ${p === page ? 'bg-primary text-dark' : 'text-muted hover:text-white hover:bg-white/10'}`}>{p}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <MessageDetailModal
            message={selected}
            onUpdateStatus={handleUpdateStatus}
            onClose={() => setSelected(null)}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Delete message from "${deleteTarget.name}"?`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}