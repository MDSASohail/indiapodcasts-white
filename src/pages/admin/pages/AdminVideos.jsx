// // client/src/pages/admin/pages/AdminVideos.jsx

// import { useState, useMemo } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
//   MdClose, MdCheckCircle, MdDrafts, MdStar, MdStarBorder,
//   MdOpenInNew, MdVideoLibrary
// } from 'react-icons/md'

// // ─── Dummy Data ───────────────────────────────────────────────────────────────

// const DUMMY_CATEGORIES = ['Business', 'Technology', 'Health', 'Education', 'Finance', 'Society']

// const INITIAL_VIDEOS = [
//   { id: 1,  title: "India's Top 10 Entrepreneurs of 2025",   slug: 'top-10-entrepreneurs',   category: 'Business',   youtubeUrl: 'https://youtube.com', youtubeId: 'abc123', views: 12400, featured: true,  status: 'published', description: 'A deep dive into the top entrepreneurs shaping India.' },
//   { id: 2,  title: 'How AI is Changing Indian Healthcare',   slug: 'ai-changing-healthcare',  category: 'Health',     youtubeUrl: 'https://youtube.com', youtubeId: 'def456', views: 8900,  featured: false, status: 'published', description: '' },
//   { id: 3,  title: 'The Rise of D2C Brands in India',       slug: 'rise-d2c-brands',         category: 'Business',   youtubeUrl: 'https://youtube.com', youtubeId: 'ghi789', views: 6700,  featured: true,  status: 'published', description: '' },
//   { id: 4,  title: 'EdTech Boom: What Students Need to Know',slug: 'edtech-boom',             category: 'Education',  youtubeUrl: '',                    youtubeId: '',       views: 0,     featured: false, status: 'draft',     description: '' },
//   { id: 5,  title: 'Green Finance & Sustainable Investing',  slug: 'green-finance',           category: 'Finance',    youtubeUrl: 'https://youtube.com', youtubeId: 'jkl012', views: 4300,  featured: false, status: 'published', description: '' },
//   { id: 6,  title: 'Women Leading the Tech Revolution',      slug: 'women-tech-revolution',   category: 'Technology', youtubeUrl: 'https://youtube.com', youtubeId: 'mno345', views: 9800,  featured: true,  status: 'published', description: '' },
//   { id: 7,  title: 'Mental Health Conversations in India',   slug: 'mental-health-india',     category: 'Health',     youtubeUrl: '',                    youtubeId: '',       views: 0,     featured: false, status: 'draft',     description: '' },
//   { id: 8,  title: 'Social Media & Society: A Deep Dive',   slug: 'social-media-society',    category: 'Society',    youtubeUrl: 'https://youtube.com', youtubeId: 'pqr678', views: 5100,  featured: false, status: 'published', description: '' },
// ]

// const EMPTY_FORM = {
//   title: '', slug: '', category: '', youtubeUrl: '',
//   youtubeId: '', description: '', status: 'draft', featured: false,
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function slugify(str) {
//   return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
// }

// function formatViews(n) {
//   if (n >= 1000) return (n / 1000).toFixed(1) + 'K'
//   return n.toString()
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

// // ─── Video Modal ──────────────────────────────────────────────────────────────


// function VideoModal({ video, onSave, onClose }) {
//   const isEdit = !!video?.id
//   const [form, setForm]     = useState(video || EMPTY_FORM)
//   const [errors, setErrors] = useState({})

//   const set = (field, value) => {
//     setForm(prev => {
//       const next = { ...prev, [field]: value }
//       if (field === 'title' && !isEdit) next.slug = slugify(value)
//       // Auto-extract YouTube ID from URL
//       if (field === 'youtubeUrl') {
//         const match = value.match(/(?:v=|youtu\.be\/)([^&?/]+)/)
//         if (match) next.youtubeId = match[1]
//       }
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
//             <div className="w-8 h-8 rounded-lg bg-blue-400/10 border border-blue-400/20 flex items-center justify-center">
//               <MdVideoLibrary className="text-blue-400 text-base" />
//             </div>
//             <h2 className="font-heading font-semibold text-white">
//               {isEdit ? 'Edit Video' : 'Add Video'}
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
//               <Field label="Video Title *" error={errors.title}>
//                 <input
//                   value={form.title}
//                   onChange={e => set('title', e.target.value)}
//                   placeholder="e.g. India's Top 10 Entrepreneurs of 2025"
//                   className={inputCls(errors.title)}
//                 />
//               </Field>
//             </div>

//             <Field label="Slug *" error={errors.slug}>
//               <input
//                 value={form.slug}
//                 onChange={e => set('slug', slugify(e.target.value))}
//                 placeholder="top-10-entrepreneurs"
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

//             <div className="sm:col-span-2">
//               <Field label="YouTube URL" error={errors.youtubeUrl}>
//                 <input
//                   value={form.youtubeUrl}
//                   onChange={e => set('youtubeUrl', e.target.value)}
//                   placeholder="https://youtube.com/watch?v=..."
//                   className={inputCls(errors.title)}
//                 />
//               </Field>
//             </div>

//             <Field label="YouTube ID (auto-filled)" error={errors.youtubeId}>
//               <input
//                 value={form.youtubeId}
//                 onChange={e => set('youtubeId', e.target.value)}
//                 placeholder="e.g. abc123"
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

//             <div className="sm:col-span-2">
//               <Field label="Description" error={errors.description}>
//                 <textarea
//                   value={form.description}
//                   onChange={e => set('description', e.target.value)}
//                   placeholder="Brief description of the video..."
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

//           {/* YouTube preview */}
//           {form.youtubeId && (
//             <div className="rounded-xl overflow-hidden border border-border aspect-video bg-darker">
//               <iframe
//                 src={`https://www.youtube.com/embed/${form.youtubeId}`}
//                 className="w-full h-full"
//                 allowFullScreen
//                 title="YouTube preview"
//               />
//             </div>
//           )}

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
//               {isEdit ? 'Save Changes' : 'Add Video'}
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </div>
//   )
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────

// const ITEMS_PER_PAGE = 6

// export default function AdminVideos() {
//   const [videos, setVideos]             = useState(INITIAL_VIDEOS)
//   const [search, setSearch]             = useState('')
//   const [filterStatus, setFilterStatus] = useState('all')
//   const [filterCategory, setFilterCategory] = useState('all')
//   const [page, setPage]                 = useState(1)
//   const [modal, setModal]               = useState(null)
//   const [deleteTarget, setDeleteTarget] = useState(null)
//   const [toast, setToast]               = useState(null)

//   const showToast = (message, type = 'success') => {
//     setToast({ message, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   const filtered = useMemo(() => {
//     return videos.filter(v => {
//       const matchSearch   = v.title.toLowerCase().includes(search.toLowerCase())
//       const matchStatus   = filterStatus   === 'all' || v.status   === filterStatus
//       const matchCategory = filterCategory === 'all' || v.category === filterCategory
//       return matchSearch && matchStatus && matchCategory
//     })
//   }, [videos, search, filterStatus, filterCategory])

//   const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
//   const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
//   const resetPage  = () => setPage(1)

//   const handleSave = (form) => {
//     if (form.id) {
//       setVideos(prev => prev.map(v => v.id === form.id ? { ...v, ...form } : v))
//       showToast('Video updated successfully.')
//     } else {
//       setVideos(prev => [{ ...form, id: Date.now(), views: 0 }, ...prev])
//       showToast('Video added successfully.')
//     }
//     setModal(null)
//   }

//   const handleDelete = () => {
//     setVideos(prev => prev.filter(v => v.id !== deleteTarget.id))
//     showToast('Video deleted.', 'error')
//     setDeleteTarget(null)
//   }

//   const handleToggleFeatured = (id) => {
//     setVideos(prev => prev.map(v => v.id === id ? { ...v, featured: !v.featured } : v))
//   }

//   return (
//     <div className="space-y-6 max-w-[1400px]">

//       {/* ── Header ──────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="font-heading font-bold text-white text-xl">Videos</h1>
//           <p className="text-muted text-sm mt-0.5">{videos.length} total videos</p>
//         </div>
//         <button
//           onClick={() => setModal('add')}
//           className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
//         >
//           <MdAdd className="text-lg" />
//           Add Video
//         </button>
//       </div>

//       {/* ── Filters ─────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row gap-3">
//         <div className="relative flex-1">
//           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
//           <input
//             value={search}
//             onChange={e => { setSearch(e.target.value); resetPage() }}
//             placeholder="Search videos…"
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
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Title</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Category</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Views</th>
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
//                       <MdVideoLibrary className="text-4xl mx-auto mb-2 opacity-30" />
//                       <p className="text-sm">No videos found.</p>
//                     </td>
//                   </tr>
//                 ) : (
//                   paginated.map(video => (
//                     <motion.tr
//                       key={video.id}
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className="hover:bg-white/[0.02] transition-colors group"
//                     >
//                       <td className="px-5 py-4">
//                         <p className="font-medium text-white truncate max-w-[260px]">{video.title}</p>
//                         {video.youtubeId && (
//                           <p className="text-xs text-muted mt-0.5 font-mono">ID: {video.youtubeId}</p>
//                         )}
//                       </td>
//                       <td className="px-4 py-4 hidden md:table-cell">
//                         <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">
//                           {video.category || '-'}
//                         </span>
//                       </td>
//                       <td className="px-4 py-4 hidden lg:table-cell text-muted text-xs">
//                         {video.views > 0 ? formatViews(video.views) : '-'}
//                       </td>
//                       <td className="px-4 py-4">
//                         <StatusBadge status={video.status} />
//                       </td>
//                       <td className="px-4 py-4 hidden sm:table-cell">
//                         <button
//                           onClick={() => handleToggleFeatured(video.id)}
//                           title={video.featured ? 'Remove from featured' : 'Mark as featured'}
//                         >
//                           {video.featured
//                             ? <MdStar className="text-primary text-xl" />
//                             : <MdStarBorder className="text-muted text-xl hover:text-primary transition-colors" />
//                           }
//                         </button>
//                       </td>
//                       <td className="px-5 py-4">
//                         <div className="flex items-center justify-end gap-1">
//                           {video.youtubeUrl && (
//                             <a
//                               href={video.youtubeUrl}
//                               target="_blank"
//                               rel="noreferrer"
//                               className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all"
//                               title="View on YouTube"
//                             >
//                               <MdOpenInNew className="text-base" />
//                             </a>
//                           )}
//                           <button
//                             onClick={() => setModal(video)}
//                             className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
//                             title="Edit"
//                           >
//                             <MdEdit className="text-base" />
//                           </button>
//                           <button
//                             onClick={() => setDeleteTarget(video)}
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
//           <VideoModal
//             video={modal === 'add' ? null : modal}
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


// client/src/pages/admin/pages/AdminVideos.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { saveVideoOrder } from '@store/slices/reorderSlice'
import SortableTable from '../components/SortableTable'
import GuestPodcasterFields from '../components/GuestPodcasterFields'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
  MdClose, MdCheckCircle, MdDrafts, MdStar, MdStarBorder,
  MdOpenInNew, MdVideoLibrary, MdRefresh
} from 'react-icons/md'
import {
  adminFetchAllVideos,
  adminCreateVideo,
  adminUpdateVideo,
  adminDeleteVideo,
} from '@store/slices/videosSlice'
import { fetchCategories } from '@store/slices/categoriesSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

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

function formatViews(v) {
  const n = parseInt(String(v).replace(/[^0-9]/g, '') || '0')
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K'
  return String(n)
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

// ─── Video Modal ──────────────────────────────────────────────────────────────

const EMPTY_FORM = {
  title: '', category: '', youtubeUrl: '',
  description: '', status: 'draft', featured: false, guest: '', podcaster: '',
}

function VideoModal({ video, categories, onSave, onClose, saving }) {
  const isEdit = !!video?._id
  const [form, setForm] = useState(() => {
    if (!video) return EMPTY_FORM
    return {
      title: video.title || '',
      category: video.category?._id || video.category || '',
      youtubeUrl: video.youtubeUrl || '',
      description: video.description || '',
      status: video.status || 'draft',
      featured: video.featured || false,
      guest: video.guest?._id || video.guest || '',
      podcaster: video.podcaster?._id || video.podcaster || '',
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
    if (!form.category.trim()) e.category = 'Category is required'
    if (!form.youtubeUrl.trim()) e.youtubeUrl = 'YouTube URL is required'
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
            <div className="w-8 h-8 rounded-lg bg-blue-400/10 border border-blue-400/20 flex items-center justify-center">
              <MdVideoLibrary className="text-blue-400 text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white">
              {isEdit ? 'Edit Video' : 'Add Video'}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="sm:col-span-2">
              <Field label="Video Title *" error={errors.title}>
                <input
                  value={form.title}
                  onChange={e => set('title', e.target.value)}
                  placeholder="e.g. India's Top 10 Entrepreneurs"
                  className={inputCls(errors.title)}
                />
              </Field>
            </div>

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

            <div className="sm:col-span-2">
              <Field label="YouTube URL *" error={errors.youtubeUrl}>
                <input
                  value={form.youtubeUrl}
                  onChange={e => set('youtubeUrl', e.target.value)}
                  placeholder="https://youtube.com/watch?v=..."
                  className={inputCls(errors.youtubeUrl)}
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Description" error={errors.description}>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  placeholder="Brief description of the video..."
                  className={`${inputCls(false)} resize-none`}
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <GuestPodcasterFields
                guestId={form.guest}
                podcasterId={form.podcaster}
                onGuestChange={val => set('guest', val)}
                onPodcasterChange={val => set('podcaster', val)}
              />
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
              {isEdit ? 'Save Changes' : 'Add Video'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10

export default function AdminVideos() {
  const dispatch = useDispatch()
  const { adminAll: videos, adminLoading, adminError } = useSelector(s => s.videos)
  const { all: categories } = useSelector(s => s.categories)
  const [orderedVideos, setOrderedVideos] = useState([])
  const [saveStatus, setSaveStatus] = useState(null)

  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    dispatch(adminFetchAllVideos({ status: '' }))
    dispatch(fetchCategories())
  }, [dispatch])




  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // const filtered = useMemo(() => {
  //   return videos.filter(v => {
  //     const matchSearch = v.title?.toLowerCase().includes(search.toLowerCase())
  //     const matchStatus = filterStatus === 'all' || v.status === filterStatus
  //     const catId = typeof v.category === 'object' ? v.category?._id : v.category
  //     const matchCategory = filterCategory === 'all' || catId === filterCategory
  //     return matchSearch && matchStatus && matchCategory
  //   })
  // }, [videos, search, filterStatus, filterCategory])

  const filtered = useMemo(() => {
    return videos.filter(v => {
      const guestName = v.guest?.name?.toLowerCase() || ''
      const matchSearch =
        v.title?.toLowerCase().includes(search.toLowerCase()) ||
        guestName.includes(search.toLowerCase())
      const matchStatus = filterStatus === 'all' || v.status === filterStatus
      const catId = typeof v.category === 'object' ? v.category?._id : v.category
      const matchCategory = filterCategory === 'all' || catId === filterCategory
      return matchSearch && matchStatus && matchCategory
    })
  }, [videos, search, filterStatus, filterCategory])

  useEffect(() => {
    setOrderedVideos(filtered)
  }, [filtered])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage = () => setPage(1)

  // const handleSave = async (form) => {
  //   setSaving(true)
  //   try {
  //     if (modal?._id) {
  //       await dispatch(adminUpdateVideo({ id: modal._id, data: form })).unwrap()
  //       showToast('Video updated successfully.')
  //     } else {
  //       await dispatch(adminCreateVideo(form)).unwrap()
  //       showToast('Video added successfully.')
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
      if (modal?._id) {
        await dispatch(adminUpdateVideo({ id: modal._id, data: form })).unwrap()
        showToast('Video updated successfully.')
      } else {
        const result = await dispatch(adminCreateVideo(form)).unwrap()
        setOrderedVideos(prev => [result, ...prev])
        showToast('Video added successfully.')
      }
      setModal(null)
    } catch (err) {
      showToast(err || 'Something went wrong.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    try {
      await dispatch(adminDeleteVideo(deleteTarget._id)).unwrap()
      showToast('Video deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const paginatedOrdered = orderedVideos.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  )

  if (adminLoading && videos.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading videos…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Videos</h1>
          <p className="text-muted text-sm mt-0.5">{videos.length} total videos</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(adminFetchAllVideos({ status: '' }))}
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
            Add Video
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
            placeholder="Search videos…"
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




      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <SortableTable
          items={paginatedOrdered}
          onReorder={async (newOrder) => {
            const start = (page - 1) * ITEMS_PER_PAGE
            const updated = [...orderedVideos]
            updated.splice(start, ITEMS_PER_PAGE, ...newOrder)
            setOrderedVideos(updated)

            setSaveStatus('saving')
            try {
              const orderedIds = updated.map(v => v._id)
              await dispatch(saveVideoOrder(orderedIds)).unwrap()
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
            { label: 'Category', className: 'hidden md:table-cell' },
            { label: 'Views', className: 'hidden lg:table-cell' },
            { label: 'Status' },
            { label: 'Featured', className: 'hidden sm:table-cell' },
            { label: 'Actions', className: 'text-right pr-5' },
          ]}
          emptyState={
            <div className="text-center py-16 text-muted">
              <MdVideoLibrary className="text-4xl mx-auto mb-2 opacity-30" />
              <p className="text-sm">{adminLoading ? 'Loading…' : 'No videos found.'}</p>
            </div>
          }
          renderRow={(video) => (
            <>
              <td className="px-4 py-4">
                <td className="px-4 py-4">
                  <p className="font-medium text-white truncate max-w-[220px]">{video.title}</p>
                  <p className="text-xs text-muted mt-0.5">
                    {video.guest?.name ? `with ${video.guest.name}` : 'No guest'}
                    {video.podcaster?.name ? ` · ${video.podcaster.name}` : ''}
                  </p>
                </td>
                <p className="text-xs text-muted mt-0.5 font-mono">{video.youtubeId || '-'}</p>
              </td>
              <td className="px-4 py-4 hidden md:table-cell">
                <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">
                  {video.category?.name || '-'}
                </span>
              </td>
              <td className="px-4 py-4 hidden lg:table-cell text-muted text-xs">
                {video.views ? formatViews(video.views) : '-'}
              </td>
              <td className="px-4 py-4">
                <StatusBadge status={video.status} />
              </td>
              <td className="px-4 py-4 hidden sm:table-cell">
                {video.featured
                  ? <MdStar className="text-primary text-xl" />
                  : <MdStarBorder className="text-muted text-xl" />
                }
              </td>
              <td className="px-4 py-4 pr-5">
                <div className="flex items-center justify-end gap-1">
                  {video.youtubeUrl && (
                    <a href={video.youtubeUrl} target="_blank" rel="noreferrer"
                      className="p-1.5 rounded-md text-muted hover:text-white hover:bg-white/10 transition-all">
                      <MdOpenInNew className="text-base" />
                    </a>
                  )}
                  <button onClick={() => setModal(video)} className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all">
                    <MdEdit className="text-base" />
                  </button>
                  <button onClick={() => setDeleteTarget(video)} className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all">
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
              Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, orderedVideos.length)} of {orderedVideos.length}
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
          <VideoModal
            video={modal === 'add' ? null : modal}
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
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}