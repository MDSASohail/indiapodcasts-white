// client/src/pages/admin/pages/AdminUsers.jsx

import { useState, useMemo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MdAdd, MdEdit, MdDelete, MdSearch, MdClose,
  MdManageAccounts, MdCheckCircle, MdCancel,
  MdVisibility, MdVisibilityOff, MdShield,
  MdFilterList, MdRefresh
} from 'react-icons/md'
import {
  adminFetchAllUsers,
  adminCreateUser,
  adminUpdateUser,
  adminDeleteUser,
} from '@store/slices/usersSlice'
import { useAdminAuth } from '../auth/AdminAuthContext'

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

const ROLES = ['superadmin', 'editor', 'moderator', 'viewer']

const ROLE_META = {
  superadmin: { cls: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20', label: 'Super Admin' },
  editor:     { cls: 'bg-blue-400/10   text-blue-400   border-blue-400/20',   label: 'Editor'      },
  moderator:  { cls: 'bg-purple-400/10 text-purple-400 border-purple-400/20', label: 'Moderator'   },
  viewer:     { cls: 'bg-gray-400/10   text-gray-400   border-gray-400/20',   label: 'Viewer'      },
}

const ROLE_PERMISSIONS = {
  superadmin: ['Full access to all features', 'Manage users and roles', 'Site settings', 'All content CRUD', 'Analytics'],
  editor:     ['Create and edit episodes, videos, shorts', 'Write and publish blog posts', 'Manage guests and team', 'Manage categories'],
  moderator:  ['Moderate comments', 'Manage contact messages', 'Review guest pitches', 'View subscribers'],
  viewer:     ['View analytics dashboard', 'Read-only access to all content'],
}

function RoleBadge({ role }) {
  const { cls, label } = ROLE_META[role] || ROLE_META.viewer
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${cls}`}>
      <MdShield className="text-xs" />{label}
    </span>
  )
}

function Avatar({ name }) {
  const initials = name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'U'
  return (
    <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
      <span className="text-primary font-bold font-heading text-xs">{initials}</span>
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

// ─── User Modal ───────────────────────────────────────────────────────────────

const EMPTY_FORM = { name: '', email: '', role: 'editor', password: '', isActive: true }

function UserModal({ user, onSave, onClose, saving }) {
  const isEdit = !!user?._id
  const [form, setForm]     = useState(() => {
    if (!user) return EMPTY_FORM
    return {
      name:     user.name     || '',
      email:    user.email    || '',
      role:     user.role     || 'editor',
      password: '',
      isActive: user.isActive ?? true,
    }
  })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())  e.name  = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    if (!isEdit && !form.password.trim()) e.password = 'Password is required'
    if (!isEdit && form.password.length < 6) e.password = 'Min 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    // Don't send password on update unless provided
    const payload = { ...form }
    if (isEdit && !payload.password) delete payload.password
    onSave(payload)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.96, y: 16  }}
        className="relative bg-card border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MdManageAccounts className="text-primary text-base" />
            </div>
            <h2 className="font-heading font-semibold text-white">
              {isEdit ? 'Edit User' : 'Add User'}
            </h2>
          </div>
          <button onClick={onClose} className="text-muted hover:text-white transition-colors p-1">
            <MdClose className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          {/* Preview */}
          <div className="flex items-center gap-4 p-4 bg-darker border border-border rounded-xl">
            <Avatar name={form.name || 'U'} />
            <div>
              <p className="text-white font-medium text-sm">{form.name || 'User Name'}</p>
              <RoleBadge role={form.role} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Name *" error={errors.name}>
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Sneha Kapoor" className={inputCls(errors.name)} />
            </Field>

            <Field label="Email *" error={errors.email}>
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="user@indiapodcasts.in" className={inputCls(errors.email)} />
            </Field>

            <Field label="Role" error={errors.role}>
              <select value={form.role} onChange={e => set('role', e.target.value)} className={inputCls(false)}>
                {ROLES.map(r => <option key={r} value={r}>{ROLE_META[r].label}</option>)}
              </select>
            </Field>

            <Field label={isEdit ? 'New Password (blank = keep)' : 'Password *'} error={errors.password}>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  placeholder={isEdit ? 'Leave blank to keep' : 'Min 6 characters'}
                  className={`${inputCls(errors.password)} pr-10`}
                />
                <button type="button" onClick={() => setShowPw(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors">
                  {showPw ? <MdVisibilityOff className="text-lg" /> : <MdVisibility className="text-lg" />}
                </button>
              </div>
            </Field>
          </div>

          {/* Role permissions */}
          <div className="bg-darker border border-border rounded-xl p-4">
            <p className="text-xs font-medium text-white/60 mb-2 flex items-center gap-1.5">
              <MdShield className="text-primary text-sm" />
              {ROLE_META[form.role]?.label} Permissions
            </p>
            <ul className="space-y-1">
              {ROLE_PERMISSIONS[form.role]?.map((perm, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted">
                  <MdCheckCircle className="text-green-400 text-sm flex-shrink-0 mt-0.5" />
                  {perm}
                </li>
              ))}
            </ul>
          </div>

          {/* Active toggle */}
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
            <span className="text-sm text-white/80 group-hover:text-white transition-colors">Active Account</span>
          </label>

          <div className="flex gap-3 justify-end pt-2 border-t border-border">
            <button type="button" onClick={onClose} className="px-5 py-2 text-sm rounded-lg border border-border text-muted hover:text-white transition-all">Cancel</button>
            <button type="submit" disabled={saving} className="px-5 py-2 text-sm rounded-lg bg-primary text-dark font-semibold font-heading hover:bg-primary/90 disabled:opacity-60 transition-all flex items-center gap-2">
              {saving && <span className="w-3 h-3 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />}
              {isEdit ? 'Save Changes' : 'Add User'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminUsers() {
  const dispatch = useDispatch()
  const { user: currentUser } = useAdminAuth()
  const { adminAll: users, adminLoading, adminError } = useSelector(s => s.users)

  const [search, setSearch]         = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [modal, setModal]           = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [toast, setToast]           = useState(null)
  const [saving, setSaving]         = useState(false)

  useEffect(() => {
    dispatch(adminFetchAllUsers())
  }, [dispatch])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = useMemo(() => {
    return users.filter(u => {
      const matchSearch = u.name?.toLowerCase().includes(search.toLowerCase()) ||
                          u.email?.toLowerCase().includes(search.toLowerCase())
      const matchRole   = filterRole === 'all' || u.role === filterRole
      return matchSearch && matchRole
    })
  }, [users, search, filterRole])

  const handleSave = async (form) => {
    setSaving(true)
    try {
      if (modal?._id) {
        await dispatch(adminUpdateUser({ id: modal._id, data: form })).unwrap()
        showToast('User updated successfully.')
      } else {
        await dispatch(adminCreateUser(form)).unwrap()
        showToast('User added successfully.')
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
      await dispatch(adminDeleteUser(deleteTarget._id)).unwrap()
      showToast('User deleted.', 'error')
    } catch (err) {
      showToast(err || 'Failed to delete.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleToggleActive = async (u) => {
    if (u._id === currentUser?.id) {
      showToast('You cannot deactivate your own account.', 'error')
      return
    }
    try {
      await dispatch(adminUpdateUser({ id: u._id, data: { isActive: !u.isActive } })).unwrap()
    } catch (err) {
      showToast(err || 'Failed to update.', 'error')
    }
  }

  if (adminLoading && users.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading users…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-[1400px]">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-white text-xl">Users</h1>
          <p className="text-muted text-sm mt-0.5">
            {users.length} total · {users.filter(u => u.isActive).length} active
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => dispatch(adminFetchAllUsers())} className="p-2.5 rounded-lg border border-border text-muted hover:text-white hover:border-white/30 transition-all" title="Refresh">
            <MdRefresh className="text-lg" />
          </button>
          <button onClick={() => setModal('add')} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-dark font-semibold font-heading text-sm px-4 py-2.5 rounded-lg transition-all">
            <MdAdd className="text-lg" /> Add User
          </button>
        </div>
      </div>

      {adminError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">{adminError}</div>
      )}

      {/* Role stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {ROLES.map(role => {
          const count  = users.filter(u => u.role === role).length
          const { cls, label } = ROLE_META[role]
          return (
            <button
              key={role}
              onClick={() => setFilterRole(filterRole === role ? 'all' : role)}
              className={`bg-card border rounded-xl px-4 py-3 flex items-center justify-between transition-all hover:opacity-80
                ${filterRole === role ? 'border-primary/40 bg-primary/5' : 'border-border'}`}
            >
              <span className="text-sm text-muted">{label}</span>
              <span className={`font-heading font-bold text-xl ${cls.split(' ')[1]}`}>{count}</span>
            </button>
          )
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email…" className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all" />
        </div>
        <div className="relative">
          <MdFilterList className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
          <select value={filterRole} onChange={e => setFilterRole(e.target.value)} className="bg-card border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-primary/60 appearance-none cursor-pointer">
            <option value="all">All Roles</option>
            {ROLES.map(r => <option key={r} value={r}>{ROLE_META[r].label}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-darker">
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">User</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Role</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Joined</th>
                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5">Status</th>
                <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-16 text-muted">
                      <MdManageAccounts className="text-4xl mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No users found.</p>
                    </td>
                  </tr>
                ) : (
                  filtered.map(user => (
                    <motion.tr
                      key={user._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`hover:bg-white/[0.02] transition-colors ${user._id === currentUser?.id ? 'bg-primary/[0.03]' : ''}`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar name={user.name} />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-white text-sm font-medium truncate">{user.name}</p>
                              {user._id === currentUser?.id && (
                                <span className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded font-medium flex-shrink-0">You</span>
                              )}
                            </div>
                            <p className="text-muted text-xs truncate">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <RoleBadge role={user.role} />
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <span className="text-xs text-muted">
                          {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => handleToggleActive(user)}
                          className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border transition-all
                            ${user.isActive
                              ? 'bg-green-400/10 text-green-400 border-green-400/20 hover:bg-green-400/20'
                              : 'bg-gray-400/10  text-gray-400  border-gray-400/20  hover:bg-gray-400/20'}`}
                        >
                          {user.isActive ? <><MdCheckCircle className="text-xs" /> Active</> : <><MdCancel className="text-xs" /> Inactive</>}
                        </button>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => setModal(user)}
                            className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-all"
                            title="Edit"
                          >
                            <MdEdit className="text-base" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(user)}
                            disabled={user._id === currentUser?.id}
                            className="p-1.5 rounded-md text-muted hover:text-red-400 hover:bg-red-400/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                            title="Delete"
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
      </div>

      <AnimatePresence>
        {modal && (
          <UserModal
            user={modal === 'add' ? null : modal}
            onSave={handleSave}
            onClose={() => setModal(null)}
            saving={saving}
          />
        )}
        {deleteTarget && (
          <ConfirmDialog
            message={`Delete "${deleteTarget.name}"? They will lose all access immediately.`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}