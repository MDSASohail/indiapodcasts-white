// // client/src/pages/admin/pages/AdminShorts.jsx

// import { useState, useMemo } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
//   MdClose, MdCheckCircle, MdDrafts, MdOpenInNew,
//   MdVideoCall, MdDragIndicator
// } from 'react-icons/md'

// // ─── Dummy Data ───────────────────────────────────────────────────────────────

// const DUMMY_CATEGORIES = ['Business', 'Technology', 'Health', 'Education', 'Finance', 'Society']
// const PLATFORMS = ['youtube', 'instagram', 'facebook', 'twitter']

// const INITIAL_SHORTS = [
//   { id: 1,  title: 'What is Venture Capital?',            platform: 'youtube',   embedId: 'abc111', url: 'https://youtube.com/shorts/abc111', category: 'Finance',    views: 42000, status: 'published', order: 1 },
//   { id: 2,  title: '3 Tips for Work-Life Balance',        platform: 'instagram', embedId: 'abc222', url: 'https://instagram.com/reel/abc222', category: 'Health',     views: 31000, status: 'published', order: 2 },
//   { id: 3,  title: 'How to Start a Podcast in India',     platform: 'youtube',   embedId: 'abc333', url: 'https://youtube.com/shorts/abc333', category: 'Business',   views: 58000, status: 'published', order: 3 },
//   { id: 4,  title: 'The Future of AI in 60 Seconds',      platform: 'youtube',   embedId: 'abc444', url: 'https://youtube.com/shorts/abc444', category: 'Technology', views: 76000, status: 'published', order: 4 },
//   { id: 5,  title: 'India EdTech Snapshot',               platform: 'facebook',  embedId: 'abc555', url: 'https://facebook.com/reel/abc555',  category: 'Education',  views: 12000, status: 'draft',     order: 5 },
//   { id: 6,  title: 'Green Energy in 60 Seconds',          platform: 'youtube',   embedId: 'abc666', url: 'https://youtube.com/shorts/abc666', category: 'Society',    views: 28000, status: 'published', order: 6 },
//   { id: 7,  title: 'Women in Leadership: Quick Take',     platform: 'instagram', embedId: 'abc777', url: 'https://instagram.com/reel/abc777', category: 'Business',   views: 19000, status: 'published', order: 7 },
//   { id: 8,  title: 'Mental Health Myth Busting',          platform: 'twitter',   embedId: 'abc888', url: 'https://twitter.com/i/status/abc888',category: 'Health',    views: 0,     status: 'draft',     order: 8 },
// ]

// const EMPTY_FORM = {
//   title: '', platform: 'youtube', embedId: '', url: '',
//   category: '', status: 'draft', order: 0,
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function formatViews(n) {
//   if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
//   if (n >= 1000)    return (n / 1000).toFixed(1) + 'K'
//   return n.toString()
// }

// const PLATFORM_STYLES = {
//   youtube:   { cls: 'bg-red-400/10 text-red-400 border-red-400/20',     label: 'YouTube'   },
//   instagram: { cls: 'bg-pink-400/10 text-pink-400 border-pink-400/20',  label: 'Instagram' },
//   facebook:  { cls: 'bg-blue-400/10 text-blue-400 border-blue-400/20',  label: 'Facebook'  },
//   twitter:   { cls: 'bg-sky-400/10  text-sky-400  border-sky-400/20',   label: 'Twitter'   },
// }

// function PlatformBadge({ platform }) {
//   const { cls, label } = PLATFORM_STYLES[platform] || PLATFORM_STYLES.youtube
//   return (
//     <span className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full border ${cls}`}>
//       {label}
//     </span>
//   )
// }

// function StatusBadge({ status }) {
//   const map = {
//     published: { cls: 'bg-green-400/10 text-green-400 border-green-400/20', icon: MdCheckCircle },
//     draft:     { cls: 'bg-gray-400/10  text-gray-400  border-gray-400/20',  icon: MdDrafts     },
//   }
//   const { cls, icon: Icon } = map[status] || map.draft
//   return (
//     <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${cls}`}>
//       <Icon className="text-xs" />
//       {status.charAt(0).toUpperCase() + status.slice(1)}
//     </span>
//   )
// }

// function Toast({ message, type, onClose }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40, x: '-50%' }}
//       animate={{ opacity: 1, y: 0,  x: '-50%' }}
//       exit={{   opacity: 0, y: 40,  x: '-50%' }}
//       className={`fixed bottom-6 left-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-sm font-medium border
//         ${type === 'success'
//           ? 'bg-green-400/10 border-green-400/20 text-green-400'
//           : 'bg-red-400/10   border-red-400/20   text-red-400'
//         }`}
//     >
//       {message}
//       <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100">
//         <MdClose className="text-base" />
//       </button>
//     </motion.div>
//   )
// }

// function ConfirmDialog({ message, onConfirm, onCancel }) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
//       <motion.div
//         initial={{ opacity: 0, scale: 0.95 }}
//         animate={{ opacity: 1, scale: 1 }}
//         exit={{   opacity: 0, scale: 0.95 }}
//         className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl"
//       >
//         <h3 className="font-heading font-semibold text-white text-base mb-2">Confirm Delete</h3>
//         <p className="text-muted text-sm mb-6">{message}</p>
//         <div className="flex gap-3 justify-end">
//           <button
//             onClick={onCancel}
//             className="px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={onConfirm}
//             className="px-4 py-2 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-medium"
//           >
//             Delete
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   )
// }



// const Field = ({ label, error, children }) => (
//     <div>
//       <label className="block text-xs font-medium text-white/80 mb-1.5">{label}</label>
//       {children}
//       {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
//     </div>
//   )

// // At top of file, outside all components:
// function inputCls(hasError) {
//   return `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all ${
//     hasError
//       ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20'
//       : 'border-border focus:border-primary/60 focus:ring-primary/20'
//   }`
// }

// // ─── Short Modal ──────────────────────────────────────────────────────────────

// function ShortModal({ short, onSave, onClose }) {
//   const isEdit = !!short?.id
//   const [form, setForm]     = useState(short || EMPTY_FORM)
//   const [errors, setErrors] = useState({})

//   const set = (field, value) => {
//     setForm(prev => ({ ...prev, [field]: value }))
//     if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
//   }

//   const validate = () => {
//     const e = {}
//     if (!form.title.trim())    e.title    = 'Title is required'
//     if (!form.platform.trim()) e.platform = 'Platform is required'
//     if (!form.category.trim()) e.category = 'Category is required'
//     if (!form.url.trim())      e.url      = 'URL is required'
//     setErrors(e)
//     return Object.keys(e).length === 0
//   }

//   const handleSubmit = e => {
//     e.preventDefault()
//     if (!validate()) return
//     onSave(form)
//   }





//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
//       <motion.div
//         initial={{ opacity: 0, scale: 0.96, y: 16 }}
//         animate={{ opacity: 1, scale: 1,    y: 0  }}
//         exit={{   opacity: 0, scale: 0.96, y: 16  }}
//         className="relative bg-card border border-border rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 rounded-lg bg-pink-400/10 border border-pink-400/20 flex items-center justify-center">
//               <MdVideoCall className="text-pink-400 text-base" />
//             </div>
//             <h2 className="font-heading font-semibold text-white">
//               {isEdit ? 'Edit Short' : 'Add Short'}
//             </h2>
//           </div>
//           <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
//             <MdClose className="text-xl" />
//           </button>
//         </div>

//         {/* Body */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-4">
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

//             <div className="sm:col-span-2">
//               <Field label="Short Title *" error={errors.title}>
//                 <input
//                   value={form.title}
//                   onChange={e => set('title', e.target.value)}
//                   placeholder="e.g. What is Venture Capital?"
//                   className={inputCls(errors.title)}
//                 />
//               </Field>
//             </div>

//             <Field label="Platform *" error={errors.platform}>
//               <select
//                 value={form.platform}
//                 onChange={e => set('platform', e.target.value)}
//                 className={inputCls(errors.title)}
//               >
//                 {PLATFORMS.map(p => (
//                   <option key={p} value={p}>
//                     {p.charAt(0).toUpperCase() + p.slice(1)}
//                   </option>
//                 ))}
//               </select>
//             </Field>

//             <Field label="Category *" error={errors.category}>
//               <select
//                 value={form.category}
//                 onChange={e => set('category', e.target.value)}
//                 className={inputCls(errors.title)}
//               >
//                 <option value="">Select category</option>
//                 {DUMMY_CATEGORIES.map(c => (
//                   <option key={c} value={c}>{c}</option>
//                 ))}
//               </select>
//             </Field>

//             <div className="sm:col-span-2">
//               <Field label="Short URL *" error={errors.url}>
//                 <input
//                   value={form.url}
//                   onChange={e => set('url', e.target.value)}
//                   placeholder="https://youtube.com/shorts/..."
//                   className={inputCls(errors.title)}
//                 />
//               </Field>
//             </div>

//             <Field label="Embed ID" error={errors.embedId}>
//               <input
//                 value={form.embedId}
//                 onChange={e => set('embedId', e.target.value)}
//                 placeholder="e.g. abc123"
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             <Field label="Display Order" error={errors.order}>
//               <input
//                 type="number"
//                 value={form.order}
//                 onChange={e => set('order', parseInt(e.target.value) || 0)}
//                 placeholder="e.g. 1"
//                 min={0}
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             <Field label="Status" error={errors.status}>
//               <select
//                 value={form.status}
//                 onChange={e => set('status', e.target.value)}
//                 className={inputCls(errors.title)}
//               >
//                 <option value="draft">Draft</option>
//                 <option value="published">Published</option>
//               </select>
//             </Field>
//           </div>

//           {/* Footer */}
//           <div className="flex gap-3 justify-end pt-2 border-t border-border">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-5 py-2 text-sm rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 transition-all"
//             >
//               {isEdit ? 'Save Changes' : 'Add Short'}
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </div>
//   )
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────

// const ITEMS_PER_PAGE = 6

// export default function AdminShorts() {
//   const [shorts, setShorts]             = useState(INITIAL_SHORTS)
//   const [search, setSearch]             = useState('')
//   const [filterStatus, setFilterStatus] = useState('all')
//   const [filterPlatform, setFilterPlatform] = useState('all')
//   const [page, setPage]                 = useState(1)
//   const [modal, setModal]               = useState(null)
//   const [deleteTarget, setDeleteTarget] = useState(null)
//   const [toast, setToast]               = useState(null)

//   const showToast = (message, type = 'success') => {
//     setToast({ message, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   const filtered = useMemo(() => {
//     return shorts
//       .filter(s => {
//         const matchSearch   = s.title.toLowerCase().includes(search.toLowerCase())
//         const matchStatus   = filterStatus   === 'all' || s.status   === filterStatus
//         const matchPlatform = filterPlatform === 'all' || s.platform === filterPlatform
//         return matchSearch && matchStatus && matchPlatform
//       })
//       .sort((a, b) => a.order - b.order)
//   }, [shorts, search, filterStatus, filterPlatform])

//   const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
//   const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
//   const resetPage  = () => setPage(1)

//   const handleSave = (form) => {
//     if (form.id) {
//       setShorts(prev => prev.map(s => s.id === form.id ? { ...s, ...form } : s))
//       showToast('Short updated successfully.')
//     } else {
//       setShorts(prev => [{ ...form, id: Date.now(), views: 0 }, ...prev])
//       showToast('Short added successfully.')
//     }
//     setModal(null)
//   }

//   const handleDelete = () => {
//     setShorts(prev => prev.filter(s => s.id !== deleteTarget.id))
//     showToast('Short deleted.', 'error')
//     setDeleteTarget(null)
//   }

//   // Move order up/down
//   const handleReorder = (id, direction) => {
//     setShorts(prev => {
//       const sorted = [...prev].sort((a, b) => a.order - b.order)
//       const idx = sorted.findIndex(s => s.id === id)
//       const swapIdx = direction === 'up' ? idx - 1 : idx + 1
//       if (swapIdx < 0 || swapIdx >= sorted.length) return prev
//       const newArr = [...sorted]
//       const tempOrder = newArr[idx].order
//       newArr[idx] = { ...newArr[idx], order: newArr[swapIdx].order }
//       newArr[swapIdx] = { ...newArr[swapIdx], order: tempOrder }
//       return newArr
//     })
//   }

//   return (
//     <div className="space-y-6 max-w-[1400px]">

//       {/* ── Header ──────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="font-heading font-bold text-white text-xl">Shorts</h1>
//           <p className="text-muted text-sm mt-0.5">{shorts.length} total shorts</p>
//         </div>
//         <button
//           onClick={() => setModal('add')}
//           className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
//         >
//           <MdAdd className="text-lg" />
//           Add Short
//         </button>
//       </div>

//       {/* ── Filters ─────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row gap-3">
//         <div className="relative flex-1">
//           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
//           <input
//             value={search}
//             onChange={e => { setSearch(e.target.value); resetPage() }}
//             placeholder="Search shorts…"
//             className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
//           />
//         </div>
//         <div className="relative">
//           <MdFilterList className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
//           <select
//             value={filterStatus}
//             onChange={e => { setFilterStatus(e.target.value); resetPage() }}
//             className="bg-card border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer"
//           >
//             <option value="all">All Status</option>
//             <option value="published">Published</option>
//             <option value="draft">Draft</option>
//           </select>
//         </div>
//         <select
//           value={filterPlatform}
//           onChange={e => { setFilterPlatform(e.target.value); resetPage() }}
//           className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer"
//         >
//           <option value="all">All Platforms</option>
//           {PLATFORMS.map(p => (
//             <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
//           ))}
//         </select>
//       </div>

//       {/* ── Table ───────────────────────────────────────────────────────── */}
//       <div className="bg-card border border-border rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead>
//               <tr className="border-b border-border bg-darker">
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5 w-10">Order</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Title</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Platform</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Views</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
//                 <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-border">
//               <AnimatePresence mode="popLayout">
//                 {paginated.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} className="text-center py-16 text-muted">
//                       <MdVideoCall className="text-4xl mx-auto mb-2 opacity-30" />
//                       <p className="text-sm">No shorts found.</p>
//                     </td>
//                   </tr>
//                 ) : (
//                   paginated.map((short, idx) => (
//                     <motion.tr
//                       key={short.id}
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className="hover:bg-white/[0.02] transition-colors group"
//                     >
//                       {/* Order controls */}
//                       <td className="px-5 py-4">
//                         <div className="flex flex-col items-center gap-0.5">
//                           <button
//                             onClick={() => handleReorder(short.id, 'up')}
//                             disabled={idx === 0}
//                             className="text-muted hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors text-xs leading-none"
//                           >
//                             ▲
//                           </button>
//                           <span className="text-xs text-muted font-mono">{short.order}</span>
//                           <button
//                             onClick={() => handleReorder(short.id, 'down')}
//                             disabled={idx === paginated.length - 1}
//                             className="text-muted hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors text-xs leading-none"
//                           >
//                             ▼
//                           </button>
//                         </div>
//                       </td>

//                       {/* Title */}
//                       <td className="px-4 py-4">
//                         <div className="flex items-center gap-2">
//                           <MdDragIndicator className="text-muted text-lg flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
//                           <div>
//                             <p className="font-medium text-white truncate max-w-[220px]">{short.title}</p>
//                             <p className="text-xs text-muted mt-0.5 font-mono truncate max-w-[220px]">{short.url}</p>
//                           </div>
//                         </div>
//                       </td>

//                       {/* Platform */}
//                       <td className="px-4 py-4 hidden md:table-cell">
//                         <PlatformBadge platform={short.platform} />
//                       </td>

//                       {/* Views */}
//                       <td className="px-4 py-4 hidden lg:table-cell text-muted text-xs">
//                         {short.views > 0 ? formatViews(short.views) : '-'}
//                       </td>

//                       {/* Status */}
//                       <td className="px-4 py-4">
//                         <StatusBadge status={short.status} />
//                       </td>

//                       {/* Actions */}
//                       <td className="px-5 py-4">
//                         <div className="flex items-center justify-end gap-1">
//                           {short.url && (
//                             <a
//                               href={short.url}
//                               target="_blank"
//                               rel="noreferrer"
//                               className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all"
//                               title="View"
//                             >
//                               <MdOpenInNew className="text-base" />
//                             </a>
//                           )}
//                           <button
//                             onClick={() => setModal(short)}
//                             className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
//                             title="Edit"
//                           >
//                             <MdEdit className="text-base" />
//                           </button>
//                           <button
//                             onClick={() => setDeleteTarget(short)}
//                             className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all"
//                             title="Delete"
//                           >
//                             <MdDelete className="text-base" />
//                           </button>
//                         </div>
//                       </td>
//                     </motion.tr>
//                   ))
//                 )}
//               </AnimatePresence>
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="flex items-center justify-between px-5 py-3.5 border-t border-border">
//             <p className="text-xs text-muted">
//               Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
//             </p>
//             <div className="flex items-center gap-1">
//               {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
//                 <button
//                   key={p}
//                   onClick={() => setPage(p)}
//                   className={`w-7 h-7 rounded-md text-xs font-medium transition-all
//                     ${p === page
//                       ? 'bg-primary text-dark'
//                       : 'text-muted hover:text-white hover:bg-white/10'
//                     }`}
//                 >
//                   {p}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* ── Modals ──────────────────────────────────────────────────────── */}
//       <AnimatePresence>
//         {modal && (
//           <ShortModal
//             short={modal === 'add' ? null : modal}
//             onSave={handleSave}
//             onClose={() => setModal(null)}
//           />
//         )}
//         {deleteTarget && (
//           <ConfirmDialog
//             message={`Delete "${deleteTarget.title}"? This action cannot be undone.`}
//             onConfirm={handleDelete}
//             onCancel={() => setDeleteTarget(null)}
//           />
//         )}
//         {toast && (
//           <Toast
//             message={toast.message}
//             type={toast.type}
//             onClose={() => setToast(null)}
//           />
//         )}
//       </AnimatePresence>
//     </div>
//   )
// }

// client/src/pages/admin/pages/AdminShorts.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import SortableTable from '../components/SortableTable'
import { saveShortOrder } from '@store/slices/reorderSlice'
import GuestPodcasterFields from '../components/GuestPodcasterFields'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
  MdClose, MdCheckCircle, MdDrafts, MdOpenInNew,
  MdVideoCall, MdRefresh
} from 'react-icons/md'
import {
  adminFetchAllShorts,
  adminCreateShort,
  adminUpdateShort,
  adminDeleteShort,
} from '@store/slices/shortsSlice'
import { fetchCategories } from '@store/slices/categoriesSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

function inputCls(hasError) {
  return `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all ${hasError
    ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20'
    : 'border-border focus:border-primary/60 focus:ring-primary/20'
    }`
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-white/80 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

const PLATFORMS = ['youtube', 'instagram', 'facebook', 'twitter']

const PLATFORM_STYLES = {
  youtube: { cls: 'bg-red-400/10 text-red-400 border-red-400/20', label: 'YouTube' },
  instagram: { cls: 'bg-pink-400/10 text-pink-400 border-pink-400/20', label: 'Instagram' },
  facebook: { cls: 'bg-blue-400/10 text-blue-400 border-blue-400/20', label: 'Facebook' },
  twitter: { cls: 'bg-sky-400/10  text-sky-400  border-sky-400/20', label: 'Twitter' },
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
    draft: { cls: 'bg-gray-400/10  text-gray-400  border-gray-400/20', icon: MdDrafts },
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
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: 40, x: '-50%' }}
      className={`fixed bottom-6 left-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-sm font-medium border
        ${type === 'success'
          ? 'bg-green-400/10 border-green-400/20 text-green-400'
          : 'bg-red-400/10 border-red-400/20 text-red-400'}`}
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

// ─── Short Modal ──────────────────────────────────────────────────────────────

const EMPTY_FORM = {
  title: '', platform: 'youtube', url: '',
  embedId: '', category: '', status: 'draft', order: 0, guest: '', podcaster: '',
}

function ShortModal({ short, categories, onSave, onClose, saving, nextOrder = 1 }) {
  const isEdit = !!short?._id
  const [form, setForm] = useState(() => {
    if (!short) return { ...EMPTY_FORM, order: nextOrder }
    return {
      title: short.title || '',
      platform: short.platform || 'youtube',
      url: short.url || '',
      embedId: short.embedId || '',
      category: short.category?._id || short.category || '',
      status: short.status || 'draft',
      order: short.order || 0,
      guest: short.guest?._id || short.guest || '',
      podcaster: short.podcaster?._id || short.podcaster || '',
    }
  })
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.url.trim()) e.url = 'URL is required'
    if (!form.category.trim()) e.category = 'Category is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    onSave(form)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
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

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="sm:col-span-2">
              <Field label="Short Title *" error={errors.title}>
                <input
                  value={form.title}
                  onChange={e => set('title', e.target.value)}
                  placeholder="e.g. What is Venture Capital?"
                  className={inputCls(errors.title)}
                />
              </Field>
            </div>

            <Field label="Platform *" error={errors.platform}>
              <select
                value={form.platform}
                onChange={e => set('platform', e.target.value)}
                className={inputCls(false)}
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
                className={inputCls(errors.category)}
              >
                <option value="">Select category</option>
                {categories.map(c => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </Field>

            <div className="sm:col-span-2">
              <Field label="Short URL *" error={errors.url}>
                <input
                  value={form.url}
                  onChange={e => set('url', e.target.value)}
                  placeholder="https://youtube.com/shorts/..."
                  className={inputCls(errors.url)}
                />
              </Field>
            </div>

            <Field label="Embed ID" error={errors.embedId}>
              <input
                value={form.embedId}
                onChange={e => set('embedId', e.target.value)}
                placeholder="e.g. abc123"
                className={inputCls(false)}
              />
            </Field>

            <Field label="Display Order" error={errors.order}>
              <input
                type="number"
                min={0}
                value={form.order}
                onChange={e => set('order', parseInt(e.target.value) || 0)}
                className={inputCls(false)}
              />
            </Field>

            <div className="sm:col-span-2">
              <GuestPodcasterFields
                guestId={form.guest}
                podcasterId={form.podcaster}
                onGuestChange={val => set('guest', val)}
                onPodcasterChange={val => set('podcaster', val)}
              />
            </div>

            <Field label="Status" error={errors.status}>
              <select
                value={form.status}
                onChange={e => set('status', e.target.value)}
                className={inputCls(false)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </Field>
          </div>

          <div className="flex gap-3 justify-end pt-2 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-60 transition-all flex items-center gap-2"
            >
              {saving && <span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />}
              {isEdit ? 'Save Changes' : 'Add Short'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10

export default function AdminShorts() {
  const dispatch = useDispatch()
  const { adminAll: shorts, adminLoading, adminError } = useSelector(s => s.shorts)
  const { all: categories } = useSelector(s => s.categories)
  const [orderedShorts, setOrderedShorts] = useState([])
  const [saveStatus, setSaveStatus] = useState(null)

  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPlatform, setFilterPlatform] = useState('all')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    dispatch(adminFetchAllShorts({ status: '' }))
    dispatch(fetchCategories())
  }, [dispatch])



  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // const filtered = useMemo(() => {
  //   return shorts
  //     .filter(s => {
  //       const matchSearch = s.title?.toLowerCase().includes(search.toLowerCase())
  //       const matchStatus = filterStatus === 'all' || s.status === filterStatus
  //       const matchPlatform = filterPlatform === 'all' || s.platform === filterPlatform
  //       return matchSearch && matchStatus && matchPlatform
  //     })
  //     .sort((a, b) => a.order - b.order)
  // }, [shorts, search, filterStatus, filterPlatform])

  const filtered = useMemo(() => {
    return shorts
      .filter(s => {
        const guestName = s.guest?.name?.toLowerCase() || ''
        const matchSearch =
          s.title?.toLowerCase().includes(search.toLowerCase()) ||
          guestName.includes(search.toLowerCase())
        const matchStatus = filterStatus === 'all' || s.status === filterStatus
        const matchPlatform = filterPlatform === 'all' || s.platform === filterPlatform
        return matchSearch && matchStatus && matchPlatform
      })
      .sort((a, b) => a.order - b.order)
  }, [shorts, search, filterStatus, filterPlatform])


  useEffect(() => {
    setOrderedShorts(filtered)
  }, [filtered])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage = () => setPage(1)

  // const handleSave = async (form) => {
  //   setSaving(true)
  //   try {
  //     if (modal?._id) {
  //       await dispatch(adminUpdateShort({ id: modal._id, data: form })).unwrap()
  //       showToast('Short updated successfully.')
  //     } else {
  //       await dispatch(adminCreateShort(form)).unwrap()
  //       showToast('Short added successfully.')
  //     }
  //     setModal(null)
  //   } catch (err) {
  //     showToast(err || 'Something went wrong.', 'error')
  //   } finally {
  //     setSaving(false)
  //   }
  // }

  // const handleSave = async (form) => {
  //   setSaving(true)
  //   try {
  //     let payload = { ...form }

  //     if (!modal?._id) {
  //       // For new shorts, default order = max existing order + 1
  //       const maxOrder = shorts.reduce((max, s) => Math.max(max, s.order || 0), 0)
  //       if (!payload.order || payload.order === 0) {
  //         payload.order = maxOrder + 1
  //       }
  //     }

  //     if (modal?._id) {
  //       await dispatch(adminUpdateShort({ id: modal._id, data: payload })).unwrap()
  //       showToast('Short updated successfully.')
  //     } else {
  //       await dispatch(adminCreateShort(payload)).unwrap()
  //       showToast('Short added successfully.')
  //     }
  //     setModal(null)
  //   } catch (err) {
  //     showToast(err || 'Something went wrong.', 'error')
  //   } finally {
  //     setSaving(false)
  //   }
  // }

  const handleSave = async (form) => {
    setSaving(true)
    try {
      let payload = { ...form }

      if (!modal?._id) {
        const maxOrder = shorts.reduce((max, s) => Math.max(max, s.order || 0), 0)
        if (!payload.order || payload.order === 0) {
          payload.order = maxOrder + 1
        }
      }

      if (modal?._id) {
        await dispatch(adminUpdateShort({ id: modal._id, data: payload })).unwrap()
        showToast('Short updated successfully.')
      } else {
        const result = await dispatch(adminCreateShort(payload)).unwrap()
        // New short goes to top visually
        setOrderedShorts(prev => [result, ...prev])
        showToast('Short added successfully.')
      }
      setModal(null)
    } catch (err) {
      showToast(err || 'Something went wrong.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const paginatedOrdered = orderedShorts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  )

  const handleDelete = async () => {
    try {
      await dispatch(adminDeleteShort(deleteTarget._id)).unwrap()
      showToast('Short deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  if (adminLoading && shorts.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading shorts…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Shorts</h1>
          <p className="text-muted text-sm mt-0.5">{shorts.length} total shorts</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(adminFetchAllShorts({ status: '' }))}
            className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
            title="Refresh"
          >
            <MdRefresh className="text-lg" />
          </button>
          <button
            onClick={() => setModal('add')}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
          >
            <MdAdd className="text-lg" />
            Add Short
          </button>
        </div>
      </div>

      {adminError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">
          {adminError}
        </div>
      )}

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




      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <SortableTable
          items={paginatedOrdered}
          onReorder={async (newOrder) => {
            const start = (page - 1) * ITEMS_PER_PAGE
            const updated = [...orderedShorts]
            updated.splice(start, ITEMS_PER_PAGE, ...newOrder)
            setOrderedShorts(updated)

            setSaveStatus('saving')
            try {
              const orderedIds = updated.map(s => s._id)
              await dispatch(saveShortOrder(orderedIds)).unwrap()
              setSaveStatus('saved')
              setTimeout(() => setSaveStatus(null), 2500)
            } catch {
              setSaveStatus(null)
              showToast('Failed to save order.', 'error')
            }
          }}
          saveStatus={saveStatus}
          loading={adminLoading}
          headers={[
            { label: 'Title' },
            { label: 'Platform', className: 'hidden md:table-cell' },
            { label: 'Category', className: 'hidden md:table-cell' },
            { label: 'Status' },
            { label: 'Actions', className: 'text-right pr-5' },
          ]}
          emptyState={
            <div className="text-center py-16 text-muted">
              <MdVideoCall className="text-4xl mx-auto mb-2 opacity-30" />
              <p className="text-sm">{adminLoading ? 'Loading…' : 'No shorts found.'}</p>
            </div>
          }
          renderRow={(short) => (
            <>
              <td className="px-4 py-4">
                <td className="px-4 py-4">
                  <p className="font-medium text-white truncate max-w-[200px]">{short.title}</p>
                  <p className="text-xs text-muted mt-0.5">
                    {short.guest?.name ? `with ${short.guest.name}` : 'No guest'}
                    {short.podcaster?.name ? ` · ${short.podcaster.name}` : ''}
                  </p>
                  <p className="text-xs text-muted font-mono truncate max-w-[200px] mt-0.5">{short.url}</p>
                </td>
                <p className="text-xs text-muted mt-0.5 font-mono truncate max-w-[200px]">{short.url}</p>
              </td>
              <td className="px-4 py-4 hidden md:table-cell">
                <PlatformBadge platform={short.platform} />
              </td>
              <td className="px-4 py-4 hidden md:table-cell">
                <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">
                  {short.category?.name || '-'}
                </span>
              </td>
              <td className="px-4 py-4">
                <StatusBadge status={short.status} />
              </td>
              <td className="px-4 py-4 pr-5">
                <div className="flex items-center justify-end gap-1">
                  {short.url && (
                    <a href={short.url} target="_blank" rel="noreferrer"
                      className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all">
                      <MdOpenInNew className="text-base" />
                    </a>
                  )}
                  <button onClick={() => setModal(short)} className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all">
                    <MdEdit className="text-base" />
                  </button>
                  <button onClick={() => setDeleteTarget(short)} className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all">
                    <MdDelete className="text-base" />
                  </button>
                </div>
              </td>
            </>
          )}
        />

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-border">
            <p className="text-xs text-muted">
              Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, orderedShorts.length)} of {orderedShorts.length}
            </p>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded-md text-xs font-medium transition-all ${p === page ? 'bg-primary text-dark' : 'text-muted hover:text-white hover:bg-white/10'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {modal && (
          <ShortModal
            short={modal === 'add' ? null : modal}
            categories={categories}
            nextOrder={shorts.reduce((max, s) => Math.max(max, s.order || 0), 0) + 1}
            onSave={handleSave}
            onClose={() => setModal(null)}
            saving={saving}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Delete "${deleteTarget.title}"? This cannot be undone.`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}