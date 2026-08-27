// // client/src/pages/admin/pages/AdminEpisodes.jsx

// import { useState, useMemo } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
//   MdClose, MdCheckCircle, MdSchedule, MdDrafts,
//   MdStar, MdStarBorder, MdOpenInNew, MdPodcasts
// } from 'react-icons/md'

// // ─── Dummy Data ───────────────────────────────────────────────────────────────

// const DUMMY_CATEGORIES = ['Business', 'Technology', 'Health', 'Education', 'Finance', 'Society']

// const INITIAL_EPISODES = [
//   { id: 1,  title: "Building India's Startup Ecosystem",  slug: 'building-india-startup', guest: 'Rahul Mehta',   category: 'Business',    status: 'published', featured: true,  duration: '58:24', publishedAt: '2025-07-02', youtubeUrl: 'https://youtube.com' },
//   { id: 2,  title: 'Women in Tech Leadership',            slug: 'women-tech-leadership',  guest: 'Priya Singh',   category: 'Technology',  status: 'published', featured: false, duration: '45:10', publishedAt: '2025-06-28', youtubeUrl: 'https://youtube.com' },
//   { id: 3,  title: 'Future of EdTech in India',          slug: 'future-edtech-india',    guest: 'Arun Sharma',   category: 'Education',   status: 'draft',     featured: false, duration: '52:00', publishedAt: '',           youtubeUrl: '' },
//   { id: 4,  title: 'Climate Innovation & Green Finance',  slug: 'climate-innovation',     guest: 'Neha Gupta',    category: 'Finance',     status: 'published', featured: true,  duration: '61:45', publishedAt: '2025-06-20', youtubeUrl: 'https://youtube.com' },
//   { id: 5,  title: 'The Creator Economy Revolution',     slug: 'creator-economy',        guest: 'Vikram Joshi',  category: 'Business',    status: 'scheduled', featured: false, duration: '49:30', publishedAt: '2025-07-15', youtubeUrl: 'https://youtube.com' },
//   { id: 6,  title: 'Mental Health in Corporate India',   slug: 'mental-health-corporate',guest: 'Dr. Asha Rao',  category: 'Health',      status: 'published', featured: false, duration: '55:15', publishedAt: '2025-06-10', youtubeUrl: 'https://youtube.com' },
//   { id: 7,  title: 'AI & the Future of Work',            slug: 'ai-future-work',         guest: 'Karan Malhotra',category: 'Technology',  status: 'draft',     featured: false, duration: '63:00', publishedAt: '',           youtubeUrl: '' },
//   { id: 8,  title: 'Rural India & Digital Inclusion',    slug: 'rural-digital-inclusion', guest: 'Sunita Verma', category: 'Society',     status: 'published', featured: true,  duration: '47:22', publishedAt: '2025-05-30', youtubeUrl: 'https://youtube.com' },
// ]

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

// const EMPTY_FORM = {
//   title: '', slug: '', guest: '', category: '', duration: '',
//   youtubeUrl: '', spotifyUrl: '', description: '',
//   status: 'draft', featured: false,
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function slugify(str) {
//   return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
// }

// function StatusBadge({ status }) {
//   const map = {
//     published: { cls: 'bg-green-400/10 text-green-400 border-green-400/20', icon: MdCheckCircle },
//     draft:     { cls: 'bg-gray-400/10  text-gray-400  border-gray-400/20',  icon: MdDrafts     },
//     scheduled: { cls: 'bg-blue-400/10  text-blue-400  border-blue-400/20',  icon: MdSchedule   },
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

// // ─── Episode Modal (Add / Edit) ───────────────────────────────────────────────

// function EpisodeModal({ episode, onSave, onClose }) {
//   const isEdit = !!episode?.id
//   const [form, setForm] = useState(episode || EMPTY_FORM)
//   const [errors, setErrors] = useState({})

//   const set = (field, value) => {
//     setForm(prev => {
//       const next = { ...prev, [field]: value }
//       if (field === 'title' && !isEdit) next.slug = slugify(value)
//       return next
//     })
//     if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
//   }

//   const validate = () => {
//     const e = {}
//     if (!form.title.trim())    e.title    = 'Title is required'
//     if (!form.slug.trim())     e.slug     = 'Slug is required'
//     if (!form.category.trim()) e.category = 'Category is required'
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
//         className="relative bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
//               <MdPodcasts className="text-primary text-base" />
//             </div>
//             <h2 className="font-heading font-semibold text-white">
//               {isEdit ? 'Edit Episode' : 'Add Episode'}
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
//               <Field label="Episode Title *" error={errors.title}>
//                 <input
//                   value={form.title}
//                   onChange={e => set('title', e.target.value)}
//                   placeholder="e.g. Building India's Startup Ecosystem"
//                   className={inputCls(errors.title)}
//                 />
//               </Field>
//             </div>

//             <Field label="Slug *" error={errors.slug}>
//               <input
//                 value={form.slug}
//                 onChange={e => set('slug', slugify(e.target.value))}
//                 placeholder="building-india-startup"
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             <Field label="Guest Name" error={errors.guest}>
//               <input
//                 value={form.guest}
//                 onChange={e => set('guest', e.target.value)}
//                 placeholder="e.g. Rahul Mehta"
//                 className={inputCls(errors.title)}
//               />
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

//             <Field label="Duration" error={errors.duration}>
//               <input
//                 value={form.duration}
//                 onChange={e => set('duration', e.target.value)}
//                 placeholder="e.g. 58:24"
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             <Field label="YouTube URL" error={errors.youtubeUrl}>
//               <input
//                 value={form.youtubeUrl}
//                 onChange={e => set('youtubeUrl', e.target.value)}
//                 placeholder="https://youtube.com/watch?v=..."
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             <Field label="Spotify URL" error={errors.spotifyUrl}>
//               <input
//                 value={form.spotifyUrl}
//                 onChange={e => set('spotifyUrl', e.target.value)}
//                 placeholder="https://open.spotify.com/episode/..."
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
//                 <option value="scheduled">Scheduled</option>
//               </select>
//             </Field>

//             <div className="sm:col-span-2">
//               <Field label="Description" error={errors.description}>
//                 <textarea
//                   value={form.description}
//                   onChange={e => set('description', e.target.value)}
//                   placeholder="Brief description of the episode..."
//                   rows={3}
//                   className={inputCls(errors.title) + ' resize-none'}
//                 />
//               </Field>
//             </div>

//             {/* Featured toggle */}
//             <div className="sm:col-span-2">
//               <label className="flex items-center gap-3 cursor-pointer group">
//                 <div
//                   onClick={() => set('featured', !form.featured)}
//                   className={`w-10 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5
//                     ${form.featured ? 'bg-primary' : 'bg-border'}`}
//                 >
//                   <motion.div
//                     animate={{ x: form.featured ? 20 : 0 }}
//                     transition={{ type: 'spring', stiffness: 500, damping: 30 }}
//                     className="w-4 h-4 rounded-full bg-white shadow-sm"
//                   />
//                 </div>
//                 <span className="text-sm text-white/80 group-hover:text-white transition-colors">
//                   Mark as Featured
//                 </span>
//               </label>
//             </div>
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
//               {isEdit ? 'Save Changes' : 'Add Episode'}
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </div>
//   )
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────

// const ITEMS_PER_PAGE = 6

// export default function AdminEpisodes() {
//   const [episodes, setEpisodes]       = useState(INITIAL_EPISODES)
//   const [search, setSearch]           = useState('')
//   const [filterStatus, setFilterStatus] = useState('all')
//   const [filterCategory, setFilterCategory] = useState('all')
//   const [page, setPage]               = useState(1)
//   const [modal, setModal]             = useState(null)   // null | 'add' | episode obj
//   const [deleteTarget, setDeleteTarget] = useState(null) // episode obj
//   const [toast, setToast]             = useState(null)   // { message, type }

//   // ── Toast helper ────────────────────────────────────────────────────────────
//   const showToast = (message, type = 'success') => {
//     setToast({ message, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   // ── Filtered + paginated data ────────────────────────────────────────────
//   const filtered = useMemo(() => {
//     return episodes.filter(ep => {
//       const matchSearch =
//         ep.title.toLowerCase().includes(search.toLowerCase()) ||
//         ep.guest.toLowerCase().includes(search.toLowerCase())
//       const matchStatus   = filterStatus   === 'all' || ep.status   === filterStatus
//       const matchCategory = filterCategory === 'all' || ep.category === filterCategory
//       return matchSearch && matchStatus && matchCategory
//     })
//   }, [episodes, search, filterStatus, filterCategory])

//   const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
//   const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

//   const resetPage = () => setPage(1)

//   // ── CRUD handlers ────────────────────────────────────────────────────────
//   const handleSave = (form) => {
//     if (form.id) {
//       setEpisodes(prev => prev.map(ep => ep.id === form.id ? { ...ep, ...form } : ep))
//       showToast('Episode updated successfully.')
//     } else {
//       const newEp = { ...form, id: Date.now() }
//       setEpisodes(prev => [newEp, ...prev])
//       showToast('Episode added successfully.')
//     }
//     setModal(null)
//   }

//   const handleDelete = () => {
//     setEpisodes(prev => prev.filter(ep => ep.id !== deleteTarget.id))
//     showToast('Episode deleted.', 'error')
//     setDeleteTarget(null)
//   }

//   const handleToggleFeatured = (id) => {
//     setEpisodes(prev => prev.map(ep =>
//       ep.id === id ? { ...ep, featured: !ep.featured } : ep
//     ))
//   }

//   return (
//     <div className="space-y-6 max-w-[1400px]">

//       {/* ── Header ──────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="font-heading font-bold text-white text-xl">Episodes</h1>
//           <p className="text-muted text-sm mt-0.5">{episodes.length} total episodes</p>
//         </div>
//         <button
//           onClick={() => setModal('add')}
//           className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
//         >
//           <MdAdd className="text-lg" />
//           Add Episode
//         </button>
//       </div>

//       {/* ── Filters ─────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row gap-3">
//         {/* Search */}
//         <div className="relative flex-1">
//           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
//           <input
//             value={search}
//             onChange={e => { setSearch(e.target.value); resetPage() }}
//             placeholder="Search by title or guest…"
//             className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
//           />
//         </div>

//         {/* Status filter */}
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
//             <option value="scheduled">Scheduled</option>
//           </select>
//         </div>

//         {/* Category filter */}
//         <select
//           value={filterCategory}
//           onChange={e => { setFilterCategory(e.target.value); resetPage() }}
//           className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer"
//         >
//           <option value="all">All Categories</option>
//           {DUMMY_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
//         </select>
//       </div>

//       {/* ── Table ───────────────────────────────────────────────────────── */}
//       <div className="bg-card border border-border rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead>
//               <tr className="border-b border-border bg-darker">
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Episode</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Category</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Duration</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden sm:table-cell">Featured</th>
//                 <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-border">
//               <AnimatePresence mode="popLayout">
//                 {paginated.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} className="text-center py-16 text-muted">
//                       <MdPodcasts className="text-4xl mx-auto mb-2 opacity-30" />
//                       <p className="text-sm">No episodes found.</p>
//                     </td>
//                   </tr>
//                 ) : (
//                   paginated.map(ep => (
//                     <motion.tr
//                       key={ep.id}
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className="hover:bg-white/[0.02] transition-colors group"
//                     >
//                       {/* Title + guest */}
//                       <td className="px-5 py-4">
//                         <p className="font-medium text-white truncate max-w-[260px]">{ep.title}</p>
//                         <p className="text-xs text-muted mt-0.5">with {ep.guest || '-'}</p>
//                       </td>

//                       {/* Category */}
//                       <td className="px-4 py-4 hidden md:table-cell">
//                         <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">
//                           {ep.category || '-'}
//                         </span>
//                       </td>

//                       {/* Duration */}
//                       <td className="px-4 py-4 hidden lg:table-cell text-muted text-xs">
//                         {ep.duration || '-'}
//                       </td>

//                       {/* Status */}
//                       <td className="px-4 py-4">
//                         <StatusBadge status={ep.status} />
//                       </td>

//                       {/* Featured */}
//                       <td className="px-4 py-4 hidden sm:table-cell">
//                         <button
//                           onClick={() => handleToggleFeatured(ep.id)}
//                           className="transition-colors"
//                           title={ep.featured ? 'Remove from featured' : 'Mark as featured'}
//                         >
//                           {ep.featured
//                             ? <MdStar className="text-primary text-xl" />
//                             : <MdStarBorder className="text-muted text-xl hover:text-primary" />
//                           }
//                         </button>
//                       </td>

//                       {/* Actions */}
//                       <td className="px-5 py-4">
//                         <div className="flex items-center justify-end gap-1">
//                           {ep.youtubeUrl && (
//                             <a
//                               href={ep.youtubeUrl}
//                               target="_blank"
//                               rel="noreferrer"
//                               className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all"
//                               title="View on YouTube"
//                             >
//                               <MdOpenInNew className="text-base" />
//                             </a>
//                           )}
//                           <button
//                             onClick={() => setModal(ep)}
//                             className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
//                             title="Edit"
//                           >
//                             <MdEdit className="text-base" />
//                           </button>
//                           <button
//                             onClick={() => setDeleteTarget(ep)}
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
//           <EpisodeModal
//             episode={modal === 'add' ? null : modal}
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


// client/src/pages/admin/pages/AdminEpisodes.jsx


import SortableTable from '../components/SortableTable'
import { arrayMove } from '@dnd-kit/sortable'
import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { saveEpisodeOrder } from '@store/slices/reorderSlice'
import GuestPodcasterFields from '../components/GuestPodcasterFields'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
  MdClose, MdCheckCircle, MdSchedule, MdDrafts,
  MdStar, MdStarBorder, MdOpenInNew, MdPodcasts,
  MdRefresh
} from 'react-icons/md'
import {
  adminFetchAllEpisodes,
  adminCreateEpisode,
  adminUpdateEpisode,
  adminDeleteEpisode,
  adminToggleFeatured,
} from '@store/slices/episodesSlice'
import { fetchCategories } from '@store/slices/categoriesSlice'

// ─── Helpers (outside component - fixes focus bug) ────────────────────────────

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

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

function StatusBadge({ status }) {
  const map = {
    published: { cls: 'bg-green-400/10 text-green-400 border-green-400/20', icon: MdCheckCircle },
    draft: { cls: 'bg-gray-400/10  text-gray-400  border-gray-400/20', icon: MdDrafts },
    scheduled: { cls: 'bg-blue-400/10  text-blue-400  border-blue-400/20', icon: MdSchedule },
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

// ─── Episode Modal ────────────────────────────────────────────────────────────

const EMPTY_FORM = {
  title: '', slug: '', guest: '', podcaster: '', category: '', duration: '',
  youtubeUrl: '', spotifyUrl: '', spreakerUrl: '',
  description: '', tags: '', status: 'draft',
  featured: false, thumbnail: '',
}

function EpisodeModal({ episode, categories, onSave, onClose, saving }) {
  const isEdit = !!episode?._id
  const [form, setForm] = useState(() => {
    if (!episode) return EMPTY_FORM
    return {
      title: episode.title || '',
      slug: episode.slug || '',
      guest: episode.guest?._id || episode.guest || '',
      podcaster: episode.podcaster?._id || episode.podcaster || '',
      category: episode.category?._id || episode.category || '',
      duration: episode.duration || '',
      youtubeUrl: episode.youtubeUrl || '',
      spotifyUrl: episode.spotifyUrl || '',
      spreakerUrl: episode.spreakerUrl || '',
      description: episode.description || '',
      tags: Array.isArray(episode.tags) ? episode.tags.join(', ') : (episode.tags || ''),
      status: episode.status || 'draft',
      featured: episode.featured || false,
      thumbnail: episode.thumbnail || '',
    }
  })
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm(prev => {
      const next = { ...prev, [field]: value }
      if (field === 'title' && !isEdit) next.slug = slugify(value)
      return next
    })
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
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
        className="relative bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MdPodcasts className="text-primary text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white">
              {isEdit ? 'Edit Episode' : 'Add Episode'}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="sm:col-span-2">
              <Field label="Episode Title *" error={errors.title}>
                <input
                  value={form.title}
                  onChange={e => set('title', e.target.value)}
                  placeholder="e.g. Building India's Startup Ecosystem"
                  className={inputCls(errors.title)}
                />
              </Field>
            </div>

            <Field label="Slug" error={errors.slug}>
              <input
                value={form.slug}
                onChange={e => set('slug', slugify(e.target.value))}
                placeholder="auto-generated"
                className={inputCls(false)}
              />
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

            {/* <Field label="Guest ID (MongoDB ObjectId)" error={errors.guest}>
              <input
                value={form.guest}
                onChange={e => set('guest', e.target.value)}
                placeholder="Paste MongoDB _id from Guests page"
                className={inputCls(false)}
              />
              <p className="text-muted text-[10px] mt-1">
                Go to Guests page → copy the guest's _id → paste here
              </p>
            </Field> */}
            <div className="sm:col-span-2">
              <GuestPodcasterFields
                guestId={form.guest}
                podcasterId={form.podcaster}
                onGuestChange={val => set('guest', val)}
                onPodcasterChange={val => set('podcaster', val)}
              />
            </div>

            <Field label="Duration" error={errors.duration}>
              <input
                value={form.duration}
                onChange={e => set('duration', e.target.value)}
                placeholder="e.g. 58:24"
                className={inputCls(false)}
              />
            </Field>

            <Field label="YouTube URL" error={errors.youtubeUrl}>
              <input
                value={form.youtubeUrl}
                onChange={e => set('youtubeUrl', e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                className={inputCls(false)}
              />
            </Field>

            <Field label="Spotify URL" error={errors.spotifyUrl}>
              <input
                value={form.spotifyUrl}
                onChange={e => set('spotifyUrl', e.target.value)}
                placeholder="https://open.spotify.com/episode/..."
                className={inputCls(false)}
              />
            </Field>

            <Field label="Spreaker URL" error={errors.spreakerUrl}>
              <input
                value={form.spreakerUrl}
                onChange={e => set('spreakerUrl', e.target.value)}
                placeholder="https://spreaker.com/..."
                className={inputCls(false)}
              />
            </Field>

            <Field label="Thumbnail URL" error={errors.thumbnail}>
              <input
                value={form.thumbnail}
                onChange={e => set('thumbnail', e.target.value)}
                placeholder="https://..."
                className={inputCls(false)}
              />
            </Field>

            <Field label="Tags (comma separated)" error={errors.tags}>
              <input
                value={form.tags}
                onChange={e => set('tags', e.target.value)}
                placeholder="startup, india, technology"
                className={inputCls(false)}
              />
            </Field>

            <Field label="Status" error={errors.status}>
              <select
                value={form.status}
                onChange={e => set('status', e.target.value)}
                className={inputCls(false)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </Field>

            <div className="sm:col-span-2">
              <Field label="Description" error={errors.description}>
                <textarea
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  placeholder="Brief description of the episode..."
                  rows={3}
                  className={`${inputCls(false)} resize-none`}
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div
                  onClick={() => set('featured', !form.featured)}
                  className={`w-10 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5 cursor-pointer
                    ${form.featured ? 'bg-primary' : 'bg-border'}`}
                >
                  <motion.div
                    animate={{ x: form.featured ? 20 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="w-4 h-4 rounded-full bg-white shadow-sm"
                  />
                </div>
                <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                  Mark as Featured
                </span>
              </label>
            </div>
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
              {isEdit ? 'Save Changes' : 'Add Episode'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10

export default function AdminEpisodes() {
  const dispatch = useDispatch()
  const { adminAll: episodes, adminLoading, adminError } = useSelector(s => s.episodes)
  const { all: categories } = useSelector(s => s.categories)
  const [orderedEpisodes, setOrderedEpisodes] = useState([])
  const [saveStatus, setSaveStatus] = useState(null) // null | 'saving' | 'saved'

  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    dispatch(adminFetchAllEpisodes({ status: '' }))
    dispatch(fetchCategories())
  }, [dispatch])



  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // ── Filter ────────────────────────────────────────────────────────────────
  // const filtered = useMemo(() => {
  //   return episodes.filter(ep => {
  //     const title = ep.title?.toLowerCase() || ''
  //     const guest = typeof ep.guest === 'object'
  //       ? ep.guest?.name?.toLowerCase() || ''
  //       : ep.guest?.toLowerCase() || ''
  //     const matchSearch = title.includes(search.toLowerCase()) || guest.includes(search.toLowerCase())
  //     const matchStatus = filterStatus === 'all' || ep.status === filterStatus
  //     const catSlug = typeof ep.category === 'object' ? ep.category?._id : ep.category
  //     const matchCategory = filterCategory === 'all' || catSlug === filterCategory
  //     return matchSearch && matchStatus && matchCategory
  //   })
  // }, [episodes, search, filterStatus, filterCategory])

  const filtered = useMemo(() => {
    return episodes.filter(ep => {
      const guestName = ep.guest?.name?.toLowerCase() || ''
      const matchSearch =
        ep.title?.toLowerCase().includes(search.toLowerCase()) ||
        guestName.includes(search.toLowerCase())
      const matchStatus = filterStatus === 'all' || ep.status === filterStatus
      const catId = typeof ep.category === 'object' ? ep.category?._id : ep.category
      const matchCategory = filterCategory === 'all' || catId === filterCategory
      return matchSearch && matchStatus && matchCategory
    })
  }, [episodes, search, filterStatus, filterCategory])


  // ─── Sync orderedEpisodes when filtered changes ───────────────────────────────
  useEffect(() => {
    setOrderedEpisodes(filtered)
  }, [filtered])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage = () => setPage(1)

  // ── CRUD ──────────────────────────────────────────────────────────────────
  // const handleSave = async (form) => {
  //   setSaving(true);
  //   console.log("Data in front", form)
  //   try {
  //     if (modal?._id) {
  //       await dispatch(adminUpdateEpisode({ id: modal._id, data: form })).unwrap()
  //       showToast('Episode updated successfully.')
  //     } else {
  //       await dispatch(adminCreateEpisode(form)).unwrap()
  //       showToast('Episode added successfully.')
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
  //     const isObjectId = (str) => /^[0-9a-fA-F]{24}$/.test(str)

  //     const payload = {
  //       ...form,
  //       // Only send guest if it's a valid ObjectId, otherwise omit it
  //       guest: form.guest && isObjectId(form.guest) ? form.guest : undefined,
  //     }

  //     if (modal?._id) {
  //       await dispatch(adminUpdateEpisode({ id: modal._id, data: payload })).unwrap()
  //       showToast('Episode updated successfully.')
  //     } else {
  //       await dispatch(adminCreateEpisode(payload)).unwrap()
  //       showToast('Episode added successfully.')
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
      const isObjectId = (str) => /^[0-9a-fA-F]{24}$/.test(str)
      const payload = {
        ...form,
        guest: form.guest || undefined,
        podcaster: form.podcaster || undefined,
      }

      if (modal?._id) {
        await dispatch(adminUpdateEpisode({ id: modal._id, data: payload })).unwrap()
        showToast('Episode updated successfully.')
      } else {
        const result = await dispatch(adminCreateEpisode(payload)).unwrap()
        // New item goes to top of ordered list
        setOrderedEpisodes(prev => [result, ...prev])
        showToast('Episode added successfully.')
      }
      setModal(null)
    } catch (err) {
      showToast(err || 'Something went wrong.', 'error')
    } finally {
      setSaving(false)
    }
  }


  // ─── Reorder handler ──────────────────────────────────────────────────────────
  const handleReorder = (newOrder) => {
    setOrderedEpisodes(newOrder)
    // Optional: persist order to backend here if you have an order field
  }

  const paginatedOrdered = orderedEpisodes.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  )

  const handleDelete = async () => {
    try {
      await dispatch(adminDeleteEpisode(deleteTarget._id)).unwrap()
      showToast('Episode deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleToggleFeatured = async (id) => {
    try {
      await dispatch(adminToggleFeatured(id)).unwrap()
    } catch {
      showToast('Failed to update featured.', 'error')
    }
  }

  // ── Loading state ─────────────────────────────────────────────────────────
  if (adminLoading && episodes.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading episodes…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Episodes</h1>
          <p className="text-muted text-sm mt-0.5">{episodes.length} total episodes</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(adminFetchAllEpisodes({ status: '' }))}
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
            Add Episode
          </button>
        </div>
      </div>

      {/* ── Error banner ─────────────────────────────────────────────────── */}
      {adminError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">
          {adminError}
        </div>
      )}

      {/* ── Filters ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); resetPage() }}
            placeholder="Search by title or guest…"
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
            <option value="scheduled">Scheduled</option>
          </select>
        </div>
        <select
          value={filterCategory}
          onChange={e => { setFilterCategory(e.target.value); resetPage() }}
          className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer"
        >
          <option value="all">All Categories</option>
          {categories.map(c => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* ── Table ───────────────────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <SortableTable
          items={paginatedOrdered}
          onReorder={async (newOrder) => {
            // 1. Update local state immediately (optimistic)
            const start = (page - 1) * ITEMS_PER_PAGE
            const updated = [...orderedEpisodes]
            updated.splice(start, ITEMS_PER_PAGE, ...newOrder)
            setOrderedEpisodes(updated)

            // 2. Save to backend
            setSaveStatus('saving')
            try {
              const orderedIds = updated.map(ep => ep._id)
              await dispatch(saveEpisodeOrder(orderedIds)).unwrap()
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
            { label: 'Episode' },
            { label: 'Category', className: 'hidden md:table-cell' },
            { label: 'Duration', className: 'hidden lg:table-cell' },
            { label: 'Status' },
            { label: 'Featured', className: 'hidden sm:table-cell' },
            { label: 'Actions', className: 'text-right pr-5' },
          ]}
          emptyState={
            <div className="text-center py-16 text-muted">
              <MdPodcasts className="text-4xl mx-auto mb-2 opacity-30" />
              <p className="text-sm">No episodes found.</p>
            </div>
          }
          renderRow={(ep) => (
            <>
              <td className="px-4 py-4">
                <p className="font-medium text-white truncate max-w-[220px]">{ep.title}</p>
                {/* <p className="text-xs text-muted mt-0.5">
                  {ep.guest?.name ? `with ${ep.guest.name}` : ep.guest ? `with ${ep.guest}` : 'No guest'}
                </p> */}
                <p className="text-xs text-muted mt-0.5">
                  {ep.guest?.name ? `with ${ep.guest.name}` : 'No guest'}
                  {ep.podcaster?.name ? ` · ${ep.podcaster.name}` : ''}
                </p>
              </td>
              <td className="px-4 py-4 hidden md:table-cell">
                <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">
                  {ep.category?.name || '-'}
                </span>
              </td>
              <td className="px-4 py-4 hidden lg:table-cell text-muted text-xs">
                {ep.duration || '-'}
              </td>
              <td className="px-4 py-4">
                <StatusBadge status={ep.status} />
              </td>
              <td className="px-4 py-4 hidden sm:table-cell">
                <button onClick={() => handleToggleFeatured(ep._id)}>
                  {ep.featured
                    ? <MdStar className="text-primary text-xl" />
                    : <MdStarBorder className="text-muted text-xl hover:text-primary" />
                  }
                </button>
              </td>
              <td className="px-4 py-4 pr-5">
                <div className="flex items-center justify-end gap-1">
                  {ep.youtubeUrl && (
                    <a href={ep.youtubeUrl} target="_blank" rel="noreferrer"
                      className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all">
                      <MdOpenInNew className="text-base" />
                    </a>
                  )}
                  <button onClick={() => setModal(ep)} className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all">
                    <MdEdit className="text-base" />
                  </button>
                  <button onClick={() => setDeleteTarget(ep)} className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all">
                    <MdDelete className="text-base" />
                  </button>
                </div>
              </td>
            </>
          )}
        />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-border">
            <p className="text-xs text-muted">
              Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, orderedEpisodes.length)} of {orderedEpisodes.length}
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
        {modal && (
          <EpisodeModal
            episode={modal === 'add' ? null : modal}
            categories={categories}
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