// // client/src/pages/admin/pages/AdminTeam.jsx

// import { useState, useMemo } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   MdAdd, MdEdit, MdDelete, MdSearch, MdClose,
//   MdGroup,  MdCheckCircle,
//   MdCancel, MdDragIndicator
// } from 'react-icons/md'

// import {FaLinkedin, FaTwitter} from 'react-icons/fa'

// // ─── Dummy Data ───────────────────────────────────────────────────────────────

// const INITIAL_TEAM = [
//   { id: 1, name: 'Anku Goyal',     role: 'Founder & Host',         photo: '', bio: 'Visionary behind IndiaPodcasts. Passionate about amplifying Indian voices on a global stage.', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com', instagram: '', order: 1, isActive: true  },
//   { id: 2, name: 'Sneha Kapoor',   role: 'Head of Content',        photo: '', bio: 'Curates and produces all podcast content. Former journalist with 8 years in digital media.', linkedin: 'https://linkedin.com', twitter: '',                     instagram: '', order: 2, isActive: true  },
//   { id: 3, name: 'Rohan Das',      role: 'Audio Engineer',         photo: '', bio: 'Ensures every episode sounds world-class. Sound designer with experience in film and music.', linkedin: '',                     twitter: '',                     instagram: '', order: 3, isActive: true  },
//   { id: 4, name: 'Meera Pillai',   role: 'Marketing Lead',         photo: '', bio: 'Drives growth and brand partnerships. Digital marketing specialist focused on creator economy.', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com', instagram: 'https://instagram.com', order: 4, isActive: true  },
//   { id: 5, name: 'Arjun Nair',     role: 'Video Editor',           photo: '', bio: 'Brings episodes to life visually. Motion graphics designer and video production expert.', linkedin: '',                     twitter: '',                     instagram: 'https://instagram.com', order: 5, isActive: true  },
//   { id: 6, name: 'Tanya Khanna',   role: 'Guest Relations',        photo: '', bio: 'Manages guest outreach and onboarding. Ensures every guest has an exceptional experience.', linkedin: 'https://linkedin.com', twitter: '',                     instagram: '', order: 6, isActive: true  },
//   { id: 7, name: 'Dev Bhatia',     role: 'Social Media Manager',   photo: '', bio: 'Grows our community across all platforms. Content creator with 200K+ followers.', linkedin: '',                     twitter: 'https://twitter.com', instagram: 'https://instagram.com', order: 7, isActive: false },
// ]

// const EMPTY_FORM = {
//   name: '', role: '', photo: '', bio: '',
//   linkedin: '', twitter: '', instagram: '',
//   order: 0, isActive: true,
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function Avatar({ name, photo, size = 'md' }) {
//   const sz = size === 'lg' ? 'w-14 h-14 text-lg' : 'w-9 h-9 text-xs'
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

// const Field = ({ label, error, children }) => (
//     <div>
//       <label className="block text-xs font-medium text-white/80 mb-1.5">{label}</label>
//       {children}
//       {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
//     </div>
//   )

  
// function inputCls(hasError) {
//   return `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all ${
//     hasError
//       ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20'
//       : 'border-border focus:border-primary/60 focus:ring-primary/20'
//   }`
// }

// // ─── Team Member Modal ────────────────────────────────────────────────────────

// function TeamModal({ member, onSave, onClose }) {
//   const isEdit = !!member?.id
//   const [form, setForm]     = useState(member || EMPTY_FORM)
//   const [errors, setErrors] = useState({})

//   const set = (field, value) => {
//     setForm(prev => ({ ...prev, [field]: value }))
//     if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
//   }

//   const validate = () => {
//     const e = {}
//     if (!form.name.trim()) e.name = 'Name is required'
//     if (!form.role.trim()) e.role = 'Role is required'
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
//             <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
//               <MdGroup className="text-primary text-base" />
//             </div>
//             <h2 className="font-heading font-semibold text-white">
//               {isEdit ? 'Edit Team Member' : 'Add Team Member'}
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
//             <Avatar name={form.name || 'T'} photo={form.photo} size="lg" />
//             <div className="flex-1 min-w-0">
//               <p className="text-white font-medium text-sm truncate">{form.name || 'Team Member'}</p>
//               <p className="text-muted text-xs">{form.role || 'Role'}</p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

//             <Field label="Full Name *" error={errors.name}>
//               <input
//                 value={form.name}
//                 onChange={e => set('name', e.target.value)}
//                 placeholder="e.g. Sneha Kapoor"
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             <Field label="Role / Title *" error={errors.role}>
//               <input
//                 value={form.role}
//                 onChange={e => set('role', e.target.value)}
//                 placeholder="e.g. Head of Content"
//                 className={inputCls(errors.title)}
//               />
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
//                   placeholder="Short bio of the team member..."
//                   className={inputCls(errors.title) + ' resize-none'}
//                 />
//               </Field>
//             </div>

//             <Field label="Display Order" error={errors.order}>
//               <input
//                 type="number"
//                 min={1}
//                 value={form.order}
//                 onChange={e => set('order', parseInt(e.target.value) || 1)}
//                 className={inputCls(errors.title)}
//               />
//             </Field>

//             {/* Social links */}
//             <div className="sm:col-span-2">
//               <p className="text-xs font-medium text-white/80 mb-3 flex items-center gap-2">
//                 <span className="w-4 h-px bg-border inline-block" />
//                 Social Links
//                 <span className="flex-1 h-px bg-border inline-block" />
//               </p>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                 <div className="relative">
//                   {/* <FaLinkedIn className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 text-lg pointer-events-none" /> */}
//                   <input
//                     value={form.linkedin}
//                     onChange={e => set('linkedin', e.target.value)}
//                     placeholder="LinkedIn URL"
//                     className={`${inputCls(errors.title)} pl-9`}
//                   />
//                 </div>
//                 <div className="relative">
//                   {/* <FaTwitter className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-400 text-lg pointer-events-none" /> */}
//                   <input
//                     value={form.twitter}
//                     onChange={e => set('twitter', e.target.value)}
//                     placeholder="Twitter URL"
//                     className={`${inputCls(errors.title)} pl-9`}
//                   />
//                 </div>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400 text-xs font-bold pointer-events-none">IG</span>
//                   <input
//                     value={form.instagram}
//                     onChange={e => set('instagram', e.target.value)}
//                     placeholder="Instagram URL"
//                     className={`${inputCls(errors.title)} pl-9`}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Active toggle */}
//             <div className="sm:col-span-2">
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
//                 <span className="text-sm text-white/80 group-hover:text-white transition-colors">
//                   Active Member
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
//               {isEdit ? 'Save Changes' : 'Add Member'}
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </div>
//   )
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────

// export default function AdminTeam() {
//   const [team, setTeam]                 = useState(INITIAL_TEAM)
//   const [search, setSearch]             = useState('')
//   const [filterActive, setFilterActive] = useState('all')
//   const [modal, setModal]               = useState(null)
//   const [deleteTarget, setDeleteTarget] = useState(null)
//   const [toast, setToast]               = useState(null)

//   const showToast = (message, type = 'success') => {
//     setToast({ message, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   const filtered = useMemo(() => {
//     return team
//       .filter(m => {
//         const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
//                             m.role.toLowerCase().includes(search.toLowerCase())
//         const matchActive = filterActive === 'all' ||
//                             (filterActive === 'active'   &&  m.isActive) ||
//                             (filterActive === 'inactive' && !m.isActive)
//         return matchSearch && matchActive
//       })
//       .sort((a, b) => a.order - b.order)
//   }, [team, search, filterActive])

//   const handleSave = (form) => {
//     if (form.id) {
//       setTeam(prev => prev.map(m => m.id === form.id ? { ...m, ...form } : m))
//       showToast('Team member updated successfully.')
//     } else {
//       const maxOrder = team.reduce((max, m) => Math.max(max, m.order), 0)
//       setTeam(prev => [{ ...form, id: Date.now(), order: maxOrder + 1 }, ...prev])
//       showToast('Team member added successfully.')
//     }
//     setModal(null)
//   }

//   const handleDelete = () => {
//     setTeam(prev => prev.filter(m => m.id !== deleteTarget.id))
//     showToast('Team member deleted.', 'error')
//     setDeleteTarget(null)
//   }

//   const handleToggleActive = (id) =>
//     setTeam(prev => prev.map(m => m.id === id ? { ...m, isActive: !m.isActive } : m))

//   const handleReorder = (id, dir) => {
//     setTeam(prev => {
//       const sorted = [...prev].sort((a, b) => a.order - b.order)
//       const idx    = sorted.findIndex(m => m.id === id)
//       const swap   = dir === 'up' ? idx - 1 : idx + 1
//       if (swap < 0 || swap >= sorted.length) return prev
//       const arr = [...sorted]
//       const tmp = arr[idx].order
//       arr[idx]  = { ...arr[idx],  order: arr[swap].order }
//       arr[swap] = { ...arr[swap], order: tmp }
//       return arr
//     })
//   }

//   return (
//     <div className="space-y-6 max-w-[1400px]">

//       {/* ── Header ──────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="font-heading font-bold text-white text-xl">Team</h1>
//           <p className="text-muted text-sm mt-0.5">
//             {team.length} total · {team.filter(m => m.isActive).length} active members
//           </p>
//         </div>
//         <button
//           onClick={() => setModal('add')}
//           className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
//         >
//           <MdAdd className="text-lg" />
//           Add Member
//         </button>
//       </div>

//       {/* ── Filters ─────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row gap-3">
//         <div className="relative flex-1">
//           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
//           <input
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//             placeholder="Search by name or role…"
//             className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
//           />
//         </div>
//         <select
//           value={filterActive}
//           onChange={e => setFilterActive(e.target.value)}
//           className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer"
//         >
//           <option value="all">All Members</option>
//           <option value="active">Active</option>
//           <option value="inactive">Inactive</option>
//         </select>
//       </div>

//       {/* ── Cards grid ──────────────────────────────────────────────────── */}
//       {filtered.length === 0 ? (
//         <div className="text-center py-20 text-muted">
//           <MdGroup className="text-5xl mx-auto mb-3 opacity-20" />
//           <p className="text-sm">No team members found.</p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//           <AnimatePresence mode="popLayout">
//             {filtered.map((member, idx) => (
//               <motion.div
//                 key={member.id}
//                 initial={{ opacity: 0, y: 16 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.95 }}
//                 transition={{ duration: 0.2, delay: idx * 0.04 }}
//                 className="bg-card border border-border rounded-xl p-5 hover:border-white/20 transition-all group"
//               >
//                 {/* Top row - order controls + active badge */}
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center gap-1">
//                     <button
//                       onClick={() => handleReorder(member.id, 'up')}
//                       disabled={idx === 0}
//                       className="text-muted hover:text-white disabled:opacity-20 transition-colors text-xs"
//                       title="Move up"
//                     >▲</button>
//                     <span className="text-muted text-xs font-mono w-5 text-center">{member.order}</span>
//                     <button
//                       onClick={() => handleReorder(member.id, 'down')}
//                       disabled={idx === filtered.length - 1}
//                       className="text-muted hover:text-white disabled:opacity-20 transition-colors text-xs"
//                       title="Move down"
//                     >▼</button>
//                   </div>

//                   <button
//                     onClick={() => handleToggleActive(member.id)}
//                     className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
//                       ${member.isActive
//                         ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
//                         : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'
//                       }`}
//                   >
//                     {member.isActive
//                       ? <><MdCheckCircle className="text-xs" /> Active</>
//                       : <><MdCancel      className="text-xs" /> Inactive</>
//                     }
//                   </button>
//                 </div>

//                 {/* Avatar + name */}
//                 <div className="flex flex-col items-center text-center mb-4">
//                   <Avatar name={member.name} photo={member.photo} size="lg" />
//                   <h3 className="font-heading font-semibold text-white text-sm mt-3 leading-tight">
//                     {member.name}
//                   </h3>
//                   <p className="text-muted text-xs mt-1">{member.role}</p>
//                 </div>

//                 {/* Bio */}
//                 {member.bio && (
//                   <p className="text-xs text-white/60 text-center leading-relaxed line-clamp-2 mb-4">
//                     {member.bio}
//                   </p>
//                 )}

//                 {/* Social */}
//                 <div className="flex items-center justify-center gap-2 mb-4">
//                   {member.linkedin && (
//                     <a href={member.linkedin} target="_blank" rel="noreferrer"
//                       className="text-blue-400 hover:text-blue-300 transition-colors">
//                       {/* <FaLinkedIn className="text-lg" /> */}
//                     </a>
//                   )}
//                   {member.twitter && (
//                     <a href={member.twitter} target="_blank" rel="noreferrer"
//                       className="text-sky-400 hover:text-sky-300 transition-colors">
//                       {/* <FaTwitter className="text-lg" /> */}
//                     </a>
//                   )}
//                   {!member.linkedin && !member.twitter && !member.instagram && (
//                     <span className="text-muted text-xs">No social links</span>
//                   )}
//                 </div>

//                 {/* Actions */}
//                 <div className="flex gap-2 pt-3 border-t border-border">
//                   <button
//                     onClick={() => setModal(member)}
//                     className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-muted hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all"
//                   >
//                     <MdEdit className="text-sm" /> Edit
//                   </button>
//                   <button
//                     onClick={() => setDeleteTarget(member)}
//                     className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-muted hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all"
//                   >
//                     <MdDelete className="text-sm" /> Delete
//                   </button>
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>
//       )}

//       {/* ── Modals ──────────────────────────────────────────────────────── */}
//       <AnimatePresence>
//         {modal && (
//           <TeamModal
//             member={modal === 'add' ? null : modal}
//             onSave={handleSave}
//             onClose={() => setModal(null)}
//           />
//         )}
//         {deleteTarget && (
//           <ConfirmDialog
//             message={`Remove "${deleteTarget.name}" from the team? This action cannot be undone.`}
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


// client/src/pages/admin/pages/AdminTeam.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdClose,
  MdGroup, 
  MdCheckCircle, MdCancel, MdRefresh
} from 'react-icons/md'

import {FaLinkedin, FaTwitter} from 'react-icons/fa'
import {
  adminFetchAllTeam,
  adminCreateTeamMember,
  adminUpdateTeamMember,
  adminDeleteTeamMember,
} from '@store/slices/teamSlice'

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

function Avatar({ name, photo, size = 'md' }) {
  const src      = typeof photo === 'object' ? photo?.url : photo
  const sz       = size === 'lg' ? 'w-14 h-14 text-lg' : 'w-9 h-9 text-xs'
  const initials = name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'T'
  if (src) {
    return <img src={src} alt={name} className={`${sz} rounded-full object-cover border border-border flex-shrink-0`} onError={e => { e.target.style.display = 'none' }} />
  }
  return (
    <div className={`${sz} rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0`}>
      <span className="text-primary font-bold font-heading">{initials}</span>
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

// ─── Team Modal ───────────────────────────────────────────────────────────────

const EMPTY_FORM = {
  name: '', role: '', photo: '', bio: '',
  linkedin: '', twitter: '', instagram: '',
  order: 1, isActive: true,
}

function TeamModal({ member, onSave, onClose, saving }) {
  const isEdit = !!member?._id
  const [form, setForm]     = useState(() => {
    if (!member) return EMPTY_FORM
    return {
      name:      member.name      || '',
      role:      member.role      || '',
      photo:     typeof member.photo === 'object' ? member.photo?.url || '' : member.photo || '',
      bio:       member.bio       || '',
      linkedin:  member.linkedin  || '',
      twitter:   member.twitter   || '',
      instagram: member.instagram || '',
      order:     member.order     || 1,
      isActive:  member.isActive  ?? true,
    }
  })
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.role.trim()) e.role = 'Role is required'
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
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.96, y: 16  }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MdGroup className="text-primary text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white">
              {isEdit ? 'Edit Team Member' : 'Add Team Member'}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          {/* Preview */}
          <div className="flex items-center gap-4 p-4 bg-darker border border-border rounded-xl">
            <Avatar name={form.name || 'T'} photo={form.photo} size="lg" />
            <div>
              <p className="text-white font-medium text-sm">{form.name || 'Team Member'}</p>
              <p className="text-muted text-xs">{form.role || 'Role'}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Field label="Full Name *" error={errors.name}>
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Sneha Kapoor" className={inputCls(errors.name)} />
            </Field>

            <Field label="Role / Title *" error={errors.role}>
              <input value={form.role} onChange={e => set('role', e.target.value)} placeholder="e.g. Head of Content" className={inputCls(errors.role)} />
            </Field>

            <div className="sm:col-span-2">
              <Field label="Photo URL" error={errors.photo}>
                <input value={form.photo} onChange={e => set('photo', e.target.value)} placeholder="https://example.com/photo.jpg" className={inputCls(false)} />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Bio" error={errors.bio}>
                <textarea rows={3} value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Short bio..." className={`${inputCls(false)} resize-none`} />
              </Field>
            </div>

            <Field label="Display Order" error={errors.order}>
              <input type="number" min={1} value={form.order} onChange={e => set('order', parseInt(e.target.value) || 1)} className={inputCls(false)} />
            </Field>

            {/* Social links */}
            <div className="sm:col-span-2">
              <p className="text-xs font-medium text-white/80 mb-3 flex items-center gap-2">
                <span className="w-4 h-px bg-border inline-block" /> Social Links <span className="flex-1 h-px bg-border inline-block" />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
              </div>
            </div>

            {/* Active toggle */}
            <div className="sm:col-span-2">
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
                <span className="text-sm text-white/80 group-hover:text-white transition-colors">Active Member</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-2 border-t border-border">
            <button type="button" onClick={onClose} className="px-5 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all">Cancel</button>
            <button type="submit" disabled={saving} className="px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-60 transition-all flex items-center gap-2">
              {saving && <span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />}
              {isEdit ? 'Save Changes' : 'Add Member'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminTeam() {
  const dispatch = useDispatch()
  const { adminAll: team, adminLoading, adminError } = useSelector(s => s.team)

  const [search, setSearch]             = useState('')
  const [filterActive, setFilterActive] = useState('all')
  const [modal, setModal]               = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast]               = useState(null)
  const [saving, setSaving]             = useState(false)

  useEffect(() => {
    dispatch(adminFetchAllTeam())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = useMemo(() => {
    return team
      .filter(m => {
        const matchSearch = m.name?.toLowerCase().includes(search.toLowerCase()) ||
                            m.role?.toLowerCase().includes(search.toLowerCase())
        const matchActive = filterActive === 'all' ||
                            (filterActive === 'active'   &&  m.isActive) ||
                            (filterActive === 'inactive' && !m.isActive)
        return matchSearch && matchActive
      })
      .sort((a, b) => a.order - b.order)
  }, [team, search, filterActive])

  const handleSave = async (form) => {
    setSaving(true)
    try {
      if (modal?._id) {
        await dispatch(adminUpdateTeamMember({ id: modal._id, data: form })).unwrap()
        showToast('Team member updated successfully.')
      } else {
        await dispatch(adminCreateTeamMember(form)).unwrap()
        showToast('Team member added successfully.')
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
      await dispatch(adminDeleteTeamMember(deleteTarget._id)).unwrap()
      showToast('Team member deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleToggleActive = async (m) => {
    try {
      await dispatch(adminUpdateTeamMember({ id: m._id, data: { isActive: !m.isActive } })).unwrap()
    } catch { showToast('Failed to update.', 'error') }
  }

  if (adminLoading && team.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading team…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Team</h1>
          <p className="text-muted text-sm mt-0.5">
            {team.length} total · {team.filter(m => m.isActive).length} active
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => dispatch(adminFetchAllTeam())} className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all" title="Refresh">
            <MdRefresh className="text-lg" />
          </button>
          <button onClick={() => setModal('add')} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all">
            <MdAdd className="text-lg" /> Add Member
          </button>
        </div>
      </div>

      {adminError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">{adminError}</div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or role…" className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all" />
        </div>
        <select value={filterActive} onChange={e => setFilterActive(e.target.value)} className="bg-card border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
          <option value="all">All Members</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Cards grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted">
          <MdGroup className="text-5xl mx-auto mb-3 opacity-20" />
          <p className="text-sm">No team members found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((member, idx) => (
              <motion.div
                key={member._id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: idx * 0.04 }}
                className="bg-card border border-border rounded-xl p-5 hover:border-white/20 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-muted font-mono">#{member.order}</span>
                  <button
                    onClick={() => handleToggleActive(member)}
                    className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
                      ${member.isActive
                        ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
                        : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'}`}
                  >
                    {member.isActive ? <><MdCheckCircle className="text-xs" /> Active</> : <><MdCancel className="text-xs" /> Inactive</>}
                  </button>
                </div>

                <div className="flex flex-col items-center text-center mb-4">
                  <Avatar name={member.name} photo={member.photo} size="lg" />
                  <h3 className="font-heading font-semibold text-white text-sm mt-3">{member.name}</h3>
                  <p className="text-muted text-xs mt-1">{member.role}</p>
                </div>

                {member.bio && (
                  <p className="text-xs text-white/60 text-center leading-relaxed line-clamp-2 mb-4">{member.bio}</p>
                )}

                <div className="flex items-center justify-center gap-2 mb-4">
                  {member.linkedin && <a href={member.linkedin} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors"><FaLinkedin className="text-lg" /></a>}
                  {member.twitter  && <a href={member.twitter}  target="_blank" rel="noreferrer" className="text-sky-400 hover:text-sky-300 transition-colors"><FaTwitter  className="text-lg" /></a>}
                  {!member.linkedin && !member.twitter && <span className="text-muted text-xs">No social links</span>}
                </div>

                <div className="flex gap-2 pt-3 border-t border-border">
                  <button onClick={() => setModal(member)} className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-muted hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all">
                    <MdEdit className="text-sm" /> Edit
                  </button>
                  <button onClick={() => setDeleteTarget(member)} className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-muted hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all">
                    <MdDelete className="text-sm" /> Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {modal && (
          <TeamModal
            member={modal === 'add' ? null : modal}
            onSave={handleSave}
            onClose={() => setModal(null)}
            saving={saving}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Remove "${deleteTarget.name}" from the team? This cannot be undone.`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}