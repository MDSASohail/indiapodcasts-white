// client/src/pages/admin/pages/AdminSubscribers.jsx

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdSubscriptions, MdSearch, MdFilterList, MdClose,
  MdDelete, MdCheckCircle, MdCancel, MdDownload,
  MdPersonAdd, MdTrendingUp, MdMailOutline
} from 'react-icons/md'

// ─── Dummy Data ───────────────────────────────────────────────────────────────

const INITIAL_SUBSCRIBERS = [
  { id: 1,  email: 'amit.sharma@gmail.com',      status: 'active',        subscribedAt: '2025-07-04' },
  { id: 2,  email: 'priya.nair@outlook.com',      status: 'active',        subscribedAt: '2025-07-04' },
  { id: 3,  email: 'rohit.kumar@yahoo.com',       status: 'active',        subscribedAt: '2025-07-03' },
  { id: 4,  email: 'sneha.patel@gmail.com',       status: 'unsubscribed',  subscribedAt: '2025-07-03' },
  { id: 5,  email: 'arjun.singh@hotmail.com',     status: 'active',        subscribedAt: '2025-07-02' },
  { id: 6,  email: 'kavita.reddy@gmail.com',      status: 'active',        subscribedAt: '2025-07-02' },
  { id: 7,  email: 'dev.malhotra@company.com',    status: 'active',        subscribedAt: '2025-07-01' },
  { id: 8,  email: 'meera.joshi@gmail.com',       status: 'unsubscribed',  subscribedAt: '2025-07-01' },
  { id: 9,  email: 'rahul.verma@outlook.com',     status: 'active',        subscribedAt: '2025-06-30' },
  { id: 10, email: 'tanya.kapoor@gmail.com',      status: 'active',        subscribedAt: '2025-06-30' },
  { id: 11, email: 'vikram.bajaj@yahoo.com',      status: 'active',        subscribedAt: '2025-06-29' },
  { id: 12, email: 'ananya.iyer@gmail.com',       status: 'active',        subscribedAt: '2025-06-29' },
  { id: 13, email: 'raj.malhotra@corporate.com',  status: 'active',        subscribedAt: '2025-06-28' },
  { id: 14, email: 'preethi.suresh@gmail.com',    status: 'unsubscribed',  subscribedAt: '2025-06-28' },
  { id: 15, email: 'karan.shah@startup.in',       status: 'active',        subscribedAt: '2025-06-27' },
  { id: 16, email: 'deepa.nair@ngo.org',          status: 'active',        subscribedAt: '2025-06-27' },
  { id: 17, email: 'sanjay.gupta@gmail.com',      status: 'active',        subscribedAt: '2025-06-26' },
  { id: 18, email: 'meena.krishnan@iit.ac.in',    status: 'active',        subscribedAt: '2025-06-26' },
  { id: 19, email: 'aryan.chopra@agency.com',     status: 'unsubscribed',  subscribedAt: '2025-06-25' },
  { id: 20, email: 'sunita.rao@university.edu',   status: 'active',        subscribedAt: '2025-06-25' },
  { id: 21, email: 'aditya.kumar@healthai.in',    status: 'active',        subscribedAt: '2025-06-24' },
  { id: 22, email: 'ritu.sharma@gmail.com',       status: 'active',        subscribedAt: '2025-06-24' },
  { id: 23, email: 'naveen.pillai@gmail.com',     status: 'active',        subscribedAt: '2025-06-23' },
  { id: 24, email: 'pooja.mehta@outlook.com',     status: 'unsubscribed',  subscribedAt: '2025-06-23' },
  { id: 25, email: 'suresh.iyer@company.co.in',   status: 'active',        subscribedAt: '2025-06-22' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function StatusBadge({ status }) {
  const map = {
    active:       { cls: 'bg-green-400/10 text-green-400 border-green-400/20', icon: MdCheckCircle, label: 'Active'        },
    unsubscribed: { cls: 'bg-gray-400/10  text-gray-400  border-gray-400/20',  icon: MdCancel,      label: 'Unsubscribed' },
  }
  const { cls, icon: Icon, label } = map[status] || map.active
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
          : 'bg-red-400/10   border-red-400/20   text-red-400'}`}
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

// ─── Add Subscriber Modal ─────────────────────────────────────────────────────

function AddSubscriberModal({ onAdd, onClose, existingEmails }) {
  const [email, setEmail]   = useState('')
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async e => {
    e.preventDefault()
    const trimmed = email.trim().toLowerCase()

    if (!trimmed) {
      setError('Email is required.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    if (existingEmails.includes(trimmed)) {
      setError('This email is already subscribed.')
      return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    setLoading(false)
    onAdd(trimmed)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.96, y: 16  }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-sm shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MdPersonAdd className="text-primary text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white">Add Subscriber</h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/80 mb-1.5">Email Address</label>
            <div className="relative">
              <MdMailOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                placeholder="subscriber@example.com"
                autoFocus
                className={`w-full bg-darker border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all
                  ${error ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20' : 'border-border focus:border-primary/60 focus:ring-primary/20'}`}
              />
            </div>
            {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
          </div>

          <div className="flex gap-3 justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-60 transition-all"
            >
              {loading ? (
                <><span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" /> Adding…</>
              ) : (
                <><MdPersonAdd className="text-base" /> Add</>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Growth chart (simple inline bars) ───────────────────────────────────────

const GROWTH_DATA = [
  { month: 'Feb', count: 3820 },
  { month: 'Mar', count: 4100 },
  { month: 'Apr', count: 4380 },
  { month: 'May', count: 4720 },
  { month: 'Jun', count: 5040 },
  { month: 'Jul', count: 5240 },
]

function GrowthChart() {
  const max = Math.max(...GROWTH_DATA.map(d => d.count))
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-5">
        <MdTrendingUp className="text-primary text-lg" />
        <h2 className="font-heading font-semibold text-white text-sm">Subscriber Growth</h2>
        <span className="ml-auto text-xs text-green-400 font-medium">+37% this year</span>
      </div>
      <div className="flex items-end gap-3 h-24">
        {GROWTH_DATA.map((d, i) => (
          <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5">
            <span className="text-[10px] text-muted">{d.count.toLocaleString()}</span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(d.count / max) * 100}%` }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
              className={`w-full rounded-t-md ${i === GROWTH_DATA.length - 1 ? 'bg-primary' : 'bg-primary/30'}`}
              style={{ minHeight: 4 }}
            />
            <span className="text-[10px] text-muted">{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10

export default function AdminSubscribers() {
  const [subscribers, setSubscribers]   = useState(INITIAL_SUBSCRIBERS)
  const [search, setSearch]             = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [page, setPage]                 = useState(1)
  const [showAddModal, setShowAddModal] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast]               = useState(null)
  const [selectedIds, setSelectedIds]   = useState(new Set())

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // ── Stats ────────────────────────────────────────────────────────────────
  const stats = {
    total:        subscribers.length,
    active:       subscribers.filter(s => s.status === 'active').length,
    unsubscribed: subscribers.filter(s => s.status === 'unsubscribed').length,
  }

  // ── Filtered ─────────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return subscribers.filter(s => {
      const matchSearch = s.email.toLowerCase().includes(search.toLowerCase())
      const matchStatus = filterStatus === 'all' || s.status === filterStatus
      return matchSearch && matchStatus
    })
  }, [subscribers, search, filterStatus])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage  = () => setPage(1)

  // ── Selection ─────────────────────────────────────────────────────────────
  const toggleSelect = (id) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleSelectAll = () => {
    if (selectedIds.size === paginated.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(paginated.map(s => s.id)))
    }
  }

  const allSelected = paginated.length > 0 && selectedIds.size === paginated.length

  // ── Actions ───────────────────────────────────────────────────────────────
  const handleAdd = (email) => {
    const newSub = {
      id: Date.now(),
      email,
      status: 'active',
      subscribedAt: new Date().toISOString().split('T')[0],
    }
    setSubscribers(prev => [newSub, ...prev])
    showToast('Subscriber added successfully.')
    setShowAddModal(false)
  }

  const handleDelete = () => {
    setSubscribers(prev => prev.filter(s => s.id !== deleteTarget.id))
    showToast('Subscriber removed.', 'error')
    setDeleteTarget(null)
  }

  const handleBulkDelete = () => {
    setSubscribers(prev => prev.filter(s => !selectedIds.has(s.id)))
    showToast(`${selectedIds.size} subscribers removed.`, 'error')
    setSelectedIds(new Set())
  }

  const handleExportCSV = () => {
    const active = subscribers.filter(s => s.status === 'active')
    const csv    = ['Email,Status,Subscribed At',
      ...active.map(s => `${s.email},${s.status},${s.subscribedAt}`)
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `indiapodcasts-subscribers-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast(`Exported ${active.length} active subscribers.`)
  }

  const existingEmails = subscribers.map(s => s.email.toLowerCase())

  return (
    <div className="space-y-6 max-w-[1400px]">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Subscribers</h1>
          <p className="text-muted text-sm mt-0.5">{stats.total} total subscribers</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-card hover:bg-white/10 border border-border text-muted hover:text-white font-medium text-sm px-4 py-2.5 rounded-lg transition-all"
          >
            <MdDownload className="text-lg" />
            Export CSV
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
          >
            <MdPersonAdd className="text-lg" />
            Add Subscriber
          </button>
        </div>
      </div>

      {/* ── Stats + Growth ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Stats cards */}
        <div className="grid grid-cols-1 gap-4 lg:col-span-1">
          {[
            { label: 'Total',         value: stats.total,        cls: 'text-white',      bg: 'bg-white/5',       border: 'border-border'        },
            { label: 'Active',        value: stats.active,       cls: 'text-green-400',  bg: 'bg-green-400/5',   border: 'border-green-400/20'  },
            { label: 'Unsubscribed',  value: stats.unsubscribed, cls: 'text-muted',      bg: 'bg-white/[0.02]',  border: 'border-border'        },
          ].map(s => (
            <div key={s.label} className={`${s.bg} border ${s.border} rounded-xl px-5 py-4 flex items-center justify-between`}>
              <span className="text-sm text-muted">{s.label}</span>
              <span className={`font-heading font-bold text-2xl ${s.cls}`}>{s.value.toLocaleString()}</span>
            </div>
          ))}
        </div>

        {/* Growth chart */}
        <div className="lg:col-span-2">
          <GrowthChart />
        </div>
      </div>

      {/* ── Filters ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); resetPage() }}
            placeholder="Search by email…"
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
            <option value="all">All Subscribers</option>
            <option value="active">Active</option>
            <option value="unsubscribed">Unsubscribed</option>
          </select>
        </div>
      </div>

      {/* ── Bulk action bar ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedIds.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center justify-between bg-primary/5 border border-primary/20 rounded-xl px-4 py-3"
          >
            <span className="text-sm text-primary font-medium">
              {selectedIds.size} subscriber{selectedIds.size > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedIds(new Set())}
                className="text-xs text-muted hover:text-white transition-colors px-3 py-1.5 rounded-lg border border-border hover:border-white/20"
              >
                Deselect All
              </button>
              <button
                onClick={handleBulkDelete}
                className="flex items-center gap-1.5 text-xs text-red-400 hover:bg-red-400/10 border border-red-400/20 px-3 py-1.5 rounded-lg transition-all font-medium"
              >
                <MdDelete className="text-sm" />
                Delete Selected
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Table ───────────────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-darker">
                <th className="px-5 py-3.5 w-10">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-border bg-darker accent-primary cursor-pointer"
                  />
                </th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Email</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Subscribed</th>
                <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-16 text-muted">
                      <MdSubscriptions className="text-4xl mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No subscribers found.</p>
                    </td>
                  </tr>
                ) : (
                  paginated.map(sub => (
                    <motion.tr
                      key={sub.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`hover:bg-white/[0.02] transition-colors
                        ${selectedIds.has(sub.id) ? 'bg-primary/[0.03]' : ''}`}
                    >
                      {/* Checkbox */}
                      <td className="px-5 py-3.5">
                        <input
                          type="checkbox"
                          checked={selectedIds.has(sub.id)}
                          onChange={() => toggleSelect(sub.id)}
                          className="w-4 h-4 rounded border-border bg-darker accent-primary cursor-pointer"
                        />
                      </td>

                      {/* Email */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                            <MdMailOutline className="text-primary text-sm" />
                          </div>
                          <span className={`text-sm font-mono ${sub.status === 'unsubscribed' ? 'text-muted line-through' : 'text-white'}`}>
                            {sub.email}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3.5">
                        <StatusBadge status={sub.status} />
                      </td>

                      {/* Date */}
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <span className="text-xs text-muted">{sub.subscribedAt}</span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end">
                          <button
                            onClick={() => setDeleteTarget(sub)}
                            className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all"
                            title="Remove subscriber"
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
                    ${p === page ? 'bg-primary text-dark' : 'text-muted hover:text-white hover:bg-white/10'}`}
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
        {showAddModal && (
          <AddSubscriberModal
            onAdd={handleAdd}
            onClose={() => setShowAddModal(false)}
            existingEmails={existingEmails}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Remove "${deleteTarget.email}" from subscribers? This cannot be undone.`}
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