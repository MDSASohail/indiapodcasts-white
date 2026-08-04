// client/src/pages/admin/pages/AdminFounder.jsx

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdPerson, MdEdit, MdSave, MdClose, MdAdd, MdDelete,
   MdLanguage, MdEmail,
  MdYoutubeSearchedFor, MdEmojiEvents, MdNewspaper,
  MdLightbulb, MdCheckCircle
} from 'react-icons/md'

import {FaLinkedin, FaTwitter} from 'react-icons/fa'

// ─── Dummy Data ───────────────────────────────────────────────────────────────

const INITIAL_FOUNDER = {
  name: 'Anku Goyal',
  title: 'Founder & Host, IndiaPodcasts',
  bio: `Anku Goyal is the visionary founder behind IndiaPodcasts — India's National Audio-Video Podcast Channel. With a passion for amplifying authentic Indian voices on a global stage, Anku has built a platform that connects thought leaders, entrepreneurs, and changemakers with millions of listeners across the country.

A serial entrepreneur and media innovator, Anku brings together journalism, technology, and storytelling to create India's most impactful podcast platform. His mission is simple: to document the stories that shape India's future.`,
  photo: '',
  email: 'anku@indiapodcasts.in',
  linkedin: 'https://linkedin.com/in/ankugoyal',
  twitter: 'https://twitter.com/ankugoyal',
  instagram: 'https://instagram.com/ankugoyal',
  youtube: 'https://youtube.com/@indiapodcasts',
  milestones: [
    { id: 1, year: '2019', title: 'Founded IndiaPodcasts',           description: 'Launched with a vision to create India\'s premier podcast platform.' },
    { id: 2, year: '2020', title: 'First 100 Episodes',              description: 'Crossed the milestone of 100 episodes featuring India\'s top leaders.' },
    { id: 3, year: '2021', title: '1 Million Listeners',             description: 'Reached 1 million cumulative listeners across all platforms.' },
    { id: 4, year: '2022', title: 'Video Podcast Launch',            description: 'Expanded to full video podcast format on YouTube.' },
    { id: 5, year: '2023', title: 'National Recognition',            description: 'Named one of India\'s Top 10 Podcast Shows by Indian Podcast Awards.' },
    { id: 6, year: '2024', title: '5 Million Downloads',             description: 'Crossed 5 million total downloads and 500K YouTube subscribers.' },
  ],
  pressFeatures: [
    { id: 1, publication: 'The Economic Times', headline: 'Meet the man podcasting India\'s success stories', url: 'https://economictimes.com', year: '2023' },
    { id: 2, publication: 'Forbes India',       headline: 'IndiaPodcasts: The voice of a new India',         url: 'https://forbesindia.com',    year: '2023' },
    { id: 3, publication: 'YourStory',          headline: 'How Anku Goyal built India\'s biggest podcast',   url: 'https://yourstory.com',      year: '2022' },
  ],
  quickFacts: [
    { id: 1, label: 'Episodes Produced',  value: '200+'        },
    { id: 2, label: 'Total Downloads',    value: '5M+'         },
    { id: 3, label: 'Guests Featured',    value: '180+'        },
    { id: 4, label: 'Years in Podcasting',value: '5+'          },
    { id: 5, label: 'Cities Reached',     value: '500+'        },
    { id: 6, label: 'Platform Presence',  value: '8 Platforms' },
  ],
}

const EMPTY_MILESTONE    = { year: '', title: '', description: '' }
const EMPTY_PRESS        = { publication: '', headline: '', url: '', year: '' }
const EMPTY_FACT         = { label: '', value: '' }

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Toast({ message, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, x: '-50%' }}
      animate={{ opacity: 1, y: 0,  x: '-50%' }}
      exit={{   opacity: 0, y: 40,  x: '-50%' }}
      className="fixed bottom-6 left-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-sm font-medium border bg-green-400/10 border-green-400/20 text-green-400"
    >
      <MdCheckCircle className="text-base" />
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

function SectionHeader({ icon: Icon, title, color = 'text-primary' }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className={`w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center`}>
        <Icon className={`${color} text-base`} />
      </div>
      <h2 className="font-heading font-semibold text-white text-base">{title}</h2>
    </div>
  )
}

// ─── Inline item editors ──────────────────────────────────────────────────────

function MilestoneItem({ item, onChange, onDelete }) {
  const inputCls = 'w-full bg-dark border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all'

  return (
    <div className="bg-darker border border-border rounded-xl p-4 space-y-3 group">
      <div className="flex items-start justify-between gap-2">
        <div className="grid grid-cols-3 gap-3 flex-1">
          <input
            value={item.year}
            onChange={e => onChange({ ...item, year: e.target.value })}
            placeholder="Year"
            className={inputCls}
          />
          <input
            value={item.title}
            onChange={e => onChange({ ...item, title: e.target.value })}
            placeholder="Milestone title"
            className={`${inputCls} col-span-2`}
          />
        </div>
        <button
          onClick={onDelete}
          className="p-1.5 text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all flex-shrink-0 mt-0.5"
        >
          <MdDelete className="text-base" />
        </button>
      </div>
      <textarea
        rows={2}
        value={item.description}
        onChange={e => onChange({ ...item, description: e.target.value })}
        placeholder="Description..."
        className={`${inputCls} resize-none`}
      />
    </div>
  )
}

function PressItem({ item, onChange, onDelete }) {
  const inputCls = 'w-full bg-dark border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all'

  return (
    <div className="bg-darker border border-border rounded-xl p-4 space-y-3 group">
      <div className="flex items-start gap-2">
        <div className="grid grid-cols-3 gap-3 flex-1">
          <input
            value={item.publication}
            onChange={e => onChange({ ...item, publication: e.target.value })}
            placeholder="Publication"
            className={inputCls}
          />
          <input
            value={item.year}
            onChange={e => onChange({ ...item, year: e.target.value })}
            placeholder="Year"
            className={inputCls}
          />
          <input
            value={item.url}
            onChange={e => onChange({ ...item, url: e.target.value })}
            placeholder="Article URL"
            className={inputCls}
          />
        </div>
        <button
          onClick={onDelete}
          className="p-1.5 text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all flex-shrink-0 mt-0.5"
        >
          <MdDelete className="text-base" />
        </button>
      </div>
      <input
        value={item.headline}
        onChange={e => onChange({ ...item, headline: e.target.value })}
        placeholder="Article headline"
        className={inputCls}
      />
    </div>
  )
}

function FactItem({ item, onChange, onDelete }) {
  const inputCls = 'w-full bg-dark border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all'

  return (
    <div className="bg-darker border border-border rounded-xl p-3 flex items-center gap-3 group">
      <input
        value={item.label}
        onChange={e => onChange({ ...item, label: e.target.value })}
        placeholder="Label (e.g. Episodes)"
        className={inputCls}
      />
      <input
        value={item.value}
        onChange={e => onChange({ ...item, value: e.target.value })}
        placeholder="Value (e.g. 200+)"
        className={`${inputCls} max-w-[120px]`}
      />
      <button
        onClick={onDelete}
        className="p-1.5 text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all flex-shrink-0"
      >
        <MdDelete className="text-base" />
      </button>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminFounder() {
  const [founder, setFounder]     = useState(INITIAL_FOUNDER)
  const [editMode, setEditMode]   = useState(false)
  const [draft, setDraft]         = useState(INITIAL_FOUNDER)
  const [toast, setToast]         = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null) // { section, id }
  const [activeTab, setActiveTab] = useState('profile')   // 'profile' | 'milestones' | 'press' | 'facts'

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const handleEdit = () => {
    setDraft({ ...founder })
    setEditMode(true)
  }

  const handleCancel = () => {
    setDraft({ ...founder })
    setEditMode(false)
  }

  const handleSave = () => {
    setFounder({ ...draft })
    setEditMode(false)
    showToast('Founder profile saved successfully.')
  }

  const setDraftField = (field, value) =>
    setDraft(prev => ({ ...prev, [field]: value }))

  // ── Milestones ───────────────────────────────────────────────────────────
  const addMilestone = () =>
    setDraft(prev => ({
      ...prev,
      milestones: [...prev.milestones, { ...EMPTY_MILESTONE, id: Date.now() }],
    }))

  const updateMilestone = (id, updated) =>
    setDraft(prev => ({
      ...prev,
      milestones: prev.milestones.map(m => m.id === id ? updated : m),
    }))

  const deleteMilestone = (id) =>
    setDraft(prev => ({
      ...prev,
      milestones: prev.milestones.filter(m => m.id !== id),
    }))

  // ── Press ────────────────────────────────────────────────────────────────
  const addPress = () =>
    setDraft(prev => ({
      ...prev,
      pressFeatures: [...prev.pressFeatures, { ...EMPTY_PRESS, id: Date.now() }],
    }))

  const updatePress = (id, updated) =>
    setDraft(prev => ({
      ...prev,
      pressFeatures: prev.pressFeatures.map(p => p.id === id ? updated : p),
    }))

  const deletePress = (id) =>
    setDraft(prev => ({
      ...prev,
      pressFeatures: prev.pressFeatures.filter(p => p.id !== id),
    }))

  // ── Quick Facts ──────────────────────────────────────────────────────────
  const addFact = () =>
    setDraft(prev => ({
      ...prev,
      quickFacts: [...prev.quickFacts, { ...EMPTY_FACT, id: Date.now() }],
    }))

  const updateFact = (id, updated) =>
    setDraft(prev => ({
      ...prev,
      quickFacts: prev.quickFacts.map(f => f.id === id ? updated : f),
    }))

  const deleteFact = (id) =>
    setDraft(prev => ({
      ...prev,
      quickFacts: prev.quickFacts.filter(f => f.id !== id),
    }))

  const inputCls = 'w-full bg-darker border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all'
  const readCls  = 'w-full bg-transparent text-sm text-white py-1'

  const TABS = [
    { id: 'profile',    label: 'Profile',    icon: MdPerson        },
    { id: 'milestones', label: 'Timeline',   icon: MdEmojiEvents   },
    { id: 'press',      label: 'Press',      icon: MdNewspaper     },
    { id: 'facts',      label: 'Quick Facts',icon: MdLightbulb     },
  ]

  const data = editMode ? draft : founder

  return (
    <div className="space-y-6 max-w-4xl">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Founder Profile</h1>
          <p className="text-muted text-sm mt-0.5">Manage the founder page content</p>
        </div>
        <div className="flex items-center gap-2">
          {editMode ? (
            <>
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
              >
                <MdClose className="text-base" /> Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2 rounded-lg transition-all"
              >
                <MdSave className="text-base" /> Save Changes
              </button>
            </>
          ) : (
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2 rounded-lg transition-all"
            >
              <MdEdit className="text-base" /> Edit Profile
            </button>
          )}
        </div>
      </div>

      {/* ── Edit mode banner ────────────────────────────────────────────── */}
      <AnimatePresence>
        {editMode && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3 bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 text-sm text-primary"
          >
            <MdEdit className="text-base flex-shrink-0" />
            You are in edit mode. Make your changes and click Save Changes when done.
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Tabs ────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-1 bg-darker border border-border rounded-xl p-1">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
              ${activeTab === tab.id
                ? 'bg-card text-white shadow-sm border border-border'
                : 'text-muted hover:text-white'
              }`}
          >
            <tab.icon className="text-base hidden sm:block" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ── Profile Tab ─────────────────────────────────────────────────── */}
      {activeTab === 'profile' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Photo + basic info card */}
          <div className="bg-card border border-border rounded-xl p-6">
            <SectionHeader icon={MdPerson} title="Basic Information" />

            <div className="flex flex-col sm:flex-row gap-6">
              {/* Avatar */}
              <div className="flex flex-col items-center gap-3 flex-shrink-0">
                <div className="w-24 h-24 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden">
                  {data.photo
                    ? <img src={data.photo} alt={data.name} className="w-full h-full object-cover" onError={e => e.target.style.display='none'} />
                    : <span className="text-primary font-bold font-heading text-3xl">
                        {data.name.charAt(0)}
                      </span>
                  }
                </div>
                {editMode && (
                  <input
                    value={draft.photo}
                    onChange={e => setDraftField('photo', e.target.value)}
                    placeholder="Photo URL"
                    className="text-xs bg-darker border border-border rounded-lg px-2 py-1.5 text-white placeholder-muted focus:outline-none focus:border-primary/60 w-36 text-center"
                  />
                )}
              </div>

              {/* Info fields */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Full Name</label>
                  {editMode
                    ? <input value={draft.name} onChange={e => setDraftField('name', e.target.value)} className={inputCls} />
                    : <p className={readCls}>{data.name}</p>
                  }
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Title</label>
                  {editMode
                    ? <input value={draft.title} onChange={e => setDraftField('title', e.target.value)} className={inputCls} />
                    : <p className={readCls}>{data.title}</p>
                  }
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Email</label>
                  {editMode
                    ? <input value={draft.email} onChange={e => setDraftField('email', e.target.value)} className={inputCls} />
                    : <p className={readCls}>{data.email}</p>
                  }
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-5">
              <label className="block text-xs font-medium text-muted mb-1.5">Bio</label>
              {editMode
                ? <textarea rows={5} value={draft.bio} onChange={e => setDraftField('bio', e.target.value)} className={`${inputCls} resize-none`} />
                : <p className="text-white/80 text-sm leading-relaxed whitespace-pre-line">{data.bio}</p>
              }
            </div>
          </div>

          {/* Social links */}
          <div className="bg-card border border-border rounded-xl p-6">
            <SectionHeader icon={MdLanguage} title="Social Links" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                // { field: 'linkedin',  icon: FaLinkedIn,           label: 'LinkedIn',  color: 'text-blue-400' },
                // { field: 'twitter',   icon: FaTwiter,            label: 'Twitter',   color: 'text-sky-400'  },
                { field: 'youtube',   icon: MdYoutubeSearchedFor, label: 'YouTube',   color: 'text-red-400'  },
                { field: 'email',     icon: MdEmail,              label: 'Email',     color: 'text-primary'  },
              ].map(({ field, icon: Icon, label, color }) => (
                <div key={field}>
                  <label className="block text-xs font-medium text-muted mb-1.5 flex items-center gap-1.5">
                    <Icon className={`${color} text-sm`} /> {label}
                  </label>
                  {editMode
                    ? <input value={draft[field]} onChange={e => setDraftField(field, e.target.value)} className={inputCls} placeholder={`${label} URL`} />
                    : <p className={`${readCls} text-xs font-mono text-muted truncate`}>{data[field] || '—'}</p>
                  }
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Milestones Tab ──────────────────────────────────────────────── */}
      {activeTab === 'milestones' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <SectionHeader icon={MdEmojiEvents} title="Timeline / Milestones" />
            {editMode && (
              <button
                onClick={addMilestone}
                className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 border border-primary/20 hover:border-primary/40 bg-primary/5 px-3 py-1.5 rounded-lg transition-all"
              >
                <MdAdd className="text-base" /> Add Milestone
              </button>
            )}
          </div>

          {editMode ? (
            <div className="space-y-3">
              {draft.milestones.map(m => (
                <MilestoneItem
                  key={m.id}
                  item={m}
                  onChange={updated => updateMilestone(m.id, updated)}
                  onDelete={() => deleteMilestone(m.id)}
                />
              ))}
              {draft.milestones.length === 0 && (
                <p className="text-center text-muted text-sm py-8">No milestones yet. Click "Add Milestone" to get started.</p>
              )}
            </div>
          ) : (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[88px] top-0 bottom-0 w-px bg-border" />
              <div className="space-y-6">
                {founder.milestones.map((m, idx) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="flex items-start gap-6"
                  >
                    <span className="text-xs font-mono font-bold text-primary bg-primary/10 border border-primary/20 rounded-lg px-2 py-1 w-20 text-center flex-shrink-0">
                      {m.year}
                    </span>
                    <div className="relative flex-1">
                      <div className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full bg-primary/20 border-2 border-primary" />
                      <h3 className="font-heading font-semibold text-white text-sm">{m.title}</h3>
                      <p className="text-muted text-xs mt-1 leading-relaxed">{m.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* ── Press Tab ───────────────────────────────────────────────────── */}
      {activeTab === 'press' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <SectionHeader icon={MdNewspaper} title="Press & Media Features" />
            {editMode && (
              <button
                onClick={addPress}
                className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 border border-primary/20 hover:border-primary/40 bg-primary/5 px-3 py-1.5 rounded-lg transition-all"
              >
                <MdAdd className="text-base" /> Add Feature
              </button>
            )}
          </div>

          {editMode ? (
            <div className="space-y-3">
              {draft.pressFeatures.map(p => (
                <PressItem
                  key={p.id}
                  item={p}
                  onChange={updated => updatePress(p.id, updated)}
                  onDelete={() => deletePress(p.id)}
                />
              ))}
              {draft.pressFeatures.length === 0 && (
                <p className="text-center text-muted text-sm py-8">No press features yet.</p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {founder.pressFeatures.map((p, idx) => (
                <motion.a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex items-start gap-4 p-4 bg-darker border border-border rounded-xl hover:border-primary/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <MdNewspaper className="text-primary text-lg" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm truncate group-hover:text-primary transition-colors">{p.headline}</p>
                    <p className="text-muted text-xs mt-0.5">{p.publication} · {p.year}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* ── Quick Facts Tab ──────────────────────────────────────────────── */}
      {activeTab === 'facts' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <SectionHeader icon={MdLightbulb} title="Quick Facts" />
            {editMode && (
              <button
                onClick={addFact}
                className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 border border-primary/20 hover:border-primary/40 bg-primary/5 px-3 py-1.5 rounded-lg transition-all"
              >
                <MdAdd className="text-base" /> Add Fact
              </button>
            )}
          </div>

          {editMode ? (
            <div className="space-y-3">
              {draft.quickFacts.map(f => (
                <FactItem
                  key={f.id}
                  item={f}
                  onChange={updated => updateFact(f.id, updated)}
                  onDelete={() => deleteFact(f.id)}
                />
              ))}
              {draft.quickFacts.length === 0 && (
                <p className="text-center text-muted text-sm py-8">No quick facts yet.</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {founder.quickFacts.map((f, idx) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-darker border border-border rounded-xl p-4 text-center"
                >
                  <p className="font-heading font-bold text-primary text-2xl">{f.value}</p>
                  <p className="text-muted text-xs mt-1">{f.label}</p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {toast && (
          <Toast message={toast} onClose={() => setToast(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}