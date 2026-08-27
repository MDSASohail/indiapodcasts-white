// // client/src/pages/admin/pages/AdminGuests.jsx

// import { useState, useMemo } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
//   MdClose, MdPeople, MdStar, MdStarBorder,
//   MdLanguage, MdCheckCircle,
//   MdCancel
// } from 'react-icons/md'

// import {FaLinkedin, FaTwitter} from 'react-icons/fa'

// // ─── Dummy Data ───────────────────────────────────────────────────────────────

// const DUMMY_CATEGORIES = ['Business', 'Technology', 'Health', 'Education', 'Finance', 'Society']

// const INITIAL_GUESTS = [
//   { id: 1,  name: 'Rahul Mehta',    designation: 'CEO',             organization: 'StartupIndia',     category: 'Business',   bio: 'Serial entrepreneur and startup mentor with 15+ years of experience building companies across India.', photo: '', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com', instagram: '', website: 'https://rahulmehta.com', featured: true,  isActive: true  },
//   { id: 2,  name: 'Priya Singh',    designation: 'CTO',             organization: 'TechCorp India',   category: 'Technology', bio: 'Award-winning technologist and women in tech advocate. Building the next generation of AI products.', photo: '', linkedin: 'https://linkedin.com', twitter: '',                     instagram: '', website: '',                       featured: true,  isActive: true  },
//   { id: 3,  name: 'Dr. Asha Rao',  designation: 'Psychiatrist',    organization: 'MindWell Clinic',  category: 'Health',     bio: 'Leading mental health professional focused on workplace wellness and corporate therapy programs.', photo: '', linkedin: '',                     twitter: 'https://twitter.com', instagram: '', website: 'https://mindwell.in',   featured: false, isActive: true  },
//   { id: 4,  name: 'Arun Sharma',   designation: 'Founder',         organization: 'LearnRight',       category: 'Education',  bio: 'EdTech pioneer who has built learning platforms reaching 2 million students across tier-2 cities.', photo: '', linkedin: 'https://linkedin.com', twitter: '',                     instagram: '', website: '',                       featured: false, isActive: true  },
//   { id: 5,  name: 'Neha Gupta',    designation: 'MD',              organization: 'GreenCapital',     category: 'Finance',    bio: 'Sustainable finance expert managing a $500M green investment portfolio across South Asia.', photo: '', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com', instagram: '', website: '',                       featured: true,  isActive: true  },
//   { id: 6,  name: 'Vikram Joshi',  designation: 'Creator & Host',  organization: 'Independent',      category: 'Business',   bio: 'Top Indian YouTuber with 5M+ subscribers. Pioneer of the creator economy movement in India.', photo: '', linkedin: '',                     twitter: 'https://twitter.com', instagram: 'https://instagram.com', website: '', featured: false, isActive: false },
//   { id: 7,  name: 'Sunita Verma',  designation: 'IAS Officer',     organization: 'Govt. of India',   category: 'Society',    bio: 'Senior bureaucrat driving digital inclusion initiatives in rural India. TEDx speaker.', photo: '', linkedin: 'https://linkedin.com', twitter: '',                     instagram: '', website: '',                       featured: true,  isActive: true  },
//   { id: 8,  name: 'Karan Malhotra',designation: 'AI Research Lead',organization: 'DeepMind India',  category: 'Technology', bio: 'AI researcher working on large language models and their applications for Indian languages.', photo: '', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com', instagram: '', website: '',                       featured: false, isActive: true  },
// ]

// const EMPTY_FORM = {
//   name: '', designation: '', organization: '', category: '',
//   bio: '', photo: '', linkedin: '', twitter: '',
//   instagram: '', website: '', featured: false, isActive: true,
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function Avatar({ name, photo, size = 'md' }) {
//   const sz = size === 'lg' ? 'w-12 h-12 text-base' : 'w-8 h-8 text-xs'
//   if (photo) {
//     return (
//       <img
//         src={photo}
//         alt={name}
//         className={`${sz} rounded-full object-cover border border-border flex-shrink-0`}
//         onError={e => { e.target.style.display = 'none' }}
//       />
//     )
//   }
//   const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
//   return (
//     <div className={`${sz} rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0`}>
//       <span className="text-primary font-bold font-heading">{initials}</span>
//     </div>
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


//   const Field = ({ label, error, children }) => (
//     <div>
//       <label className="block text-xs font-medium text-white/80 mb-1.5">{label}</label>
//       {children}
//       {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
//     </div>
//   )

//   // At top of file, outside all components:
// function inputCls(hasError) {
//   return `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all ${
//     hasError
//       ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20'
//       : 'border-border focus:border-primary/60 focus:ring-primary/20'
//   }`
// }

// // ─── Guest Modal ──────────────────────────────────────────────────────────────

// function GuestModal({ guest, onSave, onClose }) {
//   const isEdit = !!guest?.id
//   const [form, setForm]     = useState(guest || EMPTY_FORM)
//   const [errors, setErrors] = useState({})

//   const set = (field, value) => {
//     setForm(prev => ({ ...prev, [field]: value }))
//     if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
//   }

//   const validate = () => {
//     const e = {}
//     if (!form.name.trim())         e.name         = 'Name is required'
//     if (!form.designation.trim())  e.designation  = 'Designation is required'
//     if (!form.organization.trim()) e.organization = 'Organization is required'
//     if (!form.category.trim())     e.category     = 'Category is required'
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
//             <div className="w-8 h-8 rounded-lg bg-purple-400/10 border border-purple-400/20 flex items-center justify-center">
//               <MdPeople className="text-purple-400 text-base" />
//             </div>
//             <h2 className="font-heading font-semibold text-white">
//               {isEdit ? 'Edit Guest' : 'Add Guest'}
//             </h2>
//           </div>
//           <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
//             <MdClose className="text-xl" />
//           </button>
//         </div>

//         {/* Body */}
//         <form onSubmit={handleSubmit} className="p-6 space-y-4">

//           {/* Avatar preview */}
//           <div className="flex items-center gap-4 p-4 bg-darker border border-border rounded-xl">
//             <Avatar name={form.name || 'G'} photo={form.photo} size="lg" />
//             <div className="flex-1 min-w-0">
//               <p className="text-white font-medium text-sm truncate">{form.name || 'Guest Name'}</p>
//               <p className="text-muted text-xs truncate">{form.designation || 'Designation'} · {form.organization || 'Organization'}</p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

//             <Field label="Full Name *" error={errors.name}>
//               <input
//                 value={form.name}
//                 onChange={e => set('name', e.target.value)}
//                 placeholder="e.g. Rahul Mehta"
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             <Field label="Designation *" error={errors.designation}>
//               <input
//                 value={form.designation}
//                 onChange={e => set('designation', e.target.value)}
//                 placeholder="e.g. CEO, Founder, Director"
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             <Field label="Organization *" error={errors.organization}>
//               <input
//                 value={form.organization}
//                 onChange={e => set('organization', e.target.value)}
//                 placeholder="e.g. StartupIndia"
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
//               <Field label="Photo URL" error={errors.photo}>
//                 <input
//                   value={form.photo}
//                   onChange={e => set('photo', e.target.value)}
//                   placeholder="https://example.com/photo.jpg"
//                   className={inputCls(errors.title)}
//                 />
//               </Field>
//             </div>

//             <div className="sm:col-span-2">
//               <Field label="Bio" error={errors.bio}>
//                 <textarea
//                   rows={3}
//                   value={form.bio}
//                   onChange={e => set('bio', e.target.value)}
//                   placeholder="Short biography of the guest..."
//                   className={inputCls(errors.title) + ' resize-none'}
//                 />
//               </Field>
//             </div>

//             {/* Social links section */}
//             <div className="sm:col-span-2">
//               <p className="text-xs font-medium text-white/80 mb-3 flex items-center gap-2">
//                 <span className="w-4 h-px bg-border" />
//                 Social Links
//                 <span className="flex-1 h-px bg-border" />
//               </p>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 <div className="relative">
//                   <FaLinkedin className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 text-lg pointer-events-none" />
//                   <input
//                     value={form.linkedin}
//                     onChange={e => set('linkedin', e.target.value)}
//                     placeholder="LinkedIn URL"
//                     className={`${inputCls(errors.title)} pl-9`}
//                   />
//                 </div>
//                 <div className="relative">
//                   <FaTwitter className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-400 text-lg pointer-events-none" />
//                   <input
//                     value={form.twitter}
//                     onChange={e => set('twitter', e.target.value)}
//                     placeholder="Twitter URL"
//                     className={`${inputCls(errors.title)} pl-9`}
//                   />
//                 </div>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400 text-lg pointer-events-none font-bold text-xs">IG</span>
//                   <input
//                     value={form.instagram}
//                     onChange={e => set('instagram', e.target.value)}
//                     placeholder="Instagram URL"
//                     className={`${inputCls(errors.title)} pl-9`}
//                   />
//                 </div>
//                 <div className="relative">
//                   <MdLanguage className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400 text-lg pointer-events-none" />
//                   <input
//                     value={form.website}
//                     onChange={e => set('website', e.target.value)}
//                     placeholder="Website URL"
//                     className={`${inputCls(errors.title)} pl-9`}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Toggles */}
//             <div className="sm:col-span-2 flex flex-col sm:flex-row gap-4">
//               {[
//                 { field: 'featured', label: 'Mark as Featured' },
//                 { field: 'isActive', label: 'Active Guest' },
//               ].map(({ field, label }) => (
//                 <label key={field} className="flex items-center gap-3 cursor-pointer group">
//                   <div
//                     onClick={() => set(field, !form[field])}
//                     className={`w-10 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5
//                       ${form[field] ? 'bg-primary' : 'bg-border'}`}
//                   >
//                     <motion.div
//                       animate={{ x: form[field] ? 20 : 0 }}
//                       transition={{ type: 'spring', stiffness: 500, damping: 30 }}
//                       className="w-4 h-4 rounded-full bg-white shadow-sm"
//                     />
//                   </div>
//                   <span className="text-sm text-white/80 group-hover:text-white transition-colors">
//                     {label}
//                   </span>
//                 </label>
//               ))}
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
//               {isEdit ? 'Save Changes' : 'Add Guest'}
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </div>
//   )
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────

// const ITEMS_PER_PAGE = 7

// export default function AdminGuests() {
//   const [guests, setGuests]             = useState(INITIAL_GUESTS)
//   const [search, setSearch]             = useState('')
//   const [filterCategory, setFilterCategory] = useState('all')
//   const [filterActive, setFilterActive] = useState('all')
//   const [page, setPage]                 = useState(1)
//   const [modal, setModal]               = useState(null)
//   const [deleteTarget, setDeleteTarget] = useState(null)
//   const [toast, setToast]               = useState(null)

//   const showToast = (message, type = 'success') => {
//     setToast({ message, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   const filtered = useMemo(() => {
//     return guests.filter(g => {
//       const matchSearch   = g.name.toLowerCase().includes(search.toLowerCase()) ||
//                             g.organization.toLowerCase().includes(search.toLowerCase())
//       const matchCategory = filterCategory === 'all' || g.category === filterCategory
//       const matchActive   = filterActive   === 'all' ||
//                             (filterActive  === 'active'   &&  g.isActive) ||
//                             (filterActive  === 'inactive' && !g.isActive)
//       return matchSearch && matchCategory && matchActive
//     })
//   }, [guests, search, filterCategory, filterActive])

//   const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
//   const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
//   const resetPage  = () => setPage(1)

//   const handleSave = (form) => {
//     if (form.id) {
//       setGuests(prev => prev.map(g => g.id === form.id ? { ...g, ...form } : g))
//       showToast('Guest updated successfully.')
//     } else {
//       setGuests(prev => [{ ...form, id: Date.now() }, ...prev])
//       showToast('Guest added successfully.')
//     }
//     setModal(null)
//   }

//   const handleDelete = () => {
//     setGuests(prev => prev.filter(g => g.id !== deleteTarget.id))
//     showToast('Guest deleted.', 'error')
//     setDeleteTarget(null)
//   }

//   const handleToggleFeatured = (id) =>
//     setGuests(prev => prev.map(g => g.id === id ? { ...g, featured: !g.featured } : g))

//   const handleToggleActive = (id) =>
//     setGuests(prev => prev.map(g => g.id === id ? { ...g, isActive: !g.isActive } : g))

//   return (
//     <div className="space-y-6 max-w-[1400px]">

//       {/* ── Header ──────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="font-heading font-bold text-white text-xl">Guests</h1>
//           <p className="text-muted text-sm mt-0.5">
//             {guests.length} total · {guests.filter(g => g.isActive).length} active
//           </p>
//         </div>
//         <button
//           onClick={() => setModal('add')}
//           className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
//         >
//           <MdAdd className="text-lg" />
//           Add Guest
//         </button>
//       </div>

//       {/* ── Filters ─────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row gap-3">
//         <div className="relative flex-1">
//           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
//           <input
//             value={search}
//             onChange={e => { setSearch(e.target.value); resetPage() }}
//             placeholder="Search by name or organization…"
//             className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
//           />
//         </div>
//         <div className="relative">
//           <MdFilterList className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
//           <select
//             value={filterActive}
//             onChange={e => { setFilterActive(e.target.value); resetPage() }}
//             className="bg-card border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer"
//           >
//             <option value="all">All Guests</option>
//             <option value="active">Active</option>
//             <option value="inactive">Inactive</option>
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
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Guest</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Category</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Social</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden sm:table-cell">Featured</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
//                 <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-border">
//               <AnimatePresence mode="popLayout">
//                 {paginated.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} className="text-center py-16 text-muted">
//                       <MdPeople className="text-4xl mx-auto mb-2 opacity-30" />
//                       <p className="text-sm">No guests found.</p>
//                     </td>
//                   </tr>
//                 ) : (
//                   paginated.map(guest => (
//                     <motion.tr
//                       key={guest.id}
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className="hover:bg-white/[0.02] transition-colors"
//                     >
//                       {/* Guest info */}
//                       <td className="px-5 py-3.5">
//                         <div className="flex items-center gap-3">
//                           <Avatar name={guest.name} photo={guest.photo} />
//                           <div className="min-w-0">
//                             <p className="font-medium text-white text-sm truncate">{guest.name}</p>
//                             <p className="text-xs text-muted truncate">{guest.designation} · {guest.organization}</p>
//                           </div>
//                         </div>
//                       </td>

//                       {/* Category */}
//                       <td className="px-4 py-3.5 hidden md:table-cell">
//                         <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">
//                           {guest.category || '-'}
//                         </span>
//                       </td>

//                       {/* Social icons */}
//                       <td className="px-4 py-3.5 hidden lg:table-cell">
//                         <div className="flex items-center gap-1.5">
//                           {guest.linkedin && (
//                             <a href={guest.linkedin} target="_blank" rel="noreferrer"
//                               className="text-blue-400 hover:text-blue-300 transition-colors">
//                               {/* <FaLinkedIn className="text-base" /> */}
//                             </a>
//                           )}
//                           {guest.twitter && (
//                             <a href={guest.twitter} target="_blank" rel="noreferrer"
//                               className="text-sky-400 hover:text-sky-300 transition-colors">
//                               {/* <FaTwitter className="text-base" /> */}
//                             </a>
//                           )}
//                           {guest.website && (
//                             <a href={guest.website} target="_blank" rel="noreferrer"
//                               className="text-green-400 hover:text-green-300 transition-colors">
//                               <MdLanguage className="text-base" />
//                             </a>
//                           )}
//                           {!guest.linkedin && !guest.twitter && !guest.website && (
//                             <span className="text-muted text-xs">-</span>
//                           )}
//                         </div>
//                       </td>

//                       {/* Featured */}
//                       <td className="px-4 py-3.5 hidden sm:table-cell">
//                         <button onClick={() => handleToggleFeatured(guest.id)}>
//                           {guest.featured
//                             ? <MdStar className="text-primary text-xl" />
//                             : <MdStarBorder className="text-muted text-xl hover:text-primary transition-colors" />
//                           }
//                         </button>
//                       </td>

//                       {/* Active status */}
//                       <td className="px-4 py-3.5">
//                         <button
//                           onClick={() => handleToggleActive(guest.id)}
//                           className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
//                             ${guest.isActive
//                               ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
//                               : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'
//                             }`}
//                         >
//                           {guest.isActive
//                             ? <><MdCheckCircle className="text-xs" /> Active</>
//                             : <><MdCancel      className="text-xs" /> Inactive</>
//                           }
//                         </button>
//                       </td>

//                       {/* Actions */}
//                       <td className="px-5 py-3.5">
//                         <div className="flex items-center justify-end gap-1">
//                           <button
//                             onClick={() => setModal(guest)}
//                             className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
//                             title="Edit"
//                           >
//                             <MdEdit className="text-base" />
//                           </button>
//                           <button
//                             onClick={() => setDeleteTarget(guest)}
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
//                     ${p === page ? 'bg-primary text-dark' : 'text-muted hover:text-white hover:bg-white/10'}`}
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
//           <GuestModal
//             guest={modal === 'add' ? null : modal}
//             onSave={handleSave}
//             onClose={() => setModal(null)}
//           />
//         )}
//         {deleteTarget && (
//           <ConfirmDialog
//             message={`Delete "${deleteTarget.name}"? This action cannot be undone.`}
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

// client/src/pages/admin/pages/AdminGuests.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
  MdClose, MdPeople, MdStar, MdStarBorder,
   MdLanguage, 
  MdCheckCircle, MdCancel, MdRefresh
} from 'react-icons/md'

import {FaLinkedin, FaTwitter} from 'react-icons/fa'
import {
  adminFetchAllGuests,
  adminCreateGuest,
  adminUpdateGuest,
  adminDeleteGuest,
} from '@store/slices/guestsSlice'
import { fetchCategories } from '@store/slices/categoriesSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

function inputCls(hasError) {
  return `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all ${
    hasError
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

function Avatar({ name, photo }) {
  const src = typeof photo === 'object' ? photo?.url : photo
  const initials = name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'G'
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className="w-8 h-8 rounded-full object-cover border border-border flex-shrink-0"
        onError={e => { e.target.style.display = 'none' }}
      />
    )
  }
  return (
    <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
      <span className="text-primary font-bold text-xs font-heading">{initials}</span>
    </div>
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
          <button onClick={onCancel} className="px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-medium">Delete</button>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Guest Modal ──────────────────────────────────────────────────────────────

const EMPTY_FORM = {
  name: '', designation: '', organization: '', category: '',
  bio: '', photo: '', linkedin: '', twitter: '',
  instagram: '', website: '', featured: false, isActive: true,
}

function GuestModal({ guest, categories, onSave, onClose, saving }) {
  const isEdit = !!guest?._id
  const [form, setForm]     = useState(() => {
    if (!guest) return EMPTY_FORM
    return {
      name:         guest.name         || '',
      designation:  guest.designation  || '',
      organization: guest.organization || '',
      category:     guest.category?._id || guest.category || '',
      bio:          guest.bio          || '',
      // photo is {url, publicId} - extract url for display/input
      photo:        typeof guest.photo === 'object' ? guest.photo?.url || '' : guest.photo || '',
      linkedin:     guest.linkedin     || '',
      twitter:      guest.twitter      || '',
      instagram:    guest.instagram    || '',
      website:      guest.website      || '',
      featured:     guest.featured     || false,
      isActive:     guest.isActive     ?? true,
    }
  })
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())         e.name         = 'Name is required'
    if (!form.designation.trim())  e.designation  = 'Designation is required'
    if (!form.organization.trim()) e.organization = 'Organization is required'
    if (!form.category.trim())     e.category     = 'Category is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    // photo sent as string URL - backend wraps it in {url, publicId}
    onSave(form)
  }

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
              <MdPeople className="text-purple-400 text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white">
              {isEdit ? 'Edit Guest' : 'Add Guest'}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          {/* Preview */}
          <div className="flex items-center gap-4 p-4 bg-darker border border-border rounded-xl">
            <Avatar name={form.name || 'G'} photo={form.photo} />
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm truncate">{form.name || 'Guest Name'}</p>
              <p className="text-muted text-xs truncate">{form.designation || 'Designation'} · {form.organization || 'Organization'}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Field label="Full Name *" error={errors.name}>
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Rahul Mehta" className={inputCls(errors.name)} />
            </Field>

            <Field label="Designation *" error={errors.designation}>
              <input value={form.designation} onChange={e => set('designation', e.target.value)} placeholder="e.g. CEO, Founder" className={inputCls(errors.designation)} />
            </Field>

            <Field label="Organization *" error={errors.organization}>
              <input value={form.organization} onChange={e => set('organization', e.target.value)} placeholder="e.g. StartupIndia" className={inputCls(errors.organization)} />
            </Field>

            <Field label="Category *" error={errors.category}>
              <select value={form.category} onChange={e => set('category', e.target.value)} className={inputCls(errors.category)}>
                <option value="">Select category</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </Field>

            <div className="sm:col-span-2">
              <Field label="Photo URL" error={errors.photo}>
                <input value={form.photo} onChange={e => set('photo', e.target.value)} placeholder="https://example.com/photo.jpg" className={inputCls(false)} />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Bio" error={errors.bio}>
                <textarea rows={3} value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Short biography..." className={`${inputCls(false)} resize-none`} />
              </Field>
            </div>

            {/* Social links */}
            <div className="sm:col-span-2">
              <p className="text-xs font-medium text-white/80 mb-3 flex items-center gap-2">
                <span className="w-4 h-px bg-border" /> Social Links <span className="flex-1 h-px bg-border" />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <FaLinkedin className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 text-lg pointer-events-none" />
                  <input value={form.linkedin} onChange={e => set('linkedin', e.target.value)} placeholder="LinkedIn URL" className={`${inputCls(false)} pl-9`} />
                </div>
                <div className="relative">
                  <FaTwitter className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-400 text-lg pointer-events-none" />
                  <input value={form.twitter} onChange={e => set('twitter', e.target.value)} placeholder="Twitter URL" className={`${inputCls(false)} pl-9`} />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400 text-xs font-bold pointer-events-none">IG</span>
                  <input value={form.instagram} onChange={e => set('instagram', e.target.value)} placeholder="Instagram URL" className={`${inputCls(false)} pl-9`} />
                </div>
                <div className="relative">
                  <MdLanguage className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400 text-lg pointer-events-none" />
                  <input value={form.website} onChange={e => set('website', e.target.value)} placeholder="Website URL" className={`${inputCls(false)} pl-9`} />
                </div>
              </div>
            </div>

            {/* Toggles */}
            <div className="sm:col-span-2 flex flex-col sm:flex-row gap-4">
              {[
                { field: 'featured', label: 'Mark as Featured' },
                { field: 'isActive', label: 'Active Guest'     },
              ].map(({ field, label }) => (
                <label key={field} className="flex items-center gap-3 cursor-pointer group">
                  <div
                    onClick={() => set(field, !form[field])}
                    className={`w-10 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5 cursor-pointer
                      ${form[field] ? 'bg-primary' : 'bg-border'}`}
                  >
                    <motion.div
                      animate={{ x: form[field] ? 20 : 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="w-4 h-4 rounded-full bg-white shadow-sm"
                    />
                  </div>
                  <span className="text-sm text-white/80 group-hover:text-white transition-colors">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-2 border-t border-border">
            <button type="button" onClick={onClose} className="px-5 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all">Cancel</button>
            <button type="submit" disabled={saving} className="px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-60 transition-all flex items-center gap-2">
              {saving && <span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />}
              {isEdit ? 'Save Changes' : 'Add Guest'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10

export default function AdminGuests() {
  const dispatch = useDispatch()
  const { adminAll: guests, adminLoading, adminError } = useSelector(s => s.guests)
  const { all: categories } = useSelector(s => s.categories)

  const [search, setSearch]               = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterActive, setFilterActive]   = useState('all')
  const [page, setPage]                   = useState(1)
  const [modal, setModal]                 = useState(null)
  const [deleteTarget, setDeleteTarget]   = useState(null)
  const [toast, setToast]                 = useState(null)
  const [saving, setSaving]               = useState(false)

  useEffect(() => {
    dispatch(adminFetchAllGuests())
    dispatch(fetchCategories())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = useMemo(() => {
    return guests.filter(g => {
      const matchSearch   = g.name?.toLowerCase().includes(search.toLowerCase()) ||
                            g.organization?.toLowerCase().includes(search.toLowerCase())
      const catId         = typeof g.category === 'object' ? g.category?._id : g.category
      const matchCategory = filterCategory === 'all' || catId === filterCategory
      const matchActive   = filterActive   === 'all' ||
                            (filterActive  === 'active'   &&  g.isActive) ||
                            (filterActive  === 'inactive' && !g.isActive)
      return matchSearch && matchCategory && matchActive
    })
  }, [guests, search, filterCategory, filterActive])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage  = () => setPage(1)

  const handleSave = async (form) => {
    setSaving(true)
    try {
      if (modal?._id) {
        await dispatch(adminUpdateGuest({ id: modal._id, data: form })).unwrap()
        showToast('Guest updated successfully.')
      } else {
        await dispatch(adminCreateGuest(form)).unwrap()
        showToast('Guest added successfully.')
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
      await dispatch(adminDeleteGuest(deleteTarget._id)).unwrap()
      showToast('Guest deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleToggleFeatured  = async (g) => {
    try {
      await dispatch(adminUpdateGuest({ id: g._id, data: { featured: !g.featured } })).unwrap()
    } catch { showToast('Failed to update.', 'error') }
  }

  const handleToggleActive = async (g) => {
    try {
      await dispatch(adminUpdateGuest({ id: g._id, data: { isActive: !g.isActive } })).unwrap()
    } catch { showToast('Failed to update.', 'error') }
  }

  if (adminLoading && guests.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading guests…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Guests</h1>
          <p className="text-muted text-sm mt-0.5">
            {guests.length} total · {guests.filter(g => g.isActive).length} active
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => dispatch(adminFetchAllGuests())} className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all" title="Refresh">
            <MdRefresh className="text-lg" />
          </button>
          <button onClick={() => setModal('add')} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all">
            <MdAdd className="text-lg" /> Add Guest
          </button>
        </div>
      </div>

      {adminError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">{adminError}</div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input value={search} onChange={e => { setSearch(e.target.value); resetPage() }} placeholder="Search by name or organization…" className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all" />
        </div>
        <div className="relative">
          <MdFilterList className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
          <select value={filterActive} onChange={e => { setFilterActive(e.target.value); resetPage() }} className="bg-card border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
            <option value="all">All Guests</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <select value={filterCategory} onChange={e => { setFilterCategory(e.target.value); resetPage() }} className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-darker">
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Guest</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Category</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Social</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden sm:table-cell">Featured</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
                <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16 text-muted">
                      <MdPeople className="text-4xl mx-auto mb-2 opacity-30" />
                      <p className="text-sm">{adminLoading ? 'Loading…' : 'No guests found.'}</p>
                    </td>
                  </tr>
                ) : (
                  paginated.map(guest => (
                    <motion.tr key={guest._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar name={guest.name} photo={guest.photo} />
                          <div className="min-w-0">
                            <p className="font-medium text-white text-sm truncate">{guest.name}</p>
                            <p className="text-xs text-muted truncate">{guest.designation} · {guest.organization}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">{guest.category?.name || '-'}</span>
                      </td>
                      <td className="px-4 py-3.5 hidden lg:table-cell">
                        <div className="flex items-center gap-1.5">
                          {guest.linkedin && <a href={guest.linkedin} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors"><FaLinkedin className="text-base" /></a>}
                          {guest.twitter  && <a href={guest.twitter}  target="_blank" rel="noreferrer" className="text-sky-400 hover:text-sky-300 transition-colors"><FaTwitter  className="text-base" /></a>}
                          {guest.website  && <a href={guest.website}  target="_blank" rel="noreferrer" className="text-green-400 hover:text-green-300 transition-colors"><MdLanguage className="text-base" /></a>}
                          {!guest.linkedin && !guest.twitter && !guest.website && <span className="text-muted text-xs">-</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden sm:table-cell">
                        <button onClick={() => handleToggleFeatured(guest)}>
                          {guest.featured ? <MdStar className="text-primary text-xl" /> : <MdStarBorder className="text-muted text-xl hover:text-primary transition-colors" />}
                        </button>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => handleToggleActive(guest)}
                          className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
                            ${guest.isActive
                              ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
                              : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'}`}
                        >
                          {guest.isActive ? <><MdCheckCircle className="text-xs" /> Active</> : <><MdCancel className="text-xs" /> Inactive</>}
                        </button>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => setModal(guest)} className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"><MdEdit className="text-base" /></button>
                          <button onClick={() => setDeleteTarget(guest)} className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all"><MdDelete className="text-base" /></button>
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
        {modal && (
          <GuestModal
            guest={modal === 'add' ? null : modal}
            categories={categories}
            onSave={handleSave}
            onClose={() => setModal(null)}
            saving={saving}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Delete "${deleteTarget.name}"? This cannot be undone.`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}