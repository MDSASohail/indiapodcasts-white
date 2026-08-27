// client/src/pages/admin/pages/AdminPitches.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdMicNone, MdSearch, MdFilterList, MdClose,
  MdCheckCircle, MdCancel, MdSchedule, MdDelete,
  MdVisibility, MdCircle, MdPerson, MdNotes,
  MdStar, MdRefresh
} from 'react-icons/md'
import {
  adminFetchAllPitches,
  adminUpdatePitchStatus,
  adminDeletePitch,
} from '@store/slices/pitchesSlice'
import { fetchCategories } from '@store/slices/categoriesSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

const DUMMY_CATEGORIES = ['Business', 'Technology', 'Health', 'Education', 'Finance', 'Society']

function StatusBadge({ status }) {
  const map = {
    pending:  { cls: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20', icon: MdCircle,      label: 'Pending'  },
    reviewed: { cls: 'bg-blue-400/10   text-blue-400   border-blue-400/20',   icon: MdSchedule,    label: 'Reviewed' },
    approved: { cls: 'bg-green-400/10  text-green-400  border-green-400/20',  icon: MdCheckCircle, label: 'Approved' },
    rejected: { cls: 'bg-red-400/10    text-red-400    border-red-400/20',    icon: MdCancel,      label: 'Rejected' },
  }
  const { cls, icon: Icon, label } = map[status] || map.pending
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

// ─── Pitch Detail Modal ───────────────────────────────────────────────────────

function PitchDetailModal({ pitch, onUpdateStatus, onClose }) {
  const [notes, setNotes]   = useState(pitch.notes || '')
  const [saving, setSaving] = useState(false)

  const handleSaveNotes = async () => {
    setSaving(true)
    await onUpdateStatus(pitch._id, pitch.status, notes)
    setSaving(false)
  }

  const STATUS_ACTIONS = [
    { status: 'reviewed', label: 'Mark Reviewed', cls: 'bg-blue-400/10 border-blue-400/20 text-blue-400 hover:bg-blue-400/20',   icon: MdSchedule    },
    { status: 'approved', label: 'Approve',       cls: 'bg-green-400/10 border-green-400/20 text-green-400 hover:bg-green-400/20', icon: MdCheckCircle },
    { status: 'rejected', label: 'Reject',        cls: 'bg-red-400/10 border-red-400/20 text-red-400 hover:bg-red-400/20',        icon: MdCancel      },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.96, y: 16  }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-400/10 border border-purple-400/20 flex items-center justify-center">
              <MdMicNone className="text-purple-400 text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white text-sm">Guest Pitch</h2>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={pitch.status} />
            <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1"><MdClose className="text-xl" /></button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Pitcher */}
          <div className="flex items-start gap-4 p-4 bg-darker border border-border rounded-xl">
            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-bold text-base font-heading">{pitch.name?.charAt(0)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold text-base">{pitch.name}</h3>
              <p className="text-muted text-sm">{pitch.designation} · {pitch.organization}</p>
              <p className="text-muted text-xs mt-1">{pitch.email}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="text-xs text-white/50 bg-white/5 px-2 py-1 rounded-md">{pitch.category}</span>
              <p className="text-muted text-xs mt-1">{new Date(pitch.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Topic */}
          <div>
            <p className="text-xs font-medium text-muted mb-2 flex items-center gap-1.5">
              <MdMicNone className="text-primary text-sm" /> Proposed Topic
            </p>
            <div className="bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
              <p className="text-white font-medium text-sm leading-relaxed">{pitch.topic}</p>
            </div>
          </div>

          {/* Bio */}
          {pitch.bio && (
            <div>
              <p className="text-xs font-medium text-muted mb-2 flex items-center gap-1.5">
                <MdPerson className="text-blue-400 text-sm" /> About the Guest
              </p>
              <div className="bg-darker border border-border rounded-xl px-4 py-3">
                <p className="text-white/80 text-sm leading-relaxed">{pitch.bio}</p>
              </div>
            </div>
          )}

          {/* Status actions */}
          <div>
            <p className="text-xs font-medium text-muted mb-3">Update Status</p>
            <div className="flex flex-wrap gap-2">
              {STATUS_ACTIONS.map(action => (
                <button
                  key={action.status}
                  onClick={() => onUpdateStatus(pitch._id, action.status, notes)}
                  disabled={pitch.status === action.status}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border transition-all disabled:opacity-40 disabled:cursor-not-allowed ${action.cls}`}
                >
                  <action.icon className="text-sm" />
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="border-t border-border pt-5">
            <p className="text-xs font-medium text-white/80 mb-2 flex items-center gap-1.5">
              <MdNotes className="text-primary text-sm" />
              Internal Notes
              <span className="text-muted font-normal">(not visible to applicant)</span>
            </p>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={3}
              placeholder="Add internal notes, follow-up reminders..."
              className="w-full bg-darker border border-border rounded-xl px-4 py-3 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
            />
            <div className="flex justify-end mt-2">
              <button
                onClick={handleSaveNotes}
                disabled={saving || notes === pitch.notes}
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {saving ? <><span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" /> Saving…</> : 'Save Notes'}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 6

export default function AdminPitches() {
  const dispatch = useDispatch()
  const { adminAll: pitches, adminLoading, adminError } = useSelector(s => s.pitches)
  const { all: categories } = useSelector(s => s.categories)

  const [search, setSearch]               = useState('')
  const [filterStatus, setFilterStatus]   = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [page, setPage]                   = useState(1)
  const [selected, setSelected]           = useState(null)
  const [deleteTarget, setDeleteTarget]   = useState(null)
  const [toast, setToast]                 = useState(null)

  useEffect(() => {
    dispatch(adminFetchAllPitches())
    dispatch(fetchCategories())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const stats = {
    total:    pitches.length,
    pending:  pitches.filter(p => p.status === 'pending').length,
    reviewed: pitches.filter(p => p.status === 'reviewed').length,
    approved: pitches.filter(p => p.status === 'approved').length,
    rejected: pitches.filter(p => p.status === 'rejected').length,
  }

  const filtered = useMemo(() => {
    return pitches.filter(p => {
      const matchSearch   = p.name?.toLowerCase().includes(search.toLowerCase()) ||
                            p.topic?.toLowerCase().includes(search.toLowerCase()) ||
                            p.organization?.toLowerCase().includes(search.toLowerCase())
      const matchStatus   = filterStatus   === 'all' || p.status   === filterStatus
      const matchCategory = filterCategory === 'all' || p.category === filterCategory
      return matchSearch && matchStatus && matchCategory
    })
  }, [pitches, search, filterStatus, filterCategory])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage  = () => setPage(1)

  const handleUpdateStatus = async (id, status, notes) => {
    try {
      await dispatch(adminUpdatePitchStatus({ id, status, notes })).unwrap()
      const label = status.charAt(0).toUpperCase() + status.slice(1)
      showToast(`Pitch ${label}.`, status === 'rejected' ? 'error' : 'success')
      // Update selected modal if open
      setSelected(prev => prev?._id === id ? { ...prev, status, notes } : prev)
    } catch (err) {
      showToast(err || 'Failed to update.', 'error')
    }
  }

  const handleDelete = async () => {
    try {
      await dispatch(adminDeletePitch(deleteTarget._id)).unwrap()
      showToast('Pitch deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  if (adminLoading && pitches.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading pitches…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Guest Pitches</h1>
          <p className="text-muted text-sm mt-0.5">{stats.total} total submissions</p>
        </div>
        <button onClick={() => dispatch(adminFetchAllPitches())} className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all" title="Refresh">
          <MdRefresh className="text-lg" />
        </button>
      </div>

      {adminError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">{adminError}</div>
      )}

      {/* Stats - clickable to filter */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Pending',  value: stats.pending,  cls: 'text-yellow-400', bg: 'bg-yellow-400/5', border: 'border-yellow-400/20' },
          { label: 'Reviewed', value: stats.reviewed, cls: 'text-blue-400',   bg: 'bg-blue-400/5',   border: 'border-blue-400/20'   },
          { label: 'Approved', value: stats.approved, cls: 'text-green-400',  bg: 'bg-green-400/5',  border: 'border-green-400/20'  },
          { label: 'Rejected', value: stats.rejected, cls: 'text-red-400',    bg: 'bg-red-400/5',    border: 'border-red-400/20'    },
        ].map(s => (
          <button
            key={s.label}
            onClick={() => { setFilterStatus(s.label.toLowerCase()); resetPage() }}
            className={`${s.bg} border ${s.border} rounded-xl px-4 py-3 flex items-center justify-between hover:opacity-80 transition-opacity text-left`}
          >
            <span className="text-sm text-muted">{s.label}</span>
            <span className={`font-heading font-bold text-xl ${s.cls}`}>{s.value}</span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input value={search} onChange={e => { setSearch(e.target.value); resetPage() }} placeholder="Search by name, topic, or organization…" className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all" />
        </div>
        <div className="relative">
          <MdFilterList className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
          <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); resetPage() }} className="bg-card border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
        <select value={filterCategory} onChange={e => { setFilterCategory(e.target.value); resetPage() }} className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
          <option value="all">All Categories</option>
          {(categories.length > 0 ? categories : DUMMY_CATEGORIES.map(c => ({ _id: c, name: c }))).map(c => (
            <option key={c._id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted">
          <MdMicNone className="text-5xl mx-auto mb-3 opacity-20" />
          <p className="text-sm">No pitches found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {paginated.map((pitch, idx) => (
              <motion.div
                key={pitch._id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                className={`bg-card border rounded-xl p-5 hover:border-white/20 transition-all ${pitch.status === 'pending' ? 'border-yellow-400/20' : 'border-border'}`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold font-heading">{pitch.name?.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{pitch.name}</p>
                      <p className="text-muted text-xs">{pitch.designation} · {pitch.organization}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right space-y-1">
                    <StatusBadge status={pitch.status} />
                    <p className="text-muted text-[10px]">{new Date(pitch.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="bg-darker border border-border rounded-lg px-3 py-2.5 mb-3">
                  <p className="text-xs text-muted mb-1 flex items-center gap-1"><MdMicNone className="text-primary text-sm" /> Proposed Topic</p>
                  <p className="text-white text-sm font-medium leading-snug line-clamp-2">{pitch.topic}</p>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs text-white/60 bg-white/5 px-2 py-0.5 rounded-md">{pitch.category}</span>
                  {pitch.notes && (
                    <span className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                      <MdNotes className="text-xs" /> Has notes
                    </span>
                  )}
                  {pitch.status === 'approved' && (
                    <span className="flex items-center gap-1 text-xs text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-md">
                      <MdStar className="text-xs" /> Approved
                    </span>
                  )}
                </div>

                <div className="flex gap-2 pt-3 border-t border-border">
                  <button onClick={() => setSelected(pitch)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium text-muted hover:text-white hover:bg-white/5 border border-transparent hover:border-border transition-all">
                    <MdVisibility className="text-sm" /> View
                  </button>
                  <button onClick={() => handleUpdateStatus(pitch._id, 'approved', pitch.notes)} disabled={pitch.status === 'approved'} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium text-green-400 hover:bg-green-400/10 border border-transparent hover:border-green-400/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                    <MdCheckCircle className="text-sm" /> Approve
                  </button>
                  <button onClick={() => handleUpdateStatus(pitch._id, 'rejected', pitch.notes)} disabled={pitch.status === 'rejected'} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                    <MdCancel className="text-sm" /> Reject
                  </button>
                  <button onClick={() => setDeleteTarget(pitch)} className="p-2 rounded-lg text-muted hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all">
                    <MdDelete className="text-sm" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted">Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}</p>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`w-7 h-7 rounded-md text-xs font-medium transition-all ${p === page ? 'bg-primary text-dark' : 'text-muted hover:text-white hover:bg-white/10'}`}>{p}</button>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <PitchDetailModal
            pitch={selected}
            onUpdateStatus={handleUpdateStatus}
            onClose={() => setSelected(null)}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Delete pitch from "${deleteTarget.name}"?`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}