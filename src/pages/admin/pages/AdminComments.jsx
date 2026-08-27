// client/src/pages/admin/pages/AdminComments.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdComment, MdSearch, MdFilterList, MdClose,
  MdCheckCircle, MdCancel, MdSchedule, MdDelete,
  MdThumbUp, MdPodcasts, MdArticle, MdVisibility,
  MdRefresh
} from 'react-icons/md'
import {
  adminFetchAllComments,
  adminUpdateCommentStatus,
  adminDeleteComment,
} from '@store/slices/commentsSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

function StatusBadge({ status }) {
  const map = {
    approved: { cls: 'bg-green-400/10 text-green-400 border-green-400/20', icon: MdCheckCircle, label: 'Approved' },
    pending:  { cls: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20', icon: MdSchedule,  label: 'Pending'  },
    rejected: { cls: 'bg-red-400/10   text-red-400   border-red-400/20',   icon: MdCancel,     label: 'Rejected' },
  }
  const { cls, icon: Icon, label } = map[status] || map.pending
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${cls}`}>
      <Icon className="text-xs" />{label}
    </span>
  )
}

function ContentTypeBadge({ type }) {
  const map = {
    episode: { cls: 'bg-yellow-400/10 text-yellow-400', icon: MdPodcasts, label: 'Episode' },
    blog:    { cls: 'bg-blue-400/10   text-blue-400',   icon: MdArticle,  label: 'Blog'    },
  }
  const { cls, icon: Icon, label } = map[type] || map.blog
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${cls}`}>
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

// ─── Comment Detail Modal ─────────────────────────────────────────────────────

function CommentDetailModal({ comment, onUpdateStatus, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.96, y: 16  }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-lg shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="font-heading font-semibold text-white">Comment Detail</h2>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Author */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold text-sm font-heading">{comment.name?.charAt(0)}</span>
              </div>
              <div>
                <p className="text-white font-medium text-sm">{comment.name}</p>
                <p className="text-muted text-xs">{comment.email}</p>
              </div>
            </div>
            <StatusBadge status={comment.status} />
          </div>

          {/* Content */}
          <div className="bg-darker border border-border rounded-xl p-4">
            <p className="text-white/90 text-sm leading-relaxed">{comment.content}</p>
          </div>

          {/* Meta */}
          <div className="flex items-center justify-between text-xs text-muted">
            <div className="flex items-center gap-3">
              <ContentTypeBadge type={comment.contentType} />
              <span className="truncate max-w-[180px]">{comment.contentId}</span>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="flex items-center gap-1"><MdThumbUp className="text-sm" />{comment.likes || 0}</span>
              <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2 border-t border-border">
            <button
              onClick={() => { onUpdateStatus(comment._id, 'approved'); onClose() }}
              disabled={comment.status === 'approved'}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-green-400/10 border border-green-400/20 text-green-400 hover:bg-green-400/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <MdCheckCircle className="text-base" /> Approve
            </button>
            <button
              onClick={() => { onUpdateStatus(comment._id, 'rejected'); onClose() }}
              disabled={comment.status === 'rejected'}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-red-400/10 border border-red-400/20 text-red-400 hover:bg-red-400/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <MdCancel className="text-base" /> Reject
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10

export default function AdminComments() {
  const dispatch = useDispatch()
  const { adminAll: comments, adminLoading, adminError } = useSelector(s => s.comments)

  const [search, setSearch]             = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterType, setFilterType]     = useState('all')
  const [page, setPage]                 = useState(1)
  const [selected, setSelected]         = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast]               = useState(null)

  useEffect(() => {
    dispatch(adminFetchAllComments())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const stats = {
    total:    comments.length,
    pending:  comments.filter(c => c.status === 'pending').length,
    approved: comments.filter(c => c.status === 'approved').length,
    rejected: comments.filter(c => c.status === 'rejected').length,
  }

  const filtered = useMemo(() => {
    return comments.filter(c => {
      const matchSearch = c.name?.toLowerCase().includes(search.toLowerCase()) ||
                          c.content?.toLowerCase().includes(search.toLowerCase())
      const matchStatus = filterStatus === 'all' || c.status      === filterStatus
      const matchType   = filterType   === 'all' || c.contentType === filterType
      return matchSearch && matchStatus && matchType
    })
  }, [comments, search, filterStatus, filterType])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage  = () => setPage(1)

  const handleUpdateStatus = async (id, status) => {
    try {
      await dispatch(adminUpdateCommentStatus({ id, status })).unwrap()
      const label = status.charAt(0).toUpperCase() + status.slice(1)
      showToast(`Comment ${label}.`, status === 'rejected' ? 'error' : 'success')
    } catch (err) {
      showToast(err || 'Failed to update.', 'error')
    }
  }

  const handleDelete = async () => {
    try {
      await dispatch(adminDeleteComment(deleteTarget._id)).unwrap()
      showToast('Comment deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleApproveAllPending = async () => {
    const pending = comments.filter(c => c.status === 'pending')
    await Promise.all(pending.map(c => dispatch(adminUpdateCommentStatus({ id: c._id, status: 'approved' }))))
    showToast(`${pending.length} comments approved.`)
  }

  if (adminLoading && comments.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading comments…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Comments</h1>
          <p className="text-muted text-sm mt-0.5">{stats.total} total comments</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => dispatch(adminFetchAllComments())} className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all" title="Refresh">
            <MdRefresh className="text-lg" />
          </button>
          {stats.pending > 0 && (
            <button
              onClick={handleApproveAllPending}
              className="flex items-center gap-2 bg-green-400/10 hover:bg-green-400/20 border border-green-400/20 text-green-400 font-medium text-sm px-4 py-2.5 rounded-lg transition-all"
            >
              <MdCheckCircle className="text-lg" />
              Approve All Pending ({stats.pending})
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
          { label: 'Total',    value: stats.total,    cls: 'text-white',      bg: 'bg-white/5',      border: 'border-border'        },
          { label: 'Pending',  value: stats.pending,  cls: 'text-yellow-400', bg: 'bg-yellow-400/5', border: 'border-yellow-400/20' },
          { label: 'Approved', value: stats.approved, cls: 'text-green-400',  bg: 'bg-green-400/5',  border: 'border-green-400/20'  },
          { label: 'Rejected', value: stats.rejected, cls: 'text-red-400',    bg: 'bg-red-400/5',    border: 'border-red-400/20'    },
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
          <input value={search} onChange={e => { setSearch(e.target.value); resetPage() }} placeholder="Search by author or content…" className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all" />
        </div>
        <div className="relative">
          <MdFilterList className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
          <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); resetPage() }} className="bg-card border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
        <select value={filterType} onChange={e => { setFilterType(e.target.value); resetPage() }} className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
          <option value="all">All Types</option>
          <option value="episode">Episodes</option>
          <option value="blog">Blogs</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-darker">
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Author</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Comment</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Type</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Likes</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
                <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16 text-muted">
                      <MdComment className="text-4xl mx-auto mb-2 opacity-30" />
                      <p className="text-sm">{adminLoading ? 'Loading…' : 'No comments found.'}</p>
                    </td>
                  </tr>
                ) : (
                  paginated.map(comment => (
                    <motion.tr
                      key={comment._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`hover:bg-white/[0.02] transition-colors ${comment.status === 'pending' ? 'bg-yellow-400/[0.02]' : ''}`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-primary text-xs font-bold font-heading">{comment.name?.charAt(0)}</span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-white text-sm font-medium truncate">{comment.name}</p>
                            <p className="text-muted text-xs truncate">{comment.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 max-w-[240px]">
                        <p className="text-white/80 text-xs line-clamp-2 leading-relaxed">{comment.content}</p>
                        <p className="text-muted text-[10px] mt-1">{new Date(comment.createdAt).toLocaleDateString()}</p>
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <ContentTypeBadge type={comment.contentType} />
                      </td>
                      <td className="px-4 py-3.5 hidden lg:table-cell">
                        <span className="flex items-center gap-1 text-xs text-muted">
                          <MdThumbUp className="text-sm" /> {comment.likes || 0}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={comment.status} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => setSelected(comment)} className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all" title="View">
                            <MdVisibility className="text-base" />
                          </button>
                          <button onClick={() => handleUpdateStatus(comment._id, 'approved')} disabled={comment.status === 'approved'} className="p-1.5 rounded-md text-muted hover:text-green-400 hover:bg-green-400/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all" title="Approve">
                            <MdCheckCircle className="text-base" />
                          </button>
                          <button onClick={() => handleUpdateStatus(comment._id, 'rejected')} disabled={comment.status === 'rejected'} className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all" title="Reject">
                            <MdCancel className="text-base" />
                          </button>
                          <button onClick={() => setDeleteTarget(comment)} className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all" title="Delete">
                            <MdDelete className="text-base" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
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
          <CommentDetailModal
            comment={selected}
            onUpdateStatus={handleUpdateStatus}
            onClose={() => setSelected(null)}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Delete this comment by "${deleteTarget.name}"?`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}