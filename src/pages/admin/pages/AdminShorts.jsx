// client/src/pages/admin/pages/AdminShorts.jsx

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
  MdClose, MdCheckCircle, MdDrafts, MdOpenInNew,
  MdVideoCall, MdDragIndicator
} from 'react-icons/md'

// ─── Dummy Data ───────────────────────────────────────────────────────────────

const DUMMY_CATEGORIES = ['Business', 'Technology', 'Health', 'Education', 'Finance', 'Society']
const PLATFORMS = ['youtube', 'instagram', 'facebook', 'twitter']

const INITIAL_SHORTS = [
  { id: 1,  title: 'What is Venture Capital?',            platform: 'youtube',   embedId: 'abc111', url: 'https://youtube.com/shorts/abc111', category: 'Finance',    views: 42000, status: 'published', order: 1 },
  { id: 2,  title: '3 Tips for Work-Life Balance',        platform: 'instagram', embedId: 'abc222', url: 'https://instagram.com/reel/abc222', category: 'Health',     views: 31000, status: 'published', order: 2 },
  { id: 3,  title: 'How to Start a Podcast in India',     platform: 'youtube',   embedId: 'abc333', url: 'https://youtube.com/shorts/abc333', category: 'Business',   views: 58000, status: 'published', order: 3 },
  { id: 4,  title: 'The Future of AI in 60 Seconds',      platform: 'youtube',   embedId: 'abc444', url: 'https://youtube.com/shorts/abc444', category: 'Technology', views: 76000, status: 'published', order: 4 },
  { id: 5,  title: 'India EdTech Snapshot',               platform: 'facebook',  embedId: 'abc555', url: 'https://facebook.com/reel/abc555',  category: 'Education',  views: 12000, status: 'draft',     order: 5 },
  { id: 6,  title: 'Green Energy in 60 Seconds',          platform: 'youtube',   embedId: 'abc666', url: 'https://youtube.com/shorts/abc666', category: 'Society',    views: 28000, status: 'published', order: 6 },
  { id: 7,  title: 'Women in Leadership: Quick Take',     platform: 'instagram', embedId: 'abc777', url: 'https://instagram.com/reel/abc777', category: 'Business',   views: 19000, status: 'published', order: 7 },
  { id: 8,  title: 'Mental Health Myth Busting',          platform: 'twitter',   embedId: 'abc888', url: 'https://twitter.com/i/status/abc888',category: 'Health',    views: 0,     status: 'draft',     order: 8 },
]

const EMPTY_FORM = {
  title: '', platform: 'youtube', embedId: '', url: '',
  category: '', status: 'draft', order: 0,
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatViews(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000)    return (n / 1000).toFixed(1) + 'K'
  return n.toString()
}

const PLATFORM_STYLES = {
  youtube:   { cls: 'bg-red-400/10 text-red-400 border-red-400/20',     label: 'YouTube'   },
  instagram: { cls: 'bg-pink-400/10 text-pink-400 border-pink-400/20',  label: 'Instagram' },
  facebook:  { cls: 'bg-blue-400/10 text-blue-400 border-blue-400/20',  label: 'Facebook'  },
  twitter:   { cls: 'bg-sky-400/10  text-sky-400  border-sky-400/20',   label: 'Twitter'   },
}

function PlatformBadge({ platform }) {
  const { cls, label } = PLATFORM_STYLES[platform] || PLATFORM_STYLES.youtube
  return (
    <span className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full border ${cls}`}>
      {label}
    </span>
  )
}

function StatusBadge({ status }) {
  const map = {
    published: { cls: 'bg-green-400/10 text-green-400 border-green-400/20', icon: MdCheckCircle },
    draft:     { cls: 'bg-gray-400/10  text-gray-400  border-gray-400/20',  icon: MdDrafts     },
  }
  const { cls, icon: Icon } = map[status] || map.draft
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${cls}`}>
      <Icon className="text-xs" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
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
          : 'bg-red-400/10   border-red-400/20   text-red-400'
        }`}
    >
      {message}
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100">
        <MdClose className="text-base" />
      </button>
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
        exit={{   opacity: 0, scale: 0.95 }}
        className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl"
      >
        <h3 className="font-heading font-semibold text-white text-base mb-2">Confirm Delete</h3>
        <p className="text-muted text-sm mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-medium"
          >
            Delete
          </button>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Short Modal ──────────────────────────────────────────────────────────────

function ShortModal({ short, onSave, onClose }) {
  const isEdit = !!short?.id
  const [form, setForm]     = useState(short || EMPTY_FORM)
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim())    e.title    = 'Title is required'
    if (!form.platform.trim()) e.platform = 'Platform is required'
    if (!form.category.trim()) e.category = 'Category is required'
    if (!form.url.trim())      e.url      = 'URL is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    onSave(form)
  }

  const Field = ({ label, error, children }) => (
    <div>
      <label className="block text-xs font-medium text-white/80 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )

  const inputCls = (field) =>
    `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all
     ${errors[field]
       ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20'
       : 'border-border focus:border-primary/60 focus:ring-primary/20'}`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.96, y: 16  }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-pink-400/10 border border-pink-400/20 flex items-center justify-center">
              <MdVideoCall className="text-pink-400 text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white">
              {isEdit ? 'Edit Short' : 'Add Short'}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="sm:col-span-2">
              <Field label="Short Title *" error={errors.title}>
                <input
                  value={form.title}
                  onChange={e => set('title', e.target.value)}
                  placeholder="e.g. What is Venture Capital?"
                  className={inputCls('title')}
                />
              </Field>
            </div>

            <Field label="Platform *" error={errors.platform}>
              <select
                value={form.platform}
                onChange={e => set('platform', e.target.value)}
                className={inputCls('platform')}
              >
                {PLATFORMS.map(p => (
                  <option key={p} value={p}>
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Category *" error={errors.category}>
              <select
                value={form.category}
                onChange={e => set('category', e.target.value)}
                className={inputCls('category')}
              >
                <option value="">Select category</option>
                {DUMMY_CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>

            <div className="sm:col-span-2">
              <Field label="Short URL *" error={errors.url}>
                <input
                  value={form.url}
                  onChange={e => set('url', e.target.value)}
                  placeholder="https://youtube.com/shorts/..."
                  className={inputCls('url')}
                />
              </Field>
            </div>

            <Field label="Embed ID" error={errors.embedId}>
              <input
                value={form.embedId}
                onChange={e => set('embedId', e.target.value)}
                placeholder="e.g. abc123"
                className={inputCls('embedId')}
              />
            </Field>

            <Field label="Display Order" error={errors.order}>
              <input
                type="number"
                value={form.order}
                onChange={e => set('order', parseInt(e.target.value) || 0)}
                placeholder="e.g. 1"
                min={0}
                className={inputCls('order')}
              />
            </Field>

            <Field label="Status" error={errors.status}>
              <select
                value={form.status}
                onChange={e => set('status', e.target.value)}
                className={inputCls('status')}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </Field>
          </div>

          {/* Footer */}
          <div className="flex gap-3 justify-end pt-2 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 transition-all"
            >
              {isEdit ? 'Save Changes' : 'Add Short'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 6

export default function AdminShorts() {
  const [shorts, setShorts]             = useState(INITIAL_SHORTS)
  const [search, setSearch]             = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPlatform, setFilterPlatform] = useState('all')
  const [page, setPage]                 = useState(1)
  const [modal, setModal]               = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast]               = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = useMemo(() => {
    return shorts
      .filter(s => {
        const matchSearch   = s.title.toLowerCase().includes(search.toLowerCase())
        const matchStatus   = filterStatus   === 'all' || s.status   === filterStatus
        const matchPlatform = filterPlatform === 'all' || s.platform === filterPlatform
        return matchSearch && matchStatus && matchPlatform
      })
      .sort((a, b) => a.order - b.order)
  }, [shorts, search, filterStatus, filterPlatform])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage  = () => setPage(1)

  const handleSave = (form) => {
    if (form.id) {
      setShorts(prev => prev.map(s => s.id === form.id ? { ...s, ...form } : s))
      showToast('Short updated successfully.')
    } else {
      setShorts(prev => [{ ...form, id: Date.now(), views: 0 }, ...prev])
      showToast('Short added successfully.')
    }
    setModal(null)
  }

  const handleDelete = () => {
    setShorts(prev => prev.filter(s => s.id !== deleteTarget.id))
    showToast('Short deleted.', 'error')
    setDeleteTarget(null)
  }

  // Move order up/down
  const handleReorder = (id, direction) => {
    setShorts(prev => {
      const sorted = [...prev].sort((a, b) => a.order - b.order)
      const idx = sorted.findIndex(s => s.id === id)
      const swapIdx = direction === 'up' ? idx - 1 : idx + 1
      if (swapIdx < 0 || swapIdx >= sorted.length) return prev
      const newArr = [...sorted]
      const tempOrder = newArr[idx].order
      newArr[idx] = { ...newArr[idx], order: newArr[swapIdx].order }
      newArr[swapIdx] = { ...newArr[swapIdx], order: tempOrder }
      return newArr
    })
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Shorts</h1>
          <p className="text-muted text-sm mt-0.5">{shorts.length} total shorts</p>
        </div>
        <button
          onClick={() => setModal('add')}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
        >
          <MdAdd className="text-lg" />
          Add Short
        </button>
      </div>

      {/* ── Filters ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); resetPage() }}
            placeholder="Search shorts…"
            className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="relative">
          <MdFilterList className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
          <select
            value={filterStatus}
            onChange={e => { setFilterStatus(e.target.value); resetPage() }}
            className="bg-card border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <select
          value={filterPlatform}
          onChange={e => { setFilterPlatform(e.target.value); resetPage() }}
          className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer"
        >
          <option value="all">All Platforms</option>
          {PLATFORMS.map(p => (
            <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* ── Table ───────────────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-darker">
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5 w-10">Order</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Title</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Platform</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Views</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
                <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16 text-muted">
                      <MdVideoCall className="text-4xl mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No shorts found.</p>
                    </td>
                  </tr>
                ) : (
                  paginated.map((short, idx) => (
                    <motion.tr
                      key={short.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-white/[0.02] transition-colors group"
                    >
                      {/* Order controls */}
                      <td className="px-5 py-4">
                        <div className="flex flex-col items-center gap-0.5">
                          <button
                            onClick={() => handleReorder(short.id, 'up')}
                            disabled={idx === 0}
                            className="text-muted hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors text-xs leading-none"
                          >
                            ▲
                          </button>
                          <span className="text-xs text-muted font-mono">{short.order}</span>
                          <button
                            onClick={() => handleReorder(short.id, 'down')}
                            disabled={idx === paginated.length - 1}
                            className="text-muted hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors text-xs leading-none"
                          >
                            ▼
                          </button>
                        </div>
                      </td>

                      {/* Title */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <MdDragIndicator className="text-muted text-lg flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div>
                            <p className="font-medium text-white truncate max-w-[220px]">{short.title}</p>
                            <p className="text-xs text-muted mt-0.5 font-mono truncate max-w-[220px]">{short.url}</p>
                          </div>
                        </div>
                      </td>

                      {/* Platform */}
                      <td className="px-4 py-4 hidden md:table-cell">
                        <PlatformBadge platform={short.platform} />
                      </td>

                      {/* Views */}
                      <td className="px-4 py-4 hidden lg:table-cell text-muted text-xs">
                        {short.views > 0 ? formatViews(short.views) : '—'}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
                        <StatusBadge status={short.status} />
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          {short.url && (
                            <a
                              href={short.url}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all"
                              title="View"
                            >
                              <MdOpenInNew className="text-base" />
                            </a>
                          )}
                          <button
                            onClick={() => setModal(short)}
                            className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
                            title="Edit"
                          >
                            <MdEdit className="text-base" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(short)}
                            className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all"
                            title="Delete"
                          >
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

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-border">
            <p className="text-xs text-muted">
              Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded-md text-xs font-medium transition-all
                    ${p === page
                      ? 'bg-primary text-dark'
                      : 'text-muted hover:text-white hover:bg-white/10'
                    }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {modal && (
          <ShortModal
            short={modal === 'add' ? null : modal}
            onSave={handleSave}
            onClose={() => setModal(null)}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Delete "${deleteTarget.title}"? This action cannot be undone.`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}