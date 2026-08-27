// client/src/pages/admin/pages/AdminSettings.jsx

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdSettings, MdSave, MdClose, MdCheckCircle,
  MdLanguage, MdMail, MdWhatsapp, MdAdd, MdDelete,
  MdYoutubeSearchedFor, MdPodcasts, MdLink, MdRefresh
} from 'react-icons/md'
import {
  adminFetchSettings,
  adminUpdateSettings,
} from '@store/slices/settingsSlice'

// ─── Helpers (outside component) ─────────────────────────────────────────────

function inputCls() {
  return 'w-full bg-darker border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all'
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
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100"><MdClose className="text-base" /></button>
    </motion.div>
  )
}

function SectionCard({ title, icon: Icon, children }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Icon className="text-primary text-base" />
        </div>
        <h2 className="font-heading font-semibold text-white text-sm">{title}</h2>
      </div>
      {children}
    </div>
  )
}

const SOCIAL_FIELDS = [
  { key: 'youtube',   label: 'YouTube',   color: 'text-red-400'   },
  { key: 'instagram', label: 'Instagram', color: 'text-pink-400'  },
  { key: 'twitter',   label: 'Twitter',   color: 'text-sky-400'   },
  { key: 'linkedin',  label: 'LinkedIn',  color: 'text-blue-400'  },
  { key: 'facebook',  label: 'Facebook',  color: 'text-blue-500'  },
  { key: 'spotify',   label: 'Spotify',   color: 'text-green-400' },
]

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminSettings() {
  const dispatch = useDispatch()
  const { data: settings, saving, saveError } = useSelector(s => s.settings)

  const [draft, setDraft]         = useState(null)
  const [isDirty, setIsDirty]     = useState(false)
  const [toast, setToast]         = useState(null)
  const [newPlatform, setNewPlatform] = useState({ platform: '', url: '', icon: '🎙️' })

  useEffect(() => {
    dispatch(adminFetchSettings())
  }, [dispatch])

  // Sync draft when settings load
  useEffect(() => {
    if (settings && !isDirty) {
      setDraft(JSON.parse(JSON.stringify(settings)))
    }
  }, [settings])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const set = (path, value) => {
    setDraft(prev => {
      if (!prev) return prev
      const next = { ...prev }
      if (path.includes('.')) {
        const [parent, child] = path.split('.')
        next[parent] = { ...next[parent], [child]: value }
      } else {
        next[path] = value
      }
      return next
    })
    setIsDirty(true)
  }

  const handleSave = async () => {
    try {
      await dispatch(adminUpdateSettings(draft)).unwrap()
      setIsDirty(false)
      showToast('Settings saved successfully.')
    } catch (err) {
      showToast(err || 'Failed to save settings.', 'error')
    }
  }

  const handleDiscard = () => {
    setDraft(JSON.parse(JSON.stringify(settings)))
    setIsDirty(false)
  }

  const addPlatform = () => {
    if (!newPlatform.platform.trim() || !newPlatform.url.trim()) return
    set('listenOn', [...(draft?.listenOn || []), { ...newPlatform, _id: Date.now().toString() }])
    setNewPlatform({ platform: '', url: '', icon: '🎙️' })
  }

  const removePlatform = (idx) => {
    set('listenOn', (draft?.listenOn || []).filter((_, i) => i !== idx))
  }

  const ic = inputCls()

  const Field = ({ label, children }) => (
    <div>
      <label className="block text-xs font-medium text-white/70 mb-1.5">{label}</label>
      {children}
    </div>
  )

  if (!draft) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading settings…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-3xl">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Site Settings</h1>
          <p className="text-muted text-sm mt-0.5">Manage global site configuration</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(adminFetchSettings())}
            className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all"
            title="Refresh"
          >
            <MdRefresh className="text-lg" />
          </button>
          {isDirty && (
            <button onClick={handleDiscard} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all">
              <MdClose className="text-base" /> Discard
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={!isDirty || saving}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-dark font-semibold font-heading text-sm px-4 py-2 rounded-lg transition-all"
          >
            {saving
              ? <><span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" /> Saving…</>
              : <><MdSave className="text-base" /> Save Settings</>
            }
          </button>
        </div>
      </div>

      {/* Unsaved banner */}
      <AnimatePresence>
        {isDirty && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3 bg-yellow-400/5 border border-yellow-400/20 rounded-xl px-4 py-3 text-sm text-yellow-400"
          >
            <MdSettings className="text-base flex-shrink-0" />
            You have unsaved changes. Click Save Settings to apply them.
          </motion.div>
        )}
      </AnimatePresence>

      {saveError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">{saveError}</div>
      )}

      {/* General */}
      <SectionCard title="General Information" icon={MdSettings}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Site Name">
            <input value={draft.siteName || ''} onChange={e => set('siteName', e.target.value)} className={ic} />
          </Field>
          <Field label="Site URL">
            <input value={draft.siteUrl || ''} onChange={e => set('siteUrl', e.target.value)} placeholder="https://indiapodcasts.in" className={ic} />
          </Field>
          <Field label="Hero Video ID (YouTube)">
            <input value={draft.heroVideoId || ''} onChange={e => set('heroVideoId', e.target.value)} placeholder="YouTube video ID" className={ic} />
          </Field>
          <Field label="Google Analytics ID">
            <input value={draft.googleAnalyticsId || ''} onChange={e => set('googleAnalyticsId', e.target.value)} placeholder="G-XXXXXXXXXX" className={ic} />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Site Description">
              <textarea rows={3} value={draft.siteDescription || ''} onChange={e => set('siteDescription', e.target.value)} className={`${ic} resize-none`} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Meta Keywords (comma separated)">
              <input value={draft.metaKeywords || ''} onChange={e => set('metaKeywords', e.target.value)} placeholder="podcast, india, business..." className={ic} />
            </Field>
          </div>
        </div>
      </SectionCard>

      {/* Contact */}
      <SectionCard title="Contact Information" icon={MdMail}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Contact Email">
            <div className="relative">
              <MdMail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
              <input type="email" value={draft.contactEmail || ''} onChange={e => set('contactEmail', e.target.value)} className={`${ic} pl-9`} />
            </div>
          </Field>
          <Field label="WhatsApp Number">
            <div className="relative">
              <MdWhatsapp className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400 text-lg pointer-events-none" />
              <input value={draft.whatsappNumber || ''} onChange={e => set('whatsappNumber', e.target.value)} placeholder="+919876543210" className={`${ic} pl-9`} />
            </div>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Address">
              <input value={draft.address || ''} onChange={e => set('address', e.target.value)} placeholder="Kolkata, India" className={ic} />
            </Field>
          </div>
        </div>
      </SectionCard>

      {/* Social */}
      <SectionCard title="Social Media Links" icon={MdLanguage}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SOCIAL_FIELDS.map(({ key, label, color }) => (
            <Field key={key} label={label}>
              <div className="relative">
                <MdLink className={`absolute left-3 top-1/2 -translate-y-1/2 ${color} text-lg pointer-events-none`} />
                <input
                  value={draft.socialLinks?.[key] || ''}
                  onChange={e => set(`socialLinks.${key}`, e.target.value)}
                  placeholder="https://..."
                  className={`${ic} pl-9`}
                />
              </div>
            </Field>
          ))}
        </div>
      </SectionCard>

      {/* Listen On */}
      <SectionCard title="Listen On Platforms" icon={MdPodcasts}>
        <div className="space-y-2">
          {(draft.listenOn || []).map((platform, idx) => (
            <div key={platform._id || idx} className="flex items-center gap-3 bg-darker border border-border rounded-lg px-3 py-2.5">
              <span className="text-xl flex-shrink-0">{platform.icon}</span>
              <span className="text-sm text-white font-medium w-32 flex-shrink-0">{platform.platform}</span>
              <span className="text-xs text-muted font-mono truncate flex-1">{platform.url}</span>
              <button onClick={() => removePlatform(idx)} className="p-1 text-muted hover:text-red-400 transition-colors flex-shrink-0">
                <MdDelete className="text-base" />
              </button>
            </div>
          ))}
        </div>

        {/* Add new */}
        <div className="mt-4 p-4 bg-darker border border-dashed border-border rounded-xl space-y-3">
          <p className="text-xs text-muted font-medium">Add New Platform</p>
          <div className="grid grid-cols-3 gap-2">
            <input value={newPlatform.icon} onChange={e => setNewPlatform(p => ({ ...p, icon: e.target.value }))} placeholder="Icon" maxLength={2} className={`${ic} text-center text-lg`} />
            <input value={newPlatform.platform} onChange={e => setNewPlatform(p => ({ ...p, platform: e.target.value }))} placeholder="Platform name" className={ic} />
            <input value={newPlatform.url} onChange={e => setNewPlatform(p => ({ ...p, url: e.target.value }))} placeholder="URL" className={ic} />
          </div>
          <button
            onClick={addPlatform}
            disabled={!newPlatform.platform.trim() || !newPlatform.url.trim()}
            className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 border border-primary/20 hover:border-primary/40 bg-primary/5 px-3 py-1.5 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <MdAdd className="text-base" /> Add Platform
          </button>
        </div>
      </SectionCard>

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}