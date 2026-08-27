// // client/src/pages/admin/pages/AdminCategories.jsx

// import { useState, useMemo } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   MdAdd, MdEdit, MdDelete, MdSearch, MdClose,
//   MdCategory, MdCheckCircle, MdCancel, MdDragIndicator
// } from 'react-icons/md'

// // ─── Dummy Data ───────────────────────────────────────────────────────────────

// const PRESET_COLORS = [
//   '#F5C518', '#3B82F6', '#10B981', '#EF4444',
//   '#8B5CF6', '#F97316', '#EC4899', '#06B6D4',
//   '#84CC16', '#6366F1',
// ]

// const PRESET_ICONS = [
//   '💼', '💻', '🏥', '📚', '💰', '🌍',
//   '🎙️', '🎯', '🚀', '🌱', '🎨', '⚡',
// ]

// const INITIAL_CATEGORIES = [
//   { id: 1, name: 'Business',   slug: 'business',   description: 'Entrepreneurship, startups, and corporate world',       color: '#F5C518', icon: '💼', isActive: true,  order: 1 },
//   { id: 2, name: 'Technology', slug: 'technology', description: 'AI, software, hardware, and digital innovation',         color: '#3B82F6', icon: '💻', isActive: true,  order: 2 },
//   { id: 3, name: 'Health',     slug: 'health',     description: 'Physical and mental wellness, medicine, and fitness',    color: '#10B981', icon: '🏥', isActive: true,  order: 3 },
//   { id: 4, name: 'Education',  slug: 'education',  description: 'Learning, EdTech, schools, and academic innovation',    color: '#8B5CF6', icon: '📚', isActive: true,  order: 4 },
//   { id: 5, name: 'Finance',    slug: 'finance',    description: 'Investing, banking, fintech, and personal finance',     color: '#F97316', icon: '💰', isActive: true,  order: 5 },
//   { id: 6, name: 'Society',    slug: 'society',    description: 'Culture, social issues, governance, and community',     color: '#06B6D4', icon: '🌍', isActive: true,  order: 6 },
//   { id: 7, name: 'Sports',     slug: 'sports',     description: 'Cricket, football, Olympics, and athletic performance', color: '#EF4444', icon: '🎯', isActive: false, order: 7 },
// ]

// const EMPTY_FORM = {
//   name: '', slug: '', description: '',
//   color: '#F5C518', icon: '🎙️',
//   isActive: true, order: 0,
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function slugify(str) {
//   return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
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
//           : 'bg-red-400/10   border-red-400/20   text-red-400'}`}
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
//           <button onClick={onCancel} className="px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all">Cancel</button>
//           <button onClick={onConfirm} className="px-4 py-2 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-medium">Delete</button>
//         </div>
//       </motion.div>
//     </div>
//   )
// }

// // ─── Category Modal ───────────────────────────────────────────────────────────

// function CategoryModal({ category, onSave, onClose }) {
//   const isEdit = !!category?.id
//   const [form, setForm]     = useState(category || EMPTY_FORM)
//   const [errors, setErrors] = useState({})

//   const set = (field, value) => {
//     setForm(prev => {
//       const next = { ...prev, [field]: value }
//       if (field === 'name' && !isEdit) next.slug = slugify(value)
//       return next
//     })
//     if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
//   }

//   const validate = () => {
//     const e = {}
//     if (!form.name.trim()) e.name = 'Name is required'
//     if (!form.slug.trim()) e.slug = 'Slug is required'
//     setErrors(e)
//     return Object.keys(e).length === 0
//   }

//   const handleSubmit = e => {
//     e.preventDefault()
//     if (!validate()) return
//     onSave(form)
//   }

//   const inputCls = (field) =>
//     `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all
//      ${errors[field]
//        ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20'
//        : 'border-border focus:border-primary/60 focus:ring-primary/20'}`

//   const Field = ({ label, error, children }) => (
//     <div>
//       <label className="block text-xs font-medium text-white/80 mb-1.5">{label}</label>
//       {children}
//       {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
//     </div>
//   )

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
//       <motion.div
//         initial={{ opacity: 0, scale: 0.96, y: 16 }}
//         animate={{ opacity: 1, scale: 1,    y: 0  }}
//         exit={{   opacity: 0, scale: 0.96, y: 16  }}
//         className="relative bg-card border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
//           <div className="flex items-center gap-3">
//             <div
//               className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
//               style={{ backgroundColor: form.color + '20', border: `1px solid ${form.color}40` }}
//             >
//               {form.icon}
//             </div>
//             <h2 className="font-heading font-semibold text-white">
//               {isEdit ? 'Edit Category' : 'Add Category'}
//             </h2>
//           </div>
//           <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
//             <MdClose className="text-xl" />
//           </button>
//         </div>

//         {/* Body */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-5">

//           {/* Live preview */}
//           <div
//             className="flex items-center gap-4 p-4 rounded-xl border"
//             style={{ backgroundColor: form.color + '10', borderColor: form.color + '30' }}
//           >
//             <div
//               className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
//               style={{ backgroundColor: form.color + '20', border: `1px solid ${form.color}40` }}
//             >
//               {form.icon}
//             </div>
//             <div>
//               <p className="font-heading font-semibold text-white text-sm">{form.name || 'Category Name'}</p>
//               <p className="text-xs mt-0.5" style={{ color: form.color }}>/{form.slug || 'category-slug'}</p>
//             </div>
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <Field label="Category Name *" error={errors.name}>
//               <input
//                 value={form.name}
//                 onChange={e => set('name', e.target.value)}
//                 placeholder="e.g. Business"
//                 className={inputCls('name')}
//               />
//             </Field>

//             <Field label="Slug *" error={errors.slug}>
//               <input
//                 value={form.slug}
//                 onChange={e => set('slug', slugify(e.target.value))}
//                 placeholder="business"
//                 className={inputCls('slug')}
//               />
//             </Field>
//           </div>

//           <Field label="Description" error={errors.description}>
//             <textarea
//               rows={2}
//               value={form.description}
//               onChange={e => set('description', e.target.value)}
//               placeholder="Brief description of this category..."
//               className={`${inputCls('description')} resize-none`}
//             />
//           </Field>

//           {/* Color picker */}
//           <div>
//             <label className="block text-xs font-medium text-white/80 mb-2">Color</label>
//             <div className="flex items-center gap-2 flex-wrap">
//               {PRESET_COLORS.map(c => (
//                 <button
//                   key={c}
//                   type="button"
//                   onClick={() => set('color', c)}
//                   className={`w-7 h-7 rounded-lg transition-all border-2 ${form.color === c ? 'border-white scale-110' : 'border-transparent hover:scale-105'}`}
//                   style={{ backgroundColor: c }}
//                   title={c}
//                 />
//               ))}
//               {/* Custom color */}
//               <div className="relative">
//                 <input
//                   type="color"
//                   value={form.color}
//                   onChange={e => set('color', e.target.value)}
//                   className="w-7 h-7 rounded-lg cursor-pointer border-2 border-border bg-transparent p-0.5"
//                   title="Custom color"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Icon picker */}
//           <div>
//             <label className="block text-xs font-medium text-white/80 mb-2">Icon</label>
//             <div className="flex items-center gap-2 flex-wrap">
//               {PRESET_ICONS.map(ic => (
//                 <button
//                   key={ic}
//                   type="button"
//                   onClick={() => set('icon', ic)}
//                   className={`w-9 h-9 rounded-lg text-lg transition-all border
//                     ${form.icon === ic
//                       ? 'bg-primary/20 border-primary/50 scale-110'
//                       : 'bg-darker border-border hover:border-white/30 hover:scale-105'
//                     }`}
//                 >
//                   {ic}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <Field label="Display Order" error={errors.order}>
//               <input
//                 type="number"
//                 min={1}
//                 value={form.order}
//                 onChange={e => set('order', parseInt(e.target.value) || 1)}
//                 className={inputCls('order')}
//               />
//             </Field>

//             <div className="flex items-end pb-0.5">
//               <label className="flex items-center gap-3 cursor-pointer group">
//                 <div
//                   onClick={() => set('isActive', !form.isActive)}
//                   className={`w-10 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5
//                     ${form.isActive ? 'bg-primary' : 'bg-border'}`}
//                 >
//                   <motion.div
//                     animate={{ x: form.isActive ? 20 : 0 }}
//                     transition={{ type: 'spring', stiffness: 500, damping: 30 }}
//                     className="w-4 h-4 rounded-full bg-white shadow-sm"
//                   />
//                 </div>
//                 <span className="text-sm text-white/80 group-hover:text-white transition-colors">Active</span>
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
//               {isEdit ? 'Save Changes' : 'Add Category'}
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </div>
//   )
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────

// export default function AdminCategories() {
//   const [categories, setCategories] = useState(INITIAL_CATEGORIES)
//   const [search, setSearch]         = useState('')
//   const [modal, setModal]           = useState(null)
//   const [deleteTarget, setDeleteTarget] = useState(null)
//   const [toast, setToast]           = useState(null)
//   const [viewMode, setViewMode]     = useState('grid') // 'grid' | 'table'

//   const showToast = (message, type = 'success') => {
//     setToast({ message, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   const filtered = useMemo(() => {
//     return categories
//       .filter(c =>
//         c.name.toLowerCase().includes(search.toLowerCase()) ||
//         c.slug.toLowerCase().includes(search.toLowerCase())
//       )
//       .sort((a, b) => a.order - b.order)
//   }, [categories, search])

//   const handleSave = (form) => {
//     if (form.id) {
//       setCategories(prev => prev.map(c => c.id === form.id ? { ...c, ...form } : c))
//       showToast('Category updated successfully.')
//     } else {
//       const maxOrder = categories.reduce((max, c) => Math.max(max, c.order), 0)
//       setCategories(prev => [...prev, { ...form, id: Date.now(), order: maxOrder + 1 }])
//       showToast('Category added successfully.')
//     }
//     setModal(null)
//   }

//   const handleDelete = () => {
//     setCategories(prev => prev.filter(c => c.id !== deleteTarget.id))
//     showToast('Category deleted.', 'error')
//     setDeleteTarget(null)
//   }

//   const handleToggleActive = (id) =>
//     setCategories(prev => prev.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c))

//   const handleReorder = (id, dir) => {
//     setCategories(prev => {
//       const sorted = [...prev].sort((a, b) => a.order - b.order)
//       const idx    = sorted.findIndex(c => c.id === id)
//       const swap   = dir === 'up' ? idx - 1 : idx + 1
//       if (swap < 0 || swap >= sorted.length) return prev
//       const arr  = [...sorted]
//       const tmp  = arr[idx].order
//       arr[idx]   = { ...arr[idx],  order: arr[swap].order }
//       arr[swap]  = { ...arr[swap], order: tmp }
//       return arr
//     })
//   }

//   return (
//     <div className="space-y-6 max-w-[1400px]">

//       {/* ── Header ──────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="font-heading font-bold text-white text-xl">Categories</h1>
//           <p className="text-muted text-sm mt-0.5">
//             {categories.length} total · {categories.filter(c => c.isActive).length} active
//           </p>
//         </div>
//         <button
//           onClick={() => setModal('add')}
//           className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
//         >
//           <MdAdd className="text-lg" />
//           Add Category
//         </button>
//       </div>

//       {/* ── Filters + view toggle ────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row gap-3">
//         <div className="relative flex-1">
//           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
//           <input
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             placeholder="Search categories…"
//             className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
//           />
//         </div>
//         {/* View toggle */}
//         <div className="flex items-center bg-card border border-border rounded-lg p-1 gap-1">
//           {['grid', 'table'].map(v => (
//             <button
//               key={v}
//               onClick={() => setViewMode(v)}
//               className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all
//                 ${viewMode === v
//                   ? 'bg-primary text-dark'
//                   : 'text-muted hover:text-white'
//                 }`}
//             >
//               {v}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* ── Grid View ───────────────────────────────────────────────────── */}
//       {viewMode === 'grid' && (
//         <>
//           {filtered.length === 0 ? (
//             <div className="text-center py-20 text-muted">
//               <MdCategory className="text-5xl mx-auto mb-3 opacity-20" />
//               <p className="text-sm">No categories found.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//               <AnimatePresence mode="popLayout">
//                 {filtered.map((cat, idx) => (
//                   <motion.div
//                     key={cat.id}
//                     initial={{ opacity: 0, y: 16 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, scale: 0.95 }}
//                     transition={{ duration: 0.2, delay: idx * 0.04 }}
//                     className="bg-card border border-border rounded-xl p-5 hover:border-white/20 transition-all group"
//                     style={{ borderTopColor: cat.color + '60' }}
//                   >
//                     {/* Top row */}
//                     <div className="flex items-center justify-between mb-4">
//                       <div className="flex items-center gap-1">
//                         <button
//                           onClick={() => handleReorder(cat.id, 'up')}
//                           disabled={idx === 0}
//                           className="text-muted hover:text-white disabled:opacity-20 transition-colors text-xs"
//                         >▲</button>
//                         <span className="text-muted text-xs font-mono w-4 text-center">{cat.order}</span>
//                         <button
//                           onClick={() => handleReorder(cat.id, 'down')}
//                           disabled={idx === filtered.length - 1}
//                           className="text-muted hover:text-white disabled:opacity-20 transition-colors text-xs"
//                         >▼</button>
//                       </div>
//                       <button
//                         onClick={() => handleToggleActive(cat.id)}
//                         className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
//                           ${cat.isActive
//                             ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
//                             : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'
//                           }`}
//                       >
//                         {cat.isActive
//                           ? <><MdCheckCircle className="text-xs" /> Active</>
//                           : <><MdCancel      className="text-xs" /> Off</>
//                         }
//                       </button>
//                     </div>

//                     {/* Icon + name */}
//                     <div className="flex items-center gap-3 mb-3">
//                       <div
//                         className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
//                         style={{ backgroundColor: cat.color + '20', border: `1px solid ${cat.color}40` }}
//                       >
//                         {cat.icon}
//                       </div>
//                       <div className="min-w-0">
//                         <h3 className="font-heading font-semibold text-white text-sm truncate">{cat.name}</h3>
//                         <p className="text-xs font-mono mt-0.5" style={{ color: cat.color }}>/{cat.slug}</p>
//                       </div>
//                     </div>

//                     {/* Description */}
//                     {cat.description && (
//                       <p className="text-xs text-white/50 leading-relaxed line-clamp-2 mb-4">
//                         {cat.description}
//                       </p>
//                     )}

//                     {/* Color swatch */}
//                     <div className="flex items-center gap-2 mb-4">
//                       <div className="w-4 h-4 rounded-md" style={{ backgroundColor: cat.color }} />
//                       <span className="text-xs font-mono text-muted">{cat.color}</span>
//                     </div>

//                     {/* Actions */}
//                     <div className="flex gap-2 pt-3 border-t border-border">
//                       <button
//                         onClick={() => setModal(cat)}
//                         className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-muted hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all"
//                       >
//                         <MdEdit className="text-sm" /> Edit
//                       </button>
//                       <button
//                         onClick={() => setDeleteTarget(cat)}
//                         className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-muted hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all"
//                       >
//                         <MdDelete className="text-sm" /> Delete
//                       </button>
//                     </div>
//                   </motion.div>
//                 ))}
//               </AnimatePresence>
//             </div>
//           )}
//         </>
//       )}

//       {/* ── Table View ──────────────────────────────────────────────────── */}
//       {viewMode === 'table' && (
//         <div className="bg-card border border-border rounded-xl overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="border-b border-border bg-darker">
//                   <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5 w-16">Order</th>
//                   <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Category</th>
//                   <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Slug</th>
//                   <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Description</th>
//                   <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
//                   <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-border">
//                 <AnimatePresence mode="popLayout">
//                   {filtered.length === 0 ? (
//                     <tr>
//                       <td colSpan={6} className="text-center py-16 text-muted">
//                         <MdCategory className="text-4xl mx-auto mb-2 opacity-30" />
//                         <p className="text-sm">No categories found.</p>
//                       </td>
//                     </tr>
//                   ) : (
//                     filtered.map((cat, idx) => (
//                       <motion.tr
//                         key={cat.id}
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="hover:bg-white/[0.02] transition-colors"
//                       >
//                         {/* Order */}
//                         <td className="px-5 py-3.5">
//                           <div className="flex flex-col items-center gap-0.5">
//                             <button
//                               onClick={() => handleReorder(cat.id, 'up')}
//                               disabled={idx === 0}
//                               className="text-muted hover:text-white disabled:opacity-20 text-xs transition-colors"
//                             >▲</button>
//                             <span className="text-xs text-muted font-mono">{cat.order}</span>
//                             <button
//                               onClick={() => handleReorder(cat.id, 'down')}
//                               disabled={idx === filtered.length - 1}
//                               className="text-muted hover:text-white disabled:opacity-20 text-xs transition-colors"
//                             >▼</button>
//                           </div>
//                         </td>

//                         {/* Category */}
//                         <td className="px-4 py-3.5">
//                           <div className="flex items-center gap-3">
//                             <div
//                               className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
//                               style={{ backgroundColor: cat.color + '20', border: `1px solid ${cat.color}40` }}
//                             >
//                               {cat.icon}
//                             </div>
//                             <div>
//                               <p className="font-medium text-white text-sm">{cat.name}</p>
//                               <div className="w-3 h-3 rounded-sm mt-1 inline-block" style={{ backgroundColor: cat.color }} />
//                               <span className="text-xs font-mono text-muted ml-1">{cat.color}</span>
//                             </div>
//                           </div>
//                         </td>

//                         {/* Slug */}
//                         <td className="px-4 py-3.5 hidden md:table-cell">
//                           <span className="text-xs font-mono text-muted bg-darker px-2 py-1 rounded-md">/{cat.slug}</span>
//                         </td>

//                         {/* Description */}
//                         <td className="px-4 py-3.5 hidden lg:table-cell">
//                           <p className="text-xs text-muted truncate max-w-[220px]">{cat.description || '-'}</p>
//                         </td>

//                         {/* Status */}
//                         <td className="px-4 py-3.5">
//                           <button
//                             onClick={() => handleToggleActive(cat.id)}
//                             className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
//                               ${cat.isActive
//                                 ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
//                                 : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'
//                               }`}
//                           >
//                             {cat.isActive
//                               ? <><MdCheckCircle className="text-xs" /> Active</>
//                               : <><MdCancel      className="text-xs" /> Inactive</>
//                             }
//                           </button>
//                         </td>

//                         {/* Actions */}
//                         <td className="px-5 py-3.5">
//                           <div className="flex items-center justify-end gap-1">
//                             <button
//                               onClick={() => setModal(cat)}
//                               className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
//                               title="Edit"
//                             >
//                               <MdEdit className="text-base" />
//                             </button>
//                             <button
//                               onClick={() => setDeleteTarget(cat)}
//                               className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all"
//                               title="Delete"
//                             >
//                               <MdDelete className="text-base" />
//                             </button>
//                           </div>
//                         </td>
//                       </motion.tr>
//                     ))
//                   )}
//                 </AnimatePresence>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* ── Modals ──────────────────────────────────────────────────────── */}
//       <AnimatePresence>
//         {modal && (
//           <CategoryModal
//             category={modal === 'add' ? null : modal}
//             onSave={handleSave}
//             onClose={() => setModal(null)}
//           />
//         )}
//         {deleteTarget && (
//           <ConfirmDialog
//             message={`Delete "${deleteTarget.name}"? This may affect content using this category.`}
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


// client/src/pages/admin/pages/AdminCategories.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdClose,
  MdCategory, MdCheckCircle, MdCancel, MdRefresh
} from 'react-icons/md'

import {
  FiHeart,
  FiTrendingUp,
  FiFlag,
  FiFilm
} from "react-icons/fi";

const iconMap = {
  FiHeart,
  FiTrendingUp,
  FiFlag,
  FiFilm
};

import {
  adminFetchAllCategories,
  adminCreateCategory,
  adminUpdateCategory,
  adminDeleteCategory,
} from '@store/slices/categoriesSlice'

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

const PRESET_COLORS = [
  '#F5C518', '#3B82F6', '#10B981', '#EF4444',
  '#8B5CF6', '#F97316', '#EC4899', '#06B6D4',
  '#84CC16', '#6366F1',
]

const PRESET_ICONS = [
  '💼', '💻', '🏥', '📚', '💰', '🌍',
  '🎙️', '🎯', '🚀', '🌱', '🎨', '⚡',
]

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

// ─── Category Modal ───────────────────────────────────────────────────────────

const EMPTY_FORM = {
  name: '', slug: '', description: '',
  color: '#F5C518', icon: '🎙️',
  isActive: true, order: 1,
}

function CategoryModal({ category, onSave, onClose, saving }) {
  const isEdit = !!category?._id
  const [form, setForm] = useState(() => {
    if (!category) return EMPTY_FORM
    return {
      name: category.name || '',
      slug: category.slug || '',
      description: category.description || '',
      color: category.color || '#F5C518',
      icon: category.icon || '🎙️',
      isActive: category.isActive ?? true,
      order: category.order || 1,
    }
  })
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm(prev => {
      const next = { ...prev, [field]: value }
      if (field === 'name' && !isEdit) next.slug = slugify(value)
      return next
    })
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.slug.trim()) e.slug = 'Slug is required'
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
        className="relative bg-card border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
              style={{ backgroundColor: form.color + '20', border: `1px solid ${form.color}40` }}
            >
              {form.icon}
            </div>
            <h2 className="font-heading font-semibold text-white">
              {isEdit ? 'Edit Category' : 'Add Category'}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Live preview */}
          <div
            className="flex items-center gap-4 p-4 rounded-xl border"
            style={{ backgroundColor: form.color + '10', borderColor: form.color + '30' }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ backgroundColor: form.color + '20', border: `1px solid ${form.color}40` }}
            >
              {form.icon}
            </div>
            <div>
              <p className="font-heading font-semibold text-white text-sm">{form.name || 'Category Name'}</p>
              <p className="text-xs mt-0.5" style={{ color: form.color }}>/{form.slug || 'category-slug'}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Category Name *" error={errors.name}>
              <input
                value={form.name}
                onChange={e => set('name', e.target.value)}
                placeholder="e.g. Business"
                className={inputCls(errors.name)}
              />
            </Field>
            <Field label="Slug *" error={errors.slug}>
              <input
                value={form.slug}
                onChange={e => set('slug', slugify(e.target.value))}
                placeholder="business"
                className={inputCls(errors.slug)}
              />
            </Field>
          </div>

          <Field label="Description" error={errors.description}>
            <textarea
              rows={2}
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Brief description..."
              className={`${inputCls(false)} resize-none`}
            />
          </Field>

          {/* Color picker */}
          <div>
            <label className="block text-xs font-medium text-white/80 mb-2">Color</label>
            <div className="flex items-center gap-2 flex-wrap">
              {PRESET_COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => set('color', c)}
                  className={`w-7 h-7 rounded-lg transition-all border-2 ${form.color === c ? 'border-white scale-110' : 'border-transparent hover:scale-105'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <input
                type="color"
                value={form.color}
                onChange={e => set('color', e.target.value)}
                className="w-7 h-7 rounded-lg cursor-pointer border-2 border-border bg-transparent p-0.5"
              />
            </div>
          </div>

          {/* Icon picker */}
          <div>
            <label className="block text-xs font-medium text-white/80 mb-2">Icon</label>
            <div className="flex items-center gap-2 flex-wrap">
              {PRESET_ICONS.map(ic => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => set('icon', ic)}
                  className={`w-9 h-9 rounded-lg text-lg transition-all border
                    ${form.icon === ic
                      ? 'bg-primary/20 border-primary/50 scale-110'
                      : 'bg-darker border-border hover:border-white/30 hover:scale-105'}`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Display Order" error={errors.order}>
              <input
                type="number"
                min={1}
                value={form.order}
                onChange={e => set('order', parseInt(e.target.value) || 1)}
                className={inputCls(false)}
              />
            </Field>
            <div className="flex items-end pb-0.5">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div
                  onClick={() => set('isActive', !form.isActive)}
                  className={`w-10 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5 cursor-pointer
                    ${form.isActive ? 'bg-primary' : 'bg-border'}`}
                >
                  <motion.div
                    animate={{ x: form.isActive ? 20 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="w-4 h-4 rounded-full bg-white shadow-sm"
                  />
                </div>
                <span className="text-sm text-white/80 group-hover:text-white transition-colors">Active</span>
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
              {isEdit ? 'Save Changes' : 'Add Category'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminCategories() {
  const dispatch = useDispatch()
  const { adminAll: categories, adminLoading, adminError } = useSelector(s => s.categories)

  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast] = useState(null)
  const [saving, setSaving] = useState(false)
  const [viewMode, setViewMode] = useState('grid')

  useEffect(() => {
    dispatch(adminFetchAllCategories())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = useMemo(() => {
    return categories.filter(c =>
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.slug?.toLowerCase().includes(search.toLowerCase())
    )
  }, [categories, search])



  const handleSave = async (form) => {
    setSaving(true)
    try {
      if (modal?._id) {
        await dispatch(adminUpdateCategory({ id: modal._id, data: form })).unwrap()
        showToast('Category updated successfully.')
      } else {
        await dispatch(adminCreateCategory(form)).unwrap()
        showToast('Category added successfully.')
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
      await dispatch(adminDeleteCategory(deleteTarget._id)).unwrap()
      showToast('Category deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleToggleActive = async (cat) => {
    try {
      await dispatch(adminUpdateCategory({
        id: cat._id,
        data: { isActive: !cat.isActive }
      })).unwrap()
    } catch {
      showToast('Failed to update status.', 'error')
    }
  }

  if (adminLoading && categories.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading categories…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Categories</h1>
          <p className="text-muted text-sm mt-0.5">
            {categories.length} total · {categories.filter(c => c.isActive).length} active
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(adminFetchAllCategories())}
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
            Add Category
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
            onChange={e => setSearch(e.target.value)}
            placeholder="Search categories…"
            className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="flex items-center bg-card border border-border rounded-lg p-1 gap-1">
          {['grid', 'table'].map(v => (
            <button
              key={v}
              onClick={() => setViewMode(v)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all
                ${viewMode === v ? 'bg-primary text-dark' : 'text-muted hover:text-white'}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        filtered.length === 0 ? (
          <div className="text-center py-20 text-muted">
            <MdCategory className="text-5xl mx-auto mb-3 opacity-20" />
            <p className="text-sm">No categories found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((cat, idx) => {
                const Icon = iconMap[cat.icon];
                return (<motion.div
                  key={cat._id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                  className="bg-card border border-border rounded-xl p-5 hover:border-white/20 transition-all"
                  style={{ borderTopColor: cat.color + '60' }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-muted text-xs font-mono">#{cat.order}</span>
                    <button
                      onClick={() => handleToggleActive(cat)}
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
                        ${cat.isActive
                          ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
                          : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'}`}
                    >
                      {cat.isActive
                        ? <><MdCheckCircle className="text-xs" /> Active</>
                        : <><MdCancel className="text-xs" /> Off</>
                      }
                    </button>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ backgroundColor: cat.color + '20', border: `1px solid ${cat.color}40` }}
                    >
                      {Icon && <Icon />}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading font-semibold text-white text-sm truncate">{cat.name}</h3>
                      <p className="text-xs font-mono mt-0.5" style={{ color: cat.color }}>/{cat.slug}</p>
                    </div>
                  </div>

                  {cat.description && (
                    <p className="text-xs text-white/50 leading-relaxed line-clamp-2 mb-4">
                      {cat.description}
                    </p>
                  )}

                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-4 h-4 rounded-md" style={{ backgroundColor: cat.color }} />
                    <span className="text-xs font-mono text-muted">{cat.color}</span>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-border">
                    <button
                      onClick={() => setModal(cat)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-muted hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all"
                    >
                      <MdEdit className="text-sm" /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(cat)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-muted hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all"
                    >
                      <MdDelete className="text-sm" /> Delete
                    </button>
                  </div>
                </motion.div>)
              })}
            </AnimatePresence>
          </div>
        )
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-darker">
                  <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Category</th>
                  <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Slug</th>
                  <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Description</th>
                  <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
                  <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <AnimatePresence mode="popLayout">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-16 text-muted">
                        <MdCategory className="text-4xl mx-auto mb-2 opacity-30" />
                        <p className="text-sm">No categories found.</p>
                      </td>
                    </tr>
                  ) : (
                    filtered.map(cat => {
                      const Icon = iconMap[cat.icon];

                      return (
                        <motion.tr
                          key={cat._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                                style={{ backgroundColor: cat.color + '20', border: `1px solid ${cat.color}40` }}
                              >
                                {Icon && <Icon />}
                              </div>
                              <div>
                                <p className="font-medium text-white text-sm">{cat.name}</p>
                                <div className="flex items-center gap-1 mt-0.5">
                                  <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: cat.color }} />
                                  <span className="text-xs font-mono text-muted">{cat.color}</span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 hidden md:table-cell">
                            <span className="text-xs font-mono text-muted bg-darker px-2 py-1 rounded-md">/{cat.slug}</span>
                          </td>
                          <td className="px-4 py-3.5 hidden lg:table-cell">
                            <p className="text-xs text-muted truncate max-w-[220px]">{cat.description || '-'}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            <button
                              onClick={() => handleToggleActive(cat)}
                              className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
                              ${cat.isActive
                                  ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
                                  : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'}`}
                            >
                              {cat.isActive
                                ? <><MdCheckCircle className="text-xs" /> Active</>
                                : <><MdCancel className="text-xs" /> Inactive</>
                              }
                            </button>
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => setModal(cat)}
                                className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
                              >
                                <MdEdit className="text-base" />
                              </button>
                              <button
                                onClick={() => setDeleteTarget(cat)}
                                className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all"
                              >
                                <MdDelete className="text-base" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      )
                    })
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AnimatePresence>
        {modal && (
          <CategoryModal
            category={modal === 'add' ? null : modal}
            onSave={handleSave}
            onClose={() => setModal(null)}
            saving={saving}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Delete "${deleteTarget.name}"? This may affect content using this category.`}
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