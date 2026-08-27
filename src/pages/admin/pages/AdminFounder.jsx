// client/src/pages/admin/pages/AdminFounder.jsx

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdPerson, MdSave, MdClose, MdAdd, MdDelete,
   MdLanguage, MdEmail,
  MdYoutubeSearchedFor, MdEmojiEvents, MdNewspaper,
  MdLightbulb, MdCheckCircle, MdEdit, MdRefresh
} from 'react-icons/md'
import {FaLinkedin, FaTwitter} from 'react-icons/fa'
import {
  fetchFounder,
  adminUpdateFounder,
  adminAddMilestone,
  adminDeleteMilestone,
} from '@store/slices/founderSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

function inputCls(hasError) {
  return `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all ${
    hasError
      ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20'
      : 'border-border focus:border-primary/60 focus:ring-primary/20'
  }`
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
      {type === 'success' ? <MdCheckCircle className="text-base" /> : <MdClose className="text-base" />}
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

function SectionHeader({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
        <Icon className="text-primary text-base" />
      </div>
      <h2 className="font-heading font-semibold text-white text-base">{title}</h2>
    </div>
  )
}

// ─── Inline item editors ──────────────────────────────────────────────────────

function MilestoneItem({ item, onChange, onDelete }) {
  return (
    <div className="bg-darker border border-border rounded-xl p-4 space-y-3">
      <div className="flex items-start gap-2">
        <div className="grid grid-cols-3 gap-3 flex-1">
          <input
            value={item.year}
            onChange={e => onChange({ ...item, year: e.target.value })}
            placeholder="Year"
            className={inputCls(false)}
          />
          <input
            value={item.title}
            onChange={e => onChange({ ...item, title: e.target.value })}
            placeholder="Milestone title"
            className={`${inputCls(false)} col-span-2`}
          />
        </div>
        <button onClick={onDelete} className="p-1.5 text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all flex-shrink-0 mt-0.5">
          <MdDelete className="text-base" />
        </button>
      </div>
      <textarea
        rows={2}
        value={item.description}
        onChange={e => onChange({ ...item, description: e.target.value })}
        placeholder="Description..."
        className={`${inputCls(false)} resize-none`}
      />
      <div className="flex items-center gap-2">
        <label className="text-xs text-muted">Color:</label>
        <input
          type="color"
          value={item.color || '#F5C518'}
          onChange={e => onChange({ ...item, color: e.target.value })}
          className="w-7 h-7 rounded cursor-pointer border border-border bg-transparent"
        />
        <span className="text-xs text-muted font-mono">{item.color || '#F5C518'}</span>
      </div>
    </div>
  )
}

function PressItem({ item, onChange, onDelete }) {
  return (
    <div className="bg-darker border border-border rounded-xl p-4 space-y-3">
      <div className="flex items-start gap-2">
        <div className="grid grid-cols-3 gap-3 flex-1">
          <input
            value={item.outlet || item.publication || ''}
            onChange={e => onChange({ ...item, outlet: e.target.value })}
            placeholder="Publication"
            className={inputCls(false)}
          />
          <input
            value={item.year}
            onChange={e => onChange({ ...item, year: e.target.value })}
            placeholder="Year"
            className={inputCls(false)}
          />
          <input
            value={item.url}
            onChange={e => onChange({ ...item, url: e.target.value })}
            placeholder="Article URL"
            className={inputCls(false)}
          />
        </div>
        <button onClick={onDelete} className="p-1.5 text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all flex-shrink-0 mt-0.5">
          <MdDelete className="text-base" />
        </button>
      </div>
      <input
        value={item.quote || item.headline || ''}
        onChange={e => onChange({ ...item, quote: e.target.value })}
        placeholder="Quote or headline"
        className={inputCls(false)}
      />
    </div>
  )
}

function FactItem({ item, onChange, onDelete }) {
  return (
    <div className="bg-darker border border-border rounded-xl p-3 flex items-center gap-3">
      <input
        value={item.label}
        onChange={e => onChange({ ...item, label: e.target.value })}
        placeholder="Label (e.g. Episodes)"
        className={inputCls(false)}
      />
      <input
        value={item.value}
        onChange={e => onChange({ ...item, value: e.target.value })}
        placeholder="Value (e.g. 200+)"
        className={`${inputCls(false)} max-w-[120px]`}
      />
      <button onClick={onDelete} className="p-1.5 text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all flex-shrink-0">
        <MdDelete className="text-base" />
      </button>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const TABS = [
  { id: 'profile',    label: 'Profile',     icon: MdPerson      },
  { id: 'milestones', label: 'Timeline',    icon: MdEmojiEvents },
  { id: 'press',      label: 'Press',       icon: MdNewspaper   },
  { id: 'facts',      label: 'Quick Facts', icon: MdLightbulb   },
]

export default function AdminFounder() {
  const dispatch = useDispatch()
  const { data: founder, loading, saving, saveError } = useSelector(s => s.founder)

  const [editMode, setEditMode]   = useState(false)
  const [draft, setDraft]         = useState(null)
  const [activeTab, setActiveTab] = useState('profile')
  const [toast, setToast]         = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null) // milestone _id

  useEffect(() => {
    dispatch(fetchFounder())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleEdit = () => {
    // Deep clone to avoid mutating redux state
    setDraft(JSON.parse(JSON.stringify(founder)))
    setEditMode(true)
  }

  const handleCancel = () => {
    setDraft(null)
    setEditMode(false)
  }

  const handleSave = async () => {
    try {
      // Extract photo URL if object
      const payload = {
        ...draft,
        photo: typeof draft.photo === 'object' ? draft.photo?.url || '' : draft.photo,
      }
      await dispatch(adminUpdateFounder(payload)).unwrap()
      setEditMode(false)
      setDraft(null)
      showToast('Founder profile saved successfully.')
    } catch (err) {
      showToast(err || 'Failed to save.', 'error')
    }
  }

  const setDraftField = (field, value) =>
    setDraft(prev => ({ ...prev, [field]: value }))

  // ── Milestone handlers ──────────────────────────────────────────────────────
  const handleAddMilestone = async () => {
    const newM = { year: new Date().getFullYear().toString(), title: 'New Milestone', description: '', color: '#F5C518' }
    try {
      await dispatch(adminAddMilestone(newM)).unwrap()
      showToast('Milestone added.')
      // Refresh to get updated data with _id
      dispatch(fetchFounder())
    } catch (err) {
      showToast(err || 'Failed to add milestone.', 'error')
    }
  }

  const handleDeleteMilestone = async (milestoneId) => {
    try {
      await dispatch(adminDeleteMilestone(milestoneId)).unwrap()
      showToast('Milestone deleted.', 'error')
      setConfirmDelete(null)
      dispatch(fetchFounder())
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    }
  }

  // Update milestone in draft
  const updateDraftMilestone = (idx, updated) => {
    const milestones = [...draft.milestones]
    milestones[idx]  = updated
    setDraft(prev => ({ ...prev, milestones }))
  }

  const updateDraftPress = (idx, updated) => {
    const pressFeatures = [...draft.pressFeatures]
    pressFeatures[idx]  = updated
    setDraft(prev => ({ ...prev, pressFeatures }))
  }

  const addDraftPress = () => {
    setDraft(prev => ({
      ...prev,
      pressFeatures: [...(prev.pressFeatures || []), { outlet: '', quote: '', url: '', year: '' }]
    }))
  }

  const removeDraftPress = (idx) => {
    setDraft(prev => ({
      ...prev,
      pressFeatures: prev.pressFeatures.filter((_, i) => i !== idx)
    }))
  }

  const updateDraftFact = (idx, updated) => {
    const quickFacts = [...draft.quickFacts]
    quickFacts[idx]  = updated
    setDraft(prev => ({ ...prev, quickFacts }))
  }

  const addDraftFact = () => {
    setDraft(prev => ({
      ...prev,
      quickFacts: [...(prev.quickFacts || []), { label: '', value: '' }]
    }))
  }

  const removeDraftFact = (idx) => {
    setDraft(prev => ({
      ...prev,
      quickFacts: prev.quickFacts.filter((_, i) => i !== idx)
    }))
  }

  // ── Render data - use draft when editing, founder otherwise ────────────────
  const data = editMode && draft ? draft : founder

  const photoUrl = typeof data?.photo === 'object' ? data?.photo?.url : data?.photo

  if (loading && !founder?.name) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading founder profile…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-4xl">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Founder Profile</h1>
          <p className="text-muted text-sm mt-0.5">Manage the founder page content</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(fetchFounder())}
            className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
            title="Refresh"
          >
            <MdRefresh className="text-lg" />
          </button>
          {editMode ? (
            <>
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all"
              >
                <MdClose className="text-base" /> Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-60 text-dark font-semibold font-heading text-sm px-4 py-2 rounded-lg transition-all"
              >
                {saving
                  ? <><span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" /> Saving…</>
                  : <><MdSave className="text-base" /> Save Changes</>
                }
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

      {/* Edit mode banner */}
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

      {saveError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">
          {saveError}
        </div>
      )}

      {/* ── Tabs ────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-1 bg-darker border border-border rounded-xl p-1">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
              ${activeTab === tab.id
                ? 'bg-card text-white shadow-sm border border-border'
                : 'text-muted hover:text-white'}`}
          >
            <tab.icon className="text-base hidden sm:block" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ── Profile Tab ─────────────────────────────────────────────────── */}
      {activeTab === 'profile' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <SectionHeader icon={MdPerson} title="Basic Information" />

            <div className="flex flex-col sm:flex-row gap-6">
              {/* Avatar */}
              <div className="flex flex-col items-center gap-3 flex-shrink-0">
                <div className="w-24 h-24 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden">
                  {photoUrl
                    ? <img src={photoUrl} alt={data?.name} className="w-full h-full object-cover" onError={e => e.target.style.display='none'} />
                    : <span className="text-primary font-bold font-heading text-3xl">{data?.name?.charAt(0)}</span>
                  }
                </div>
                {editMode && (
                  <input
                    value={typeof draft?.photo === 'object' ? draft?.photo?.url || '' : draft?.photo || ''}
                    onChange={e => setDraftField('photo', e.target.value)}
                    placeholder="Photo URL"
                    className="text-xs bg-darker border border-border rounded-lg px-2 py-1.5 text-white placeholder-muted focus:outline-none focus:border-primary/60 w-36 text-center"
                  />
                )}
              </div>

              {/* Info fields */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { field: 'name',  label: 'Full Name'  },
                  { field: 'title', label: 'Title'      },
                  { field: 'email', label: 'Email'      },
                ].map(({ field, label }) => (
                  <div key={field}>
                    <label className="block text-xs font-medium text-muted mb-1.5">{label}</label>
                    {editMode
                      ? <input value={draft?.[field] || ''} onChange={e => setDraftField(field, e.target.value)} className={inputCls(false)} />
                      : <p className="text-sm text-white py-1">{data?.[field] || '-'}</p>
                    }
                  </div>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div className="mt-5">
              <label className="block text-xs font-medium text-muted mb-1.5">Bio</label>
              {editMode
                ? <textarea rows={5} value={draft?.bio || ''} onChange={e => setDraftField('bio', e.target.value)} className={`${inputCls(false)} resize-none`} />
                : <p className="text-white/80 text-sm leading-relaxed whitespace-pre-line">{data?.bio}</p>
              }
            </div>
          </div>

          {/* Social links */}
          <div className="bg-card border border-border rounded-xl p-6">
            <SectionHeader icon={MdLanguage} title="Social Links" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { field: 'linkedin',  icon: FaLinkedin,           label: 'LinkedIn',  color: 'text-blue-400' },
                { field: 'twitter',   icon: FaTwitter,            label: 'Twitter',   color: 'text-sky-400'  },
                { field: 'youtube',   icon: MdYoutubeSearchedFor, label: 'YouTube',   color: 'text-red-400'  },
                { field: 'instagram', icon: MdLanguage,           label: 'Instagram', color: 'text-pink-400' },
              ].map(({ field, icon: Icon, label, color }) => (
                <div key={field}>
                  <label className="block text-xs font-medium text-muted mb-1.5 flex items-center gap-1.5">
                    <Icon className={`${color} text-sm`} /> {label}
                  </label>
                  {editMode
                    ? <input value={draft?.[field] || ''} onChange={e => setDraftField(field, e.target.value)} placeholder={`${label} URL`} className={inputCls(false)} />
                    : <p className="text-xs font-mono text-muted truncate py-1">{data?.[field] || '-'}</p>
                  }
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Milestones Tab ──────────────────────────────────────────────── */}
      {activeTab === 'milestones' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <SectionHeader icon={MdEmojiEvents} title="Timeline / Milestones" />
            <button
              onClick={handleAddMilestone}
              className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 border border-primary/20 hover:border-primary/40 bg-primary/5 px-3 py-1.5 rounded-lg transition-all"
            >
              <MdAdd className="text-base" /> Add Milestone
            </button>
          </div>

          {editMode && draft ? (
            <div className="space-y-3">
              {(draft.milestones || []).map((m, idx) => (
                <MilestoneItem
                  key={m._id || idx}
                  item={m}
                  onChange={updated => updateDraftMilestone(idx, updated)}
                  onDelete={() => setConfirmDelete(m._id)}
                />
              ))}
              {(!draft.milestones || draft.milestones.length === 0) && (
                <p className="text-center text-muted text-sm py-8">No milestones yet. Click "Add Milestone".</p>
              )}
            </div>
          ) : (
            <div className="relative">
              <div className="absolute left-[88px] top-0 bottom-0 w-px bg-border" />
              <div className="space-y-6">
                {(founder?.milestones || []).map((m, idx) => (
                  <motion.div
                    key={m._id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="flex items-start gap-6 group"
                  >
                    <span
                      className="text-xs font-mono font-bold rounded-lg px-2 py-1 w-20 text-center flex-shrink-0"
                      style={{ backgroundColor: (m.color || '#F5C518') + '20', color: m.color || '#F5C518', border: `1px solid ${(m.color || '#F5C518')}40` }}
                    >
                      {m.year}
                    </span>
                    <div className="relative flex-1">
                      <div className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full border-2" style={{ backgroundColor: (m.color || '#F5C518') + '30', borderColor: m.color || '#F5C518' }} />
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-heading font-semibold text-white text-sm">{m.title}</h3>
                          <p className="text-muted text-xs mt-1 leading-relaxed">{m.description}</p>
                        </div>
                        <button
                          onClick={() => setConfirmDelete(m._id)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-muted hover:text-red-400 transition-all flex-shrink-0"
                        >
                          <MdDelete className="text-sm" />
                        </button>
                      </div>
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
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <SectionHeader icon={MdNewspaper} title="Press & Media Features" />
            {editMode && (
              <button onClick={addDraftPress} className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 border border-primary/20 hover:border-primary/40 bg-primary/5 px-3 py-1.5 rounded-lg transition-all">
                <MdAdd className="text-base" /> Add Feature
              </button>
            )}
          </div>

          {editMode && draft ? (
            <div className="space-y-3">
              {(draft.pressFeatures || []).map((p, idx) => (
                <PressItem
                  key={idx}
                  item={p}
                  onChange={updated => updateDraftPress(idx, updated)}
                  onDelete={() => removeDraftPress(idx)}
                />
              ))}
              {(!draft.pressFeatures || draft.pressFeatures.length === 0) && (
                <p className="text-center text-muted text-sm py-8">No press features yet.</p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {(founder?.pressFeatures || []).map((p, idx) => (
                <a
                  key={p._id || idx}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-4 p-4 bg-darker border border-border rounded-xl hover:border-primary/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <MdNewspaper className="text-primary text-lg" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm group-hover:text-primary transition-colors truncate">
                      {p.quote || p.headline}
                    </p>
                    <p className="text-muted text-xs mt-0.5">{p.outlet || p.publication} · {p.year}</p>
                  </div>
                </a>
              ))}
              {(!founder?.pressFeatures || founder.pressFeatures.length === 0) && (
                <p className="text-center text-muted text-sm py-8">No press features yet. Click Edit Profile to add.</p>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* ── Quick Facts Tab ──────────────────────────────────────────────── */}
      {activeTab === 'facts' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <SectionHeader icon={MdLightbulb} title="Quick Facts" />
            {editMode && (
              <button onClick={addDraftFact} className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 border border-primary/20 hover:border-primary/40 bg-primary/5 px-3 py-1.5 rounded-lg transition-all">
                <MdAdd className="text-base" /> Add Fact
              </button>
            )}
          </div>

          {editMode && draft ? (
            <div className="space-y-3">
              {(draft.quickFacts || []).map((f, idx) => (
                <FactItem
                  key={idx}
                  item={f}
                  onChange={updated => updateDraftFact(idx, updated)}
                  onDelete={() => removeDraftFact(idx)}
                />
              ))}
              {(!draft.quickFacts || draft.quickFacts.length === 0) && (
                <p className="text-center text-muted text-sm py-8">No quick facts yet.</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {(founder?.quickFacts || []).map((f, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-darker border border-border rounded-xl p-4 text-center"
                >
                  <p className="font-heading font-bold text-primary text-2xl">{f.value}</p>
                  <p className="text-muted text-xs mt-1">{f.label}</p>
                </motion.div>
              ))}
              {(!founder?.quickFacts || founder.quickFacts.length === 0) && (
                <p className="sm:col-span-3 text-center text-muted text-sm py-8">No quick facts yet. Click Edit Profile to add.</p>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {confirmDelete && (
          <ConfirmDialog
            message="Delete this milestone? This cannot be undone."
            onConfirm={() => handleDeleteMilestone(confirmDelete)}
            onCancel={() => setConfirmDelete(null)}
          />
        )}
        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}