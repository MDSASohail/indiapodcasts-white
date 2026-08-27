// // client/src/pages/admin/pages/AdminBlogs.jsx

// import { useState, useMemo, useRef } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
//   MdClose, MdCheckCircle, MdDrafts, MdSchedule,
//   MdStar, MdStarBorder, MdArticle, MdPreview,
//   MdDragIndicator, MdFormatBold, MdFormatQuote,
//   MdImage, MdVideoLibrary, MdFormatListBulleted,
//   MdFormatListNumbered, MdHorizontalRule, MdTitle,
//   MdArrowUpward, MdArrowDownward, MdVisibility
// } from 'react-icons/md'

// // ─── Dummy Data ───────────────────────────────────────────────────────────────

// const DUMMY_CATEGORIES = ['Business', 'Technology', 'Health', 'Education', 'Finance', 'Society']

// const INITIAL_BLOGS = [
//   { id: 1, title: "How India's Startup Scene is Changing the World", slug: 'india-startup-scene', category: 'Business',   author: 'Anku Goyal', status: 'published', featured: true,  readTime: 8,  tags: ['startup','india'], publishedAt: '2025-07-01', content: [{ type: 'paragraph', text: 'India has become one of the fastest growing startup ecosystems in the world.' }] },
//   { id: 2, title: 'The Rise of AI Tools for Indian Creators',        slug: 'ai-tools-creators',  category: 'Technology', author: 'Anku Goyal', status: 'published', featured: false, readTime: 5,  tags: ['ai','creators'],   publishedAt: '2025-06-20', content: [{ type: 'paragraph', text: 'AI is democratizing content creation across India.' }] },
//   { id: 3, title: 'Mental Health at Work: A Silent Crisis',          slug: 'mental-health-work',  category: 'Health',     author: 'Anku Goyal', status: 'draft',     featured: false, readTime: 6,  tags: ['health','work'],   publishedAt: '',           content: [] },
//   { id: 4, title: 'Green Finance: Investing in India\'s Future',     slug: 'green-finance',       category: 'Finance',    author: 'Anku Goyal', status: 'scheduled', featured: false, readTime: 7,  tags: ['finance','green'], publishedAt: '2025-07-20', content: [{ type: 'paragraph', text: 'Sustainable finance is on the rise in India.' }] },
//   { id: 5, title: 'EdTech After the Boom: What Remains',            slug: 'edtech-after-boom',   category: 'Education',  author: 'Anku Goyal', status: 'published', featured: true,  readTime: 9,  tags: ['edtech'],          publishedAt: '2025-06-05', content: [] },
// ]

// const EMPTY_BLOG = {
//   title: '', slug: '', category: '', author: 'Anku Goyal',
//   status: 'draft', featured: false, readTime: 5,
//   tags: [], excerpt: '', content: [],
// }

// // ─── Block types config ───────────────────────────────────────────────────────

// const BLOCK_TYPES = [
//   { type: 'paragraph', icon: MdFormatBold,         label: 'Paragraph'       },
//   { type: 'heading',   icon: MdTitle,               label: 'Heading'         },
//   { type: 'quote',     icon: MdFormatQuote,         label: 'Quote'           },
//   { type: 'image',     icon: MdImage,               label: 'Image'           },
//   { type: 'video',     icon: MdVideoLibrary,        label: 'Video'           },
//   { type: 'list',      icon: MdFormatListBulleted,  label: 'Bullet List'     },
//   { type: 'ordered',   icon: MdFormatListNumbered,  label: 'Numbered List'   },
//   { type: 'divider',   icon: MdHorizontalRule,      label: 'Divider'         },
// ]

// function makeBlock(type) {
//   const id = `block_${Date.now()}_${Math.random().toString(36).slice(2)}`
//   switch (type) {
//     case 'paragraph': return { id, type: 'paragraph', text: '' }
//     case 'heading':   return { id, type: 'heading',   level: 2, text: '' }
//     case 'quote':     return { id, type: 'quote',     text: '', author: '' }
//     case 'image':     return { id, type: 'image',     url: '', caption: '' }
//     case 'video':     return { id, type: 'video',     videoUrl: '', caption: '' }
//     case 'list':      return { id, type: 'list',      style: 'bullet', items: [''] }
//     case 'ordered':   return { id, type: 'list',      style: 'ordered', items: [''] }
//     case 'divider':   return { id, type: 'divider' }
//     default:          return { id, type: 'paragraph', text: '' }
//   }
// }

// // ─── Shared small components ──────────────────────────────────────────────────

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

// // ─── Block Editor ─────────────────────────────────────────────────────────────

// function BlockEditor({ blocks, onChange }) {
//   const [showAddMenu, setShowAddMenu] = useState(false)

//   const updateBlock = (id, patch) =>
//     onChange(blocks.map(b => b.id === id ? { ...b, ...patch } : b))

//   const deleteBlock = (id) =>
//     onChange(blocks.filter(b => b.id !== id))

//   const addBlock = (type) => {
//     onChange([...blocks, makeBlock(type)])
//     setShowAddMenu(false)
//   }

//   const moveBlock = (id, dir) => {
//     const idx = blocks.findIndex(b => b.id === id)
//     const next = dir === 'up' ? idx - 1 : idx + 1
//     if (next < 0 || next >= blocks.length) return
//     const arr = [...blocks]
//     ;[arr[idx], arr[next]] = [arr[next], arr[idx]]
//     onChange(arr)
//   }

//   const inputCls = 'w-full bg-dark border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all resize-none'

//   const renderBlock = (block, idx) => {
//     const controls = (
//       <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
//         <button onClick={() => moveBlock(block.id, 'up')}   disabled={idx === 0}              className="p-1 text-muted hover:text-white disabled:opacity-20 transition-colors"><MdArrowUpward   className="text-sm" /></button>
//         <button onClick={() => moveBlock(block.id, 'down')} disabled={idx === blocks.length - 1} className="p-1 text-muted hover:text-white disabled:opacity-20 transition-colors"><MdArrowDownward className="text-sm" /></button>
//         <button onClick={() => deleteBlock(block.id)} className="p-1 text-muted hover:text-red-400 transition-colors"><MdDelete className="text-sm" /></button>
//         <MdDragIndicator className="text-muted text-base cursor-grab" />
//       </div>
//     )

//     switch (block.type) {

//       case 'paragraph':
//         return (
//           <div key={block.id} className="group flex items-start gap-2">
//             <div className="flex-1">
//               <div className="flex items-center gap-2 mb-1">
//                 <span className="text-[10px] text-muted uppercase tracking-wider">Paragraph</span>
//               </div>
//               <textarea
//                 rows={3}
//                 value={block.text}
//                 onChange={e => updateBlock(block.id, { text: e.target.value })}
//                 placeholder="Write your paragraph here..."
//                 className={inputCls}
//               />
//             </div>
//             {controls}
//           </div>
//         )

//       case 'heading':
//         return (
//           <div key={block.id} className="group flex items-start gap-2">
//             <div className="flex-1">
//               <div className="flex items-center gap-2 mb-1">
//                 <span className="text-[10px] text-muted uppercase tracking-wider">Heading</span>
//                 <select
//                   value={block.level}
//                   onChange={e => updateBlock(block.id, { level: parseInt(e.target.value) })}
//                   className="text-[10px] bg-darker border border-border rounded px-1.5 py-0.5 text-muted focus:outline-none"
//                 >
//                   <option value={1}>H1</option>
//                   <option value={2}>H2</option>
//                   <option value={3}>H3</option>
//                 </select>
//               </div>
//               <input
//                 value={block.text}
//                 onChange={e => updateBlock(block.id, { text: e.target.value })}
//                 placeholder={`Heading ${block.level} text...`}
//                 className={`${inputCls} font-heading font-semibold text-${block.level === 1 ? 'xl' : block.level === 2 ? 'lg' : 'base'}`}
//               />
//             </div>
//             {controls}
//           </div>
//         )

//       case 'quote':
//         return (
//           <div key={block.id} className="group flex items-start gap-2">
//             <div className="flex-1">
//               <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">Quote</span>
//               <div className="border-l-2 border-primary/50 pl-4 space-y-2">
//                 <textarea
//                   rows={2}
//                   value={block.text}
//                   onChange={e => updateBlock(block.id, { text: e.target.value })}
//                   placeholder="Quote text..."
//                   className={inputCls}
//                 />
//                 <input
//                   value={block.author}
//                   onChange={e => updateBlock(block.id, { author: e.target.value })}
//                   placeholder="Author name (optional)"
//                   className={inputCls}
//                 />
//               </div>
//             </div>
//             {controls}
//           </div>
//         )

//       case 'image':
//         return (
//           <div key={block.id} className="group flex items-start gap-2">
//             <div className="flex-1">
//               <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">Image</span>
//               <div className="space-y-2">
//                 <input
//                   value={block.url}
//                   onChange={e => updateBlock(block.id, { url: e.target.value })}
//                   placeholder="Image URL..."
//                   className={inputCls}
//                 />
//                 {block.url && (
//                   <img src={block.url} alt="preview" className="w-full max-h-48 object-cover rounded-lg border border-border" onError={e => e.target.style.display='none'} />
//                 )}
//                 <input
//                   value={block.caption}
//                   onChange={e => updateBlock(block.id, { caption: e.target.value })}
//                   placeholder="Caption (optional)"
//                   className={inputCls}
//                 />
//               </div>
//             </div>
//             {controls}
//           </div>
//         )

//       case 'video':
//         return (
//           <div key={block.id} className="group flex items-start gap-2">
//             <div className="flex-1">
//               <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">Video</span>
//               <div className="space-y-2">
//                 <input
//                   value={block.videoUrl}
//                   onChange={e => updateBlock(block.id, { videoUrl: e.target.value })}
//                   placeholder="YouTube or video URL..."
//                   className={inputCls}
//                 />
//                 <input
//                   value={block.caption}
//                   onChange={e => updateBlock(block.id, { caption: e.target.value })}
//                   placeholder="Caption (optional)"
//                   className={inputCls}
//                 />
//               </div>
//             </div>
//             {controls}
//           </div>
//         )

//       case 'list':
//         return (
//           <div key={block.id} className="group flex items-start gap-2">
//             <div className="flex-1">
//               <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">
//                 {block.style === 'ordered' ? 'Numbered List' : 'Bullet List'}
//               </span>
//               <div className="space-y-1.5">
//                 {block.items.map((item, i) => (
//                   <div key={i} className="flex items-center gap-2">
//                     <span className="text-muted text-xs w-4 flex-shrink-0">
//                       {block.style === 'ordered' ? `${i + 1}.` : '•'}
//                     </span>
//                     <input
//                       value={item}
//                       onChange={e => {
//                         const items = [...block.items]
//                         items[i] = e.target.value
//                         updateBlock(block.id, { items })
//                       }}
//                       placeholder={`Item ${i + 1}...`}
//                       className={inputCls}
//                     />
//                     <button
//                       onClick={() => {
//                         const items = block.items.filter((_, idx2) => idx2 !== i)
//                         updateBlock(block.id, { items: items.length ? items : [''] })
//                       }}
//                       className="text-muted hover:text-red-400 transition-colors flex-shrink-0"
//                     >
//                       <MdClose className="text-sm" />
//                     </button>
//                   </div>
//                 ))}
//                 <button
//                   onClick={() => updateBlock(block.id, { items: [...block.items, ''] })}
//                   className="text-xs text-primary hover:text-primary/80 transition-colors mt-1 flex items-center gap-1"
//                 >
//                   <MdAdd className="text-sm" /> Add item
//                 </button>
//               </div>
//             </div>
//             {controls}
//           </div>
//         )

//       case 'divider':
//         return (
//           <div key={block.id} className="group flex items-center gap-2">
//             <div className="flex-1 h-px bg-border" />
//             <span className="text-[10px] text-muted uppercase tracking-wider flex-shrink-0">Divider</span>
//             <div className="flex-1 h-px bg-border" />
//             {controls}
//           </div>
//         )

//       default:
//         return null
//     }
//   }

//   return (
//     <div className="space-y-4">
//       {/* Blocks */}
//       {blocks.length === 0 && (
//         <div className="text-center py-10 border border-dashed border-border rounded-xl text-muted text-sm">
//           No content blocks yet. Click "+ Add Block" to start writing.
//         </div>
//       )}

//       <AnimatePresence mode="popLayout">
//         {blocks.map((block, idx) => (
//           <motion.div
//             key={block.id}
//             initial={{ opacity: 0, y: 8 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -8 }}
//             className="bg-darker border border-border rounded-xl p-4"
//           >
//             {renderBlock(block, idx)}
//           </motion.div>
//         ))}
//       </AnimatePresence>

//       {/* Add block button */}
//       <div className="relative">
//         <button
//           onClick={() => setShowAddMenu(prev => !prev)}
//           className="w-full flex items-center justify-center gap-2 border border-dashed border-border hover:border-primary/50 rounded-xl py-3 text-sm text-muted hover:text-primary transition-all"
//         >
//           <MdAdd className="text-lg" />
//           Add Block
//         </button>

//         <AnimatePresence>
//           {showAddMenu && (
//             <>
//               <div className="fixed inset-0 z-10" onClick={() => setShowAddMenu(false)} />
//               <motion.div
//                 initial={{ opacity: 0, y: 8 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: 8 }}
//                 className="absolute bottom-full mb-2 left-0 right-0 bg-card border border-border rounded-xl p-3 z-20 shadow-2xl"
//               >
//                 <div className="grid grid-cols-4 gap-2">
//                   {BLOCK_TYPES.map(bt => (
//                     <button
//                       key={bt.type}
//                       onClick={() => addBlock(bt.type)}
//                       className="flex flex-col items-center gap-1.5 p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-border transition-all text-muted hover:text-white"
//                     >
//                       <bt.icon className="text-xl" />
//                       <span className="text-[10px] text-center leading-tight">{bt.label}</span>
//                     </button>
//                   ))}
//                 </div>
//               </motion.div>
//             </>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   )
// }

// // ─── Block Preview ────────────────────────────────────────────────────────────

// function BlockPreview({ blocks }) {
//   if (!blocks.length) {
//     return <p className="text-muted text-sm text-center py-10">No content to preview.</p>
//   }

//   return (
//     <div className="prose prose-invert max-w-none space-y-4 text-white/90 text-sm leading-relaxed">
//       {blocks.map(block => {
//         switch (block.type) {
//           case 'paragraph':
//             return <p key={block.id} className="text-white/80">{block.text || <span className="text-muted italic">Empty paragraph</span>}</p>
//           case 'heading':
//             const Tag = `h${block.level}`
//             const sz = { 1: 'text-2xl', 2: 'text-xl', 3: 'text-lg' }[block.level]
//             return <Tag key={block.id} className={`font-heading font-bold text-white ${sz}`}>{block.text || <span className="text-muted italic">Empty heading</span>}</Tag>
//           case 'quote':
//             return (
//               <blockquote key={block.id} className="border-l-2 border-primary/50 pl-4">
//                 <p className="text-white/80 italic">{block.text}</p>
//                 {block.author && <cite className="text-muted text-xs not-italic mt-1 block">- {block.author}</cite>}
//               </blockquote>
//             )
//           case 'image':
//             return (
//               <figure key={block.id}>
//                 {block.url && <img src={block.url} alt={block.caption} className="w-full rounded-xl border border-border" onError={e => e.target.style.display='none'} />}
//                 {block.caption && <figcaption className="text-center text-muted text-xs mt-2">{block.caption}</figcaption>}
//               </figure>
//             )
//           case 'video':
//             return (
//               <div key={block.id}>
//                 {block.videoUrl && <div className="aspect-video bg-darker rounded-xl border border-border flex items-center justify-center"><p className="text-muted text-xs">{block.videoUrl}</p></div>}
//                 {block.caption && <p className="text-center text-muted text-xs mt-2">{block.caption}</p>}
//               </div>
//             )
//           case 'list':
//             const ListTag = block.style === 'ordered' ? 'ol' : 'ul'
//             return (
//               <ListTag key={block.id} className={`space-y-1 pl-5 ${block.style === 'ordered' ? 'list-decimal' : 'list-disc'}`}>
//                 {block.items.map((item, i) => <li key={i} className="text-white/80">{item}</li>)}
//               </ListTag>
//             )
//           case 'divider':
//             return <hr key={block.id} className="border-border" />
//           default:
//             return null
//         }
//       })}
//     </div>
//   )
// }

// // ─── Blog Modal (Meta + Editor) ───────────────────────────────────────────────

// function BlogModal({ blog, onSave, onClose }) {
//   const isEdit = !!blog?.id
//   const [tab, setTab]       = useState('meta')   // 'meta' | 'editor' | 'preview'
//   const [form, setForm]     = useState(blog || EMPTY_BLOG)
//   const [errors, setErrors] = useState({})
//   const [tagInput, setTagInput] = useState('')

//   const set = (field, value) => {
//     setForm(prev => {
//       const next = { ...prev, [field]: value }
//       if (field === 'title' && !isEdit) next.slug = slugify(value)
//       return next
//     })
//     if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
//   }

//   const addTag = () => {
//     const t = tagInput.trim().toLowerCase()
//     if (t && !form.tags.includes(t)) {
//       set('tags', [...form.tags, t])
//     }
//     setTagInput('')
//   }

//   const removeTag = (tag) => set('tags', form.tags.filter(t => t !== tag))

//   const validate = () => {
//     const e = {}
//     if (!form.title.trim())    e.title    = 'Title is required'
//     if (!form.slug.trim())     e.slug     = 'Slug is required'
//     if (!form.category.trim()) e.category = 'Category is required'
//     setErrors(e)
//     return Object.keys(e).length === 0
//   }

//   const handleSubmit = () => {
//     if (!validate()) { setTab('meta'); return }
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

//   const TABS = [
//     { id: 'meta',    label: 'Details',  icon: MdArticle  },
//     { id: 'editor',  label: 'Content',  icon: MdEdit     },
//     { id: 'preview', label: 'Preview',  icon: MdVisibility },
//   ]

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
//       <motion.div
//         initial={{ opacity: 0, scale: 0.96, y: 16 }}
//         animate={{ opacity: 1, scale: 1,    y: 0  }}
//         exit={{   opacity: 0, scale: 0.96, y: 16  }}
//         className="relative bg-card border border-border rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl"
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 rounded-lg bg-green-400/10 border border-green-400/20 flex items-center justify-center">
//               <MdArticle className="text-green-400 text-base" />
//             </div>
//             <h2 className="font-heading font-semibold text-white">
//               {isEdit ? 'Edit Blog Post' : 'New Blog Post'}
//             </h2>
//           </div>
//           <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
//             <MdClose className="text-xl" />
//           </button>
//         </div>

//         {/* Tabs */}
//         <div className="flex items-center gap-1 px-6 py-3 border-b border-border flex-shrink-0 bg-darker">
//           {TABS.map(t => (
//             <button
//               key={t.id}
//               onClick={() => setTab(t.id)}
//               className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
//                 ${tab === t.id
//                   ? 'bg-primary/10 text-primary border border-primary/20'
//                   : 'text-muted hover:text-white hover:bg-white/5'
//                 }`}
//             >
//               <t.icon className="text-base" />
//               {t.label}
//             </button>
//           ))}
//         </div>

//         {/* Body */}
//         <div className="flex-1 overflow-y-auto p-6">

//           {/* ── Meta tab ──────────────────────────────────────────────── */}
//           {tab === 'meta' && (
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

//               <div className="sm:col-span-2">
//                 <Field label="Blog Title *" error={errors.title}>
//                   <input
//                     value={form.title}
//                     onChange={e => set('title', e.target.value)}
//                     placeholder="e.g. How India's Startup Scene is Changing the World"
//                     className={inputCls('title')}
//                   />
//                 </Field>
//               </div>

//               <Field label="Slug *" error={errors.slug}>
//                 <input
//                   value={form.slug}
//                   onChange={e => set('slug', slugify(e.target.value))}
//                   placeholder="india-startup-scene"
//                   className={inputCls('slug')}
//                 />
//               </Field>

//               <Field label="Category *" error={errors.category}>
//                 <select
//                   value={form.category}
//                   onChange={e => set('category', e.target.value)}
//                   className={inputCls('category')}
//                 >
//                   <option value="">Select category</option>
//                   {DUMMY_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
//                 </select>
//               </Field>

//               <Field label="Author" error={errors.author}>
//                 <input
//                   value={form.author}
//                   onChange={e => set('author', e.target.value)}
//                   placeholder="e.g. Anku Goyal"
//                   className={inputCls('author')}
//                 />
//               </Field>

//               <Field label="Read Time (minutes)" error={errors.readTime}>
//                 <input
//                   type="number"
//                   min={1}
//                   value={form.readTime}
//                   onChange={e => set('readTime', parseInt(e.target.value) || 1)}
//                   className={inputCls('readTime')}
//                 />
//               </Field>

//               <Field label="Status" error={errors.status}>
//                 <select
//                   value={form.status}
//                   onChange={e => set('status', e.target.value)}
//                   className={inputCls('status')}
//                 >
//                   <option value="draft">Draft</option>
//                   <option value="published">Published</option>
//                   <option value="scheduled">Scheduled</option>
//                 </select>
//               </Field>

//               <div className="sm:col-span-2">
//                 <Field label="Excerpt" error={errors.excerpt}>
//                   <textarea
//                     rows={2}
//                     value={form.excerpt}
//                     onChange={e => set('excerpt', e.target.value)}
//                     placeholder="Short summary shown in blog listing..."
//                     className={inputCls('excerpt') + ' resize-none'}
//                   />
//                 </Field>
//               </div>

//               {/* Tags */}
//               <div className="sm:col-span-2">
//                 <label className="block text-xs font-medium text-white/80 mb-1.5">Tags</label>
//                 <div className="flex gap-2 mb-2 flex-wrap">
//                   {form.tags.map(tag => (
//                     <span key={tag} className="flex items-center gap-1 text-xs bg-primary/10 border border-primary/20 text-primary px-2 py-1 rounded-full">
//                       {tag}
//                       <button onClick={() => removeTag(tag)} className="hover:text-white transition-colors">
//                         <MdClose className="text-xs" />
//                       </button>
//                     </span>
//                   ))}
//                 </div>
//                 <div className="flex gap-2">
//                   <input
//                     value={tagInput}
//                     onChange={e => setTagInput(e.target.value)}
//                     onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
//                     placeholder="Type a tag and press Enter"
//                     className={inputCls('') + ' flex-1'}
//                   />
//                   <button
//                     onClick={addTag}
//                     className="px-3 py-2 text-sm rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all"
//                   >
//                     <MdAdd className="text-base" />
//                   </button>
//                 </div>
//               </div>

//               {/* Featured toggle */}
//               <div className="sm:col-span-2">
//                 <label className="flex items-center gap-3 cursor-pointer group">
//                   <div
//                     onClick={() => set('featured', !form.featured)}
//                     className={`w-10 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5
//                       ${form.featured ? 'bg-primary' : 'bg-border'}`}
//                   >
//                     <motion.div
//                       animate={{ x: form.featured ? 20 : 0 }}
//                       transition={{ type: 'spring', stiffness: 500, damping: 30 }}
//                       className="w-4 h-4 rounded-full bg-white shadow-sm"
//                     />
//                   </div>
//                   <span className="text-sm text-white/80 group-hover:text-white transition-colors">Mark as Featured</span>
//                 </label>
//               </div>
//             </div>
//           )}

//           {/* ── Editor tab ────────────────────────────────────────────── */}
//           {tab === 'editor' && (
//             <BlockEditor
//               blocks={form.content}
//               onChange={blocks => set('content', blocks)}
//             />
//           )}

//           {/* ── Preview tab ───────────────────────────────────────────── */}
//           {tab === 'preview' && (
//             <div className="bg-darker border border-border rounded-xl p-6">
//               {form.title && (
//                 <h1 className="font-heading font-bold text-white text-2xl mb-2">{form.title}</h1>
//               )}
//               {form.excerpt && (
//                 <p className="text-muted text-sm mb-6 pb-6 border-b border-border">{form.excerpt}</p>
//               )}
//               <BlockPreview blocks={form.content} />
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="flex gap-3 justify-end px-6 py-4 border-t border-border flex-shrink-0 bg-darker">
//           <button
//             onClick={onClose}
//             className="px-5 py-2 text-sm rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSubmit}
//             className="px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 transition-all"
//           >
//             {isEdit ? 'Save Changes' : 'Publish Blog'}
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   )
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────

// const ITEMS_PER_PAGE = 6

// export default function AdminBlogs() {
//   const [blogs, setBlogs]               = useState(INITIAL_BLOGS)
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
//     return blogs.filter(b => {
//       const matchSearch   = b.title.toLowerCase().includes(search.toLowerCase())
//       const matchStatus   = filterStatus   === 'all' || b.status   === filterStatus
//       const matchCategory = filterCategory === 'all' || b.category === filterCategory
//       return matchSearch && matchStatus && matchCategory
//     })
//   }, [blogs, search, filterStatus, filterCategory])

//   const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
//   const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
//   const resetPage  = () => setPage(1)

//   const handleSave = (form) => {
//     if (form.id) {
//       setBlogs(prev => prev.map(b => b.id === form.id ? { ...b, ...form } : b))
//       showToast('Blog post updated successfully.')
//     } else {
//       setBlogs(prev => [{ ...form, id: Date.now() }, ...prev])
//       showToast('Blog post created successfully.')
//     }
//     setModal(null)
//   }

//   const handleDelete = () => {
//     setBlogs(prev => prev.filter(b => b.id !== deleteTarget.id))
//     showToast('Blog post deleted.', 'error')
//     setDeleteTarget(null)
//   }

//   const handleToggleFeatured = (id) => {
//     setBlogs(prev => prev.map(b => b.id === id ? { ...b, featured: !b.featured } : b))
//   }

//   return (
//     <div className="space-y-6 max-w-[1400px]">

//       {/* ── Header ──────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="font-heading font-bold text-white text-xl">Blogs</h1>
//           <p className="text-muted text-sm mt-0.5">{blogs.length} total posts</p>
//         </div>
//         <button
//           onClick={() => setModal('add')}
//           className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all"
//         >
//           <MdAdd className="text-lg" />
//           New Post
//         </button>
//       </div>

//       {/* ── Filters ─────────────────────────────────────────────────────── */}
//       <div className="flex flex-col sm:flex-row gap-3">
//         <div className="relative flex-1">
//           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
//           <input
//             value={search}
//             onChange={e => { setSearch(e.target.value); resetPage() }}
//             placeholder="Search posts…"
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
//             <option value="scheduled">Scheduled</option>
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
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Post</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Category</th>
//                 <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Read Time</th>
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
//                       <MdArticle className="text-4xl mx-auto mb-2 opacity-30" />
//                       <p className="text-sm">No blog posts found.</p>
//                     </td>
//                   </tr>
//                 ) : (
//                   paginated.map(blog => (
//                     <motion.tr
//                       key={blog.id}
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className="hover:bg-white/[0.02] transition-colors"
//                     >
//                       <td className="px-5 py-4">
//                         <p className="font-medium text-white truncate max-w-[260px]">{blog.title}</p>
//                         <p className="text-xs text-muted mt-0.5">by {blog.author} · {blog.content.length} blocks</p>
//                       </td>
//                       <td className="px-4 py-4 hidden md:table-cell">
//                         <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">{blog.category || '-'}</span>
//                       </td>
//                       <td className="px-4 py-4 hidden lg:table-cell text-muted text-xs">
//                         {blog.readTime} min read
//                       </td>
//                       <td className="px-4 py-4">
//                         <StatusBadge status={blog.status} />
//                       </td>
//                       <td className="px-4 py-4 hidden sm:table-cell">
//                         <button onClick={() => handleToggleFeatured(blog.id)}>
//                           {blog.featured
//                             ? <MdStar className="text-primary text-xl" />
//                             : <MdStarBorder className="text-muted text-xl hover:text-primary transition-colors" />
//                           }
//                         </button>
//                       </td>
//                       <td className="px-5 py-4">
//                         <div className="flex items-center justify-end gap-1">
//                           <button
//                             onClick={() => setModal(blog)}
//                             className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
//                             title="Edit"
//                           >
//                             <MdEdit className="text-base" />
//                           </button>
//                           <button
//                             onClick={() => setDeleteTarget(blog)}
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
//           <BlogModal
//             blog={modal === 'add' ? null : modal}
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


// client/src/pages/admin/pages/AdminBlogs.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdFilterList,
  MdClose, MdCheckCircle, MdDrafts, MdSchedule,
  MdStar, MdStarBorder, MdArticle, MdRefresh,
  MdVisibility, MdArrowUpward, MdArrowDownward,
  MdFormatBold, MdTitle, MdFormatQuote, MdImage,
  MdVideoLibrary, MdFormatListBulleted,
  MdFormatListNumbered, MdHorizontalRule
} from 'react-icons/md'
import {
  adminFetchAllBlogs,
  adminCreateBlog,
  adminUpdateBlog,
  adminDeleteBlog,
} from '@store/slices/blogsSlice'
import { fetchCategories } from '@store/slices/categoriesSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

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

function StatusBadge({ status }) {
  const map = {
    published: { cls: 'bg-green-400/10 text-green-400 border-green-400/20', icon: MdCheckCircle },
    draft:     { cls: 'bg-gray-400/10  text-gray-400  border-gray-400/20',  icon: MdDrafts     },
    scheduled: { cls: 'bg-blue-400/10  text-blue-400  border-blue-400/20',  icon: MdSchedule   },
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

// ─── Block Editor ─────────────────────────────────────────────────────────────

const BLOCK_TYPES = [
  { type: 'paragraph', icon: MdFormatBold,        label: 'Paragraph'     },
  { type: 'heading',   icon: MdTitle,              label: 'Heading'       },
  { type: 'quote',     icon: MdFormatQuote,        label: 'Quote'         },
  { type: 'image',     icon: MdImage,              label: 'Image'         },
  { type: 'video',     icon: MdVideoLibrary,       label: 'Video'         },
  { type: 'list',      icon: MdFormatListBulleted, label: 'Bullet List'   },
  { type: 'ordered',   icon: MdFormatListNumbered, label: 'Numbered List' },
  { type: 'divider',   icon: MdHorizontalRule,     label: 'Divider'       },
]

function makeBlock(type) {
  const id = `block_${Date.now()}_${Math.random().toString(36).slice(2)}`
  switch (type) {
    case 'paragraph': return { id, type: 'paragraph', text: '' }
    case 'heading':   return { id, type: 'heading',   level: 2, text: '' }
    case 'quote':     return { id, type: 'quote',     text: '', author: '' }
    case 'image':     return { id, type: 'image',     url: '', caption: '' }
    case 'video':     return { id, type: 'video',     videoUrl: '', caption: '' }
    case 'list':      return { id, type: 'list',      style: 'bullet',  items: [''] }
    case 'ordered':   return { id, type: 'list',      style: 'ordered', items: [''] }
    case 'divider':   return { id, type: 'divider' }
    default:          return { id, type: 'paragraph', text: '' }
  }
}

function BlockEditor({ blocks, onChange }) {
  const [showAddMenu, setShowAddMenu] = useState(false)

  const updateBlock = (id, patch) =>
    onChange(blocks.map(b => b.id === id ? { ...b, ...patch } : b))

  const deleteBlock = (id) =>
    onChange(blocks.filter(b => b.id !== id))

  const addBlock = (type) => {
    onChange([...blocks, makeBlock(type)])
    setShowAddMenu(false)
  }

  const moveBlock = (id, dir) => {
    const idx  = blocks.findIndex(b => b.id === id)
    const next = dir === 'up' ? idx - 1 : idx + 1
    if (next < 0 || next >= blocks.length) return
    const arr = [...blocks]
    ;[arr[idx], arr[next]] = [arr[next], arr[idx]]
    onChange(arr)
  }

  const editorInput = 'w-full bg-dark border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all resize-none'

  const renderBlock = (block, idx) => {
    const controls = (
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <button onClick={() => moveBlock(block.id, 'up')} disabled={idx === 0} className="p-1 text-muted hover:text-white disabled:opacity-20 transition-colors">
          <MdArrowUpward className="text-sm" />
        </button>
        <button onClick={() => moveBlock(block.id, 'down')} disabled={idx === blocks.length - 1} className="p-1 text-muted hover:text-white disabled:opacity-20 transition-colors">
          <MdArrowDownward className="text-sm" />
        </button>
        <button onClick={() => deleteBlock(block.id)} className="p-1 text-muted hover:text-red-400 transition-colors">
          <MdDelete className="text-sm" />
        </button>
      </div>
    )

    switch (block.type) {
      case 'paragraph':
        return (
          <div key={block.id} className="group flex items-start gap-2">
            <div className="flex-1">
              <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">Paragraph</span>
              <textarea rows={3} value={block.text} onChange={e => updateBlock(block.id, { text: e.target.value })} placeholder="Write your paragraph..." className={editorInput} />
            </div>
            {controls}
          </div>
        )
      case 'heading':
        return (
          <div key={block.id} className="group flex items-start gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] text-muted uppercase tracking-wider">Heading</span>
                <select value={block.level} onChange={e => updateBlock(block.id, { level: parseInt(e.target.value) })} className="text-[10px] bg-darker border border-border rounded px-1.5 py-0.5 text-muted focus:outline-none">
                  <option value={1}>H1</option>
                  <option value={2}>H2</option>
                  <option value={3}>H3</option>
                </select>
              </div>
              <input value={block.text} onChange={e => updateBlock(block.id, { text: e.target.value })} placeholder={`Heading ${block.level}...`} className={`${editorInput} font-heading font-semibold`} />
            </div>
            {controls}
          </div>
        )
      case 'quote':
        return (
          <div key={block.id} className="group flex items-start gap-2">
            <div className="flex-1">
              <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">Quote</span>
              <div className="border-l-2 border-primary/50 pl-4 space-y-2">
                <textarea rows={2} value={block.text} onChange={e => updateBlock(block.id, { text: e.target.value })} placeholder="Quote text..." className={editorInput} />
                <input value={block.author} onChange={e => updateBlock(block.id, { author: e.target.value })} placeholder="Author (optional)" className={editorInput} />
              </div>
            </div>
            {controls}
          </div>
        )
      case 'image':
        return (
          <div key={block.id} className="group flex items-start gap-2">
            <div className="flex-1">
              <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">Image</span>
              <div className="space-y-2">
                <input value={block.url} onChange={e => updateBlock(block.id, { url: e.target.value })} placeholder="Image URL..." className={editorInput} />
                {block.url && <img src={block.url} alt="preview" className="w-full max-h-48 object-cover rounded-lg border border-border" onError={e => e.target.style.display='none'} />}
                <input value={block.caption} onChange={e => updateBlock(block.id, { caption: e.target.value })} placeholder="Caption (optional)" className={editorInput} />
              </div>
            </div>
            {controls}
          </div>
        )
      case 'video':
        return (
          <div key={block.id} className="group flex items-start gap-2">
            <div className="flex-1">
              <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">Video</span>
              <div className="space-y-2">
                <input value={block.videoUrl} onChange={e => updateBlock(block.id, { videoUrl: e.target.value })} placeholder="YouTube or video URL..." className={editorInput} />
                <input value={block.caption} onChange={e => updateBlock(block.id, { caption: e.target.value })} placeholder="Caption (optional)" className={editorInput} />
              </div>
            </div>
            {controls}
          </div>
        )
      case 'list':
        return (
          <div key={block.id} className="group flex items-start gap-2">
            <div className="flex-1">
              <span className="text-[10px] text-muted uppercase tracking-wider block mb-1">
                {block.style === 'ordered' ? 'Numbered List' : 'Bullet List'}
              </span>
              <div className="space-y-1.5">
                {block.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-muted text-xs w-4 flex-shrink-0">{block.style === 'ordered' ? `${i+1}.` : '•'}</span>
                    <input
                      value={item}
                      onChange={e => {
                        const items = [...block.items]
                        items[i] = e.target.value
                        updateBlock(block.id, { items })
                      }}
                      placeholder={`Item ${i + 1}...`}
                      className={editorInput}
                    />
                    <button onClick={() => {
                      const items = block.items.filter((_, idx2) => idx2 !== i)
                      updateBlock(block.id, { items: items.length ? items : [''] })
                    }} className="text-muted hover:text-red-400 transition-colors flex-shrink-0">
                      <MdClose className="text-sm" />
                    </button>
                  </div>
                ))}
                <button onClick={() => updateBlock(block.id, { items: [...block.items, ''] })} className="text-xs text-primary hover:text-primary/80 flex items-center gap-1">
                  <MdAdd className="text-sm" /> Add item
                </button>
              </div>
            </div>
            {controls}
          </div>
        )
      case 'divider':
        return (
          <div key={block.id} className="group flex items-center gap-2">
            <div className="flex-1 h-px bg-border" />
            <span className="text-[10px] text-muted uppercase tracking-wider flex-shrink-0">Divider</span>
            <div className="flex-1 h-px bg-border" />
            {controls}
          </div>
        )
      default: return null
    }
  }

  return (
    <div className="space-y-4">
      {blocks.length === 0 && (
        <div className="text-center py-10 border border-dashed border-border rounded-xl text-muted text-sm">
          No content blocks yet. Click "+ Add Block" to start writing.
        </div>
      )}
      <AnimatePresence mode="popLayout">
        {blocks.map((block, idx) => (
          <motion.div
            key={block.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-darker border border-border rounded-xl p-4"
          >
            {renderBlock(block, idx)}
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="relative">
        <button
          onClick={() => setShowAddMenu(p => !p)}
          className="w-full flex items-center justify-center gap-2 border border-dashed border-border hover:border-primary/50 rounded-xl py-3 text-sm text-muted hover:text-primary transition-all"
        >
          <MdAdd className="text-lg" /> Add Block
        </button>
        <AnimatePresence>
          {showAddMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowAddMenu(false)} />
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute bottom-full mb-2 left-0 right-0 bg-card border border-border rounded-xl p-3 z-20 shadow-2xl"
              >
                <div className="grid grid-cols-4 gap-2">
                  {BLOCK_TYPES.map(bt => (
                    <button
                      key={bt.type}
                      onClick={() => addBlock(bt.type)}
                      className="flex flex-col items-center gap-1.5 p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-border transition-all text-muted hover:text-white"
                    >
                      <bt.icon className="text-xl" />
                      <span className="text-[10px] text-center leading-tight">{bt.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// ─── Block Preview ────────────────────────────────────────────────────────────

function BlockPreview({ blocks }) {
  if (!blocks.length) return <p className="text-muted text-sm text-center py-10">No content to preview.</p>
  return (
    <div className="space-y-4 text-white/90 text-sm leading-relaxed">
      {blocks.map(block => {
        switch (block.type) {
          case 'paragraph': return <p key={block.id} className="text-white/80">{block.text || <span className="text-muted italic">Empty paragraph</span>}</p>
          case 'heading': {
            const sz = { 1: 'text-2xl', 2: 'text-xl', 3: 'text-lg' }[block.level]
            const Tag = `h${block.level}`
            return <Tag key={block.id} className={`font-heading font-bold text-white ${sz}`}>{block.text || <span className="text-muted italic">Empty heading</span>}</Tag>
          }
          case 'quote': return (
            <blockquote key={block.id} className="border-l-2 border-primary/50 pl-4">
              <p className="text-white/80 italic">{block.text}</p>
              {block.author && <cite className="text-muted text-xs not-italic mt-1 block">- {block.author}</cite>}
            </blockquote>
          )
          case 'image': return (
            <figure key={block.id}>
              {block.url && <img src={block.url} alt={block.caption} className="w-full rounded-xl border border-border" onError={e => e.target.style.display='none'} />}
              {block.caption && <figcaption className="text-center text-muted text-xs mt-2">{block.caption}</figcaption>}
            </figure>
          )
          case 'list': {
            const ListTag = block.style === 'ordered' ? 'ol' : 'ul'
            return (
              <ListTag key={block.id} className={`space-y-1 pl-5 ${block.style === 'ordered' ? 'list-decimal' : 'list-disc'}`}>
                {block.items.map((item, i) => <li key={i} className="text-white/80">{item}</li>)}
              </ListTag>
            )
          }
          case 'divider': return <hr key={block.id} className="border-border" />
          default: return null
        }
      })}
    </div>
  )
}

// ─── Blog Modal ───────────────────────────────────────────────────────────────

const EMPTY_BLOG = {
  title: '', slug: '', category: '',
  status: 'draft', featured: false,
  tags: '', excerpt: '', content: [],
}

const TABS = [
  { id: 'meta',    label: 'Details', icon: MdArticle   },
  { id: 'editor',  label: 'Content', icon: MdEdit      },
  { id: 'preview', label: 'Preview', icon: MdVisibility },
]

function BlogModal({ blog, categories, onSave, onClose, saving }) {
  const isEdit = !!blog?._id
  const [tab, setTab]       = useState('meta')
  const [form, setForm]     = useState(() => {
    if (!blog) return EMPTY_BLOG
    return {
      title:    blog.title    || '',
      slug:     blog.slug     || '',
      category: blog.category?._id || blog.category || '',
      status:   blog.status   || 'draft',
      featured: blog.featured || false,
      tags:     Array.isArray(blog.tags) ? blog.tags.join(', ') : (blog.tags || ''),
      excerpt:  blog.excerpt  || '',
      content:  blog.content  || [],
    }
  })
  const [errors, setErrors]   = useState({})
  const [tagInput, setTagInput] = useState('')

  const set = (field, value) => {
    setForm(prev => {
      const next = { ...prev, [field]: value }
      if (field === 'title' && !isEdit) next.slug = slugify(value)
      return next
    })
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const addTag = () => {
    const t = tagInput.trim().toLowerCase()
    if (t && !form.tags.split(',').map(s => s.trim()).includes(t)) {
      set('tags', form.tags ? `${form.tags}, ${t}` : t)
    }
    setTagInput('')
  }

  const removeTag = (tag) => {
    const tags = form.tags.split(',').map(s => s.trim()).filter(t => t !== tag)
    set('tags', tags.join(', '))
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim())    e.title    = 'Title is required'
    if (!form.category.trim()) e.category = 'Category is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) { setTab('meta'); return }
    // Send content as array, tags as comma string
    onSave({
      ...form,
      content: form.content,
    })
  }

  const tagList = form.tags ? form.tags.split(',').map(s => s.trim()).filter(Boolean) : []

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.96, y: 16  }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-400/10 border border-green-400/20 flex items-center justify-center">
              <MdArticle className="text-green-400 text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white">
              {isEdit ? 'Edit Blog Post' : 'New Blog Post'}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 px-6 py-3 border-b border-border flex-shrink-0 bg-darker">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${tab === t.id
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-muted hover:text-white hover:bg-white/5'}`}
            >
              <t.icon className="text-base" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">

          {/* Meta tab */}
          {tab === 'meta' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Field label="Blog Title *" error={errors.title}>
                  <input
                    value={form.title}
                    onChange={e => set('title', e.target.value)}
                    placeholder="e.g. How India's Startup Scene is Changing"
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
                <Field label="Excerpt" error={errors.excerpt}>
                  <textarea
                    rows={2}
                    value={form.excerpt}
                    onChange={e => set('excerpt', e.target.value)}
                    placeholder="Short summary shown in blog listing..."
                    className={`${inputCls(false)} resize-none`}
                  />
                </Field>
              </div>

              {/* Tags */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-white/80 mb-1.5">Tags</label>
                <div className="flex gap-2 mb-2 flex-wrap">
                  {tagList.map(tag => (
                    <span key={tag} className="flex items-center gap-1 text-xs bg-primary/10 border border-primary/20 text-primary px-2 py-1 rounded-full">
                      {tag}
                      <button onClick={() => removeTag(tag)} className="hover:text-white transition-colors">
                        <MdClose className="text-xs" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
                    placeholder="Type a tag and press Enter"
                    className={`${inputCls(false)} flex-1`}
                  />
                  <button onClick={addTag} className="px-3 py-2 text-sm rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all">
                    <MdAdd className="text-base" />
                  </button>
                </div>
              </div>

              {/* Featured toggle */}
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
                  <span className="text-sm text-white/80 group-hover:text-white transition-colors">Mark as Featured</span>
                </label>
              </div>
            </div>
          )}

          {/* Editor tab */}
          {tab === 'editor' && (
            <BlockEditor
              blocks={form.content}
              onChange={blocks => set('content', blocks)}
            />
          )}

          {/* Preview tab */}
          {tab === 'preview' && (
            <div className="bg-darker border border-border rounded-xl p-6">
              {form.title && <h1 className="font-heading font-bold text-white text-2xl mb-2">{form.title}</h1>}
              {form.excerpt && <p className="text-muted text-sm mb-6 pb-6 border-b border-border">{form.excerpt}</p>}
              <BlockPreview blocks={form.content} />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 justify-end px-6 py-4 border-t border-border flex-shrink-0 bg-darker">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-60 transition-all flex items-center gap-2"
          >
            {saving && <span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />}
            {isEdit ? 'Save Changes' : 'Publish Blog'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 10

export default function AdminBlogs() {
  const dispatch = useDispatch()
  const { adminAll: blogs, adminLoading, adminError } = useSelector(s => s.blogs)
  const { all: categories } = useSelector(s => s.categories)

  const [search, setSearch]               = useState('')
  const [filterStatus, setFilterStatus]   = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [page, setPage]                   = useState(1)
  const [modal, setModal]                 = useState(null)
  const [deleteTarget, setDeleteTarget]   = useState(null)
  const [toast, setToast]                 = useState(null)
  const [saving, setSaving]               = useState(false)

  useEffect(() => {
    dispatch(adminFetchAllBlogs({ status: '' }))
    dispatch(fetchCategories())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = useMemo(() => {
    return blogs.filter(b => {
      const matchSearch   = b.title?.toLowerCase().includes(search.toLowerCase())
      const matchStatus   = filterStatus   === 'all' || b.status   === filterStatus
      const catId         = typeof b.category === 'object' ? b.category?._id : b.category
      const matchCategory = filterCategory === 'all' || catId === filterCategory
      return matchSearch && matchStatus && matchCategory
    })
  }, [blogs, search, filterStatus, filterCategory])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  const resetPage  = () => setPage(1)

  const handleSave = async (form) => {
    setSaving(true)
    try {
      if (modal?._id) {
        await dispatch(adminUpdateBlog({ id: modal._id, data: form })).unwrap()
        showToast('Blog updated successfully.')
      } else {
        await dispatch(adminCreateBlog(form)).unwrap()
        showToast('Blog created successfully.')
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
      await dispatch(adminDeleteBlog(deleteTarget._id)).unwrap()
      showToast('Blog deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleToggleFeatured = async (blog) => {
    try {
      await dispatch(adminUpdateBlog({
        id: blog._id,
        data: { featured: !blog.featured }
      })).unwrap()
    } catch {
      showToast('Failed to update featured.', 'error')
    }
  }

  if (adminLoading && blogs.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading blogs…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Blogs</h1>
          <p className="text-muted text-sm mt-0.5">{blogs.length} total posts</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(adminFetchAllBlogs({ status: '' }))}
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
            New Post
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
            placeholder="Search posts…"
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

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-darker">
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Post</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Category</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Read Time</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden sm:table-cell">Featured</th>
                <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16 text-muted">
                      <MdArticle className="text-4xl mx-auto mb-2 opacity-30" />
                      <p className="text-sm">{adminLoading ? 'Loading…' : 'No blog posts found.'}</p>
                    </td>
                  </tr>
                ) : (
                  paginated.map(blog => (
                    <motion.tr
                      key={blog._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-5 py-4">
                        <p className="font-medium text-white truncate max-w-[260px]">{blog.title}</p>
                        <p className="text-xs text-muted mt-0.5">
                          by {blog.author?.name || 'Unknown'} · {blog.content?.length || 0} blocks
                        </p>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <span className="text-xs text-white/70 bg-white/5 px-2 py-1 rounded-md">
                          {blog.category?.name || '-'}
                        </span>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell text-muted text-xs">
                        {blog.readTime || '-'}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={blog.status} />
                      </td>
                      <td className="px-4 py-4 hidden sm:table-cell">
                        <button onClick={() => handleToggleFeatured(blog)}>
                          {blog.featured
                            ? <MdStar className="text-primary text-xl" />
                            : <MdStarBorder className="text-muted text-xl hover:text-primary transition-colors" />
                          }
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => setModal(blog)}
                            className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
                          >
                            <MdEdit className="text-base" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(blog)}
                            className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 transition-all"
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

      <AnimatePresence>
        {modal && (
          <BlogModal
            blog={modal === 'add' ? null : modal}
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