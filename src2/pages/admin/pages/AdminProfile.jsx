// client/src/pages/admin/pages/AdminProfile.jsx

import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdPerson, MdSave, MdClose, MdCheckCircle,
  MdLock, MdVisibility, MdVisibilityOff,
  MdShield, MdWarning
} from 'react-icons/md'
import { useAdminAuth } from '../auth/AdminAuthContext'
import api from '@utils/api'

// ─── Helpers (outside component) ─────────────────────────────────────────────

function inputCls(hasError) {
  return `w-full bg-darker border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:ring-1 transition-all ${
    hasError
      ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20'
      : 'border-border focus:border-primary/60 focus:ring-primary/20'
  }`
}

const ROLE_META = {
  superadmin: { cls: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20', label: 'Super Admin' },
  editor:     { cls: 'bg-blue-400/10   text-blue-400   border-blue-400/20',   label: 'Editor'      },
  moderator:  { cls: 'bg-purple-400/10 text-purple-400 border-purple-400/20', label: 'Moderator'   },
  viewer:     { cls: 'bg-gray-400/10   text-gray-400   border-gray-400/20',   label: 'Viewer'      },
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
      {type === 'success' ? <MdCheckCircle className="text-base" /> : <MdWarning className="text-base" />}
      {message}
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100"><MdClose className="text-base" /></button>
    </motion.div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminProfile() {
  const { user, logout } = useAdminAuth()

  const [profile, setProfile]           = useState({ name: user?.name || '', email: user?.email || '' })
  const [profileDirty, setProfileDirty] = useState(false)
  const [savingProfile, setSavingProfile] = useState(false)

  const [passwords, setPasswords] = useState({ current: '', newPw: '', confirm: '' })
  const [showPw, setShowPw]       = useState({ current: false, new: false, confirm: false })
  const [pwErrors, setPwErrors]   = useState({})
  const [savingPw, setSavingPw]   = useState(false)

  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // ── Profile save - calls PUT /api/auth/update-profile ───────────────────
  const handleSaveProfile = async e => {
    e.preventDefault()
    if (!profile.name.trim()) return
    setSavingProfile(true)
    try {
      await api.put('/auth/update-profile', { name: profile.name, email: profile.email })
      setProfileDirty(false)
      showToast('Profile updated successfully.')
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update profile.', 'error')
    } finally {
      setSavingProfile(false)
    }
  }

  // ── Password change - calls PUT /api/auth/change-password ───────────────
  const handleChangePassword = async e => {
    e.preventDefault()
    const errs = {}
    if (!passwords.current.trim())            errs.current = 'Current password is required'
    if (passwords.newPw.length < 6)           errs.newPw   = 'New password must be at least 6 characters'
    if (passwords.newPw !== passwords.confirm) errs.confirm = 'Passwords do not match'
    setPwErrors(errs)
    if (Object.keys(errs).length > 0) return

    setSavingPw(true)
    try {
      await api.put('/auth/change-password', {
        currentPassword: passwords.current,
        newPassword:     passwords.newPw,
      })
      setPasswords({ current: '', newPw: '', confirm: '' })
      showToast('Password changed successfully.')
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to change password.', 'error')
    } finally {
      setSavingPw(false)
    }
  }

  const togglePw = (field) => setShowPw(p => ({ ...p, [field]: !p[field] }))
  const { cls: roleCls, label: roleLabel } = ROLE_META[user?.role] || ROLE_META.viewer

  return (
    <div className="space-y-6 max-w-2xl">

      <div>
        <h1 className="font-heading font-bold text-white text-xl">My Profile</h1>
        <p className="text-muted text-sm mt-0.5">Manage your account details and security</p>
      </div>

      {/* Profile card */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-6">

        {/* Avatar */}
        <div className="flex items-center gap-5 pb-6 border-b border-border">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 border-2 border-primary/30 flex items-center justify-center flex-shrink-0">
            <span className="text-primary font-bold font-heading text-3xl">
              {user?.name?.charAt(0) || 'A'}
            </span>
          </div>
          <div>
            <h2 className="font-heading font-bold text-white text-lg">{user?.name}</h2>
            <p className="text-muted text-sm mt-0.5">{user?.email || 'No email on file'}</p>
            <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border mt-2 ${roleCls}`}>
              <MdShield className="text-xs" />{roleLabel}
            </span>
          </div>
        </div>

        {/* Edit profile */}
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <MdPerson className="text-primary text-lg" />
            <h3 className="font-heading font-semibold text-white text-sm">Personal Information</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white/70 mb-1.5">Full Name</label>
              <input
                value={profile.name}
                onChange={e => { setProfile(p => ({ ...p, name: e.target.value })); setProfileDirty(true) }}
                placeholder="Your full name"
                className={inputCls(false)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white/70 mb-1.5">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={e => { setProfile(p => ({ ...p, email: e.target.value })); setProfileDirty(true) }}
                placeholder="your@email.com"
                className={inputCls(false)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/70 mb-1.5">Role</label>
            <div className="flex items-center gap-2 bg-darker border border-border rounded-lg px-3 py-2.5">
              <MdShield className={`text-lg ${roleCls.split(' ')[1]}`} />
              <span className="text-sm text-white/70 capitalize">{roleLabel}</span>
              <span className="text-xs text-muted ml-auto">Contact superadmin to change role</span>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={!profileDirty || savingProfile}
              className="flex items-center gap-2 px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {savingProfile
                ? <><span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" /> Saving…</>
                : <><MdSave className="text-base" /> Save Profile</>
              }
            </button>
          </div>
        </form>
      </div>

      {/* Change password */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-border">
          <MdLock className="text-primary text-lg" />
          <h3 className="font-heading font-semibold text-white text-sm">Change Password</h3>
        </div>

        <form onSubmit={handleChangePassword} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/70 mb-1.5">Current Password</label>
            <div className="relative">
              <input
                type={showPw.current ? 'text' : 'password'}
                value={passwords.current}
                onChange={e => { setPasswords(p => ({ ...p, current: e.target.value })); setPwErrors(e2 => ({ ...e2, current: '' })) }}
                placeholder="Enter current password"
                className={`${inputCls(pwErrors.current)} pr-10`}
              />
              <button type="button" onClick={() => togglePw('current')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors">
                {showPw.current ? <MdVisibilityOff className="text-lg" /> : <MdVisibility className="text-lg" />}
              </button>
            </div>
            {pwErrors.current && <p className="text-red-400 text-xs mt-1">{pwErrors.current}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white/70 mb-1.5">New Password</label>
              <div className="relative">
                <input
                  type={showPw.new ? 'text' : 'password'}
                  value={passwords.newPw}
                  onChange={e => { setPasswords(p => ({ ...p, newPw: e.target.value })); setPwErrors(e2 => ({ ...e2, newPw: '' })) }}
                  placeholder="Min 6 characters"
                  className={`${inputCls(pwErrors.newPw)} pr-10`}
                />
                <button type="button" onClick={() => togglePw('new')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors">
                  {showPw.new ? <MdVisibilityOff className="text-lg" /> : <MdVisibility className="text-lg" />}
                </button>
              </div>
              {pwErrors.newPw && <p className="text-red-400 text-xs mt-1">{pwErrors.newPw}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-white/70 mb-1.5">Confirm Password</label>
              <div className="relative">
                <input
                  type={showPw.confirm ? 'text' : 'password'}
                  value={passwords.confirm}
                  onChange={e => { setPasswords(p => ({ ...p, confirm: e.target.value })); setPwErrors(e2 => ({ ...e2, confirm: '' })) }}
                  placeholder="Repeat new password"
                  className={`${inputCls(pwErrors.confirm)} pr-10`}
                />
                <button type="button" onClick={() => togglePw('confirm')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors">
                  {showPw.confirm ? <MdVisibilityOff className="text-lg" /> : <MdVisibility className="text-lg" />}
                </button>
              </div>
              {pwErrors.confirm && <p className="text-red-400 text-xs mt-1">{pwErrors.confirm}</p>}
            </div>
          </div>

          {/* Password strength */}
          {passwords.newPw && (
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className={`flex-1 h-1 rounded-full transition-all ${
                    passwords.newPw.length >= i * 3
                      ? passwords.newPw.length >= 12 ? 'bg-green-400'
                        : passwords.newPw.length >= 8 ? 'bg-yellow-400'
                        : 'bg-red-400'
                      : 'bg-border'
                  }`}
                />
              ))}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingPw}
              className="flex items-center gap-2 px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {savingPw
                ? <><span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" /> Updating…</>
                : <><MdLock className="text-base" /> Change Password</>
              }
            </button>
          </div>
        </form>
      </div>

      {/* Danger zone */}
      <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6 space-y-3">
        <div className="flex items-center gap-2">
          <MdWarning className="text-red-400 text-lg" />
          <h3 className="font-heading font-semibold text-red-400 text-sm">Danger Zone</h3>
        </div>
        <p className="text-muted text-sm">Signing out will end your session and redirect you to the login page.</p>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-medium"
        >
          Sign Out
        </button>
      </div>

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}