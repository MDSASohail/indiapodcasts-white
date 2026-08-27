// // client/src/pages/admin/auth/AdminAuthContext.jsx

// import { createContext, useContext, useState } from 'react'

// // ─── Dummy users for Phase 1 simulation ───────────────────────────────────────
// const DUMMY_USERS = [
//   { id: '1', name: 'Anku Goyal',   email: 'anku@indiapodcasts.in',      password: 'admin123',  role: 'superadmin' },
//   { id: '2', name: 'Ravi Editor',  email: 'editor@indiapodcasts.in',    password: 'editor123', role: 'editor'     },
//   { id: '3', name: 'Priya Mod',    email: 'mod@indiapodcasts.in',       password: 'mod123',    role: 'moderator'  },
//   { id: '4', name: 'Sam Viewer',   email: 'viewer@indiapodcasts.in',    password: 'view123',   role: 'viewer'     },
// ]

// // ─── Context ──────────────────────────────────────────────────────────────────
// const AdminAuthContext = createContext(null)

// export function AdminAuthProvider({ children }) {
//   const [user, setUser] = useState(() => {
//     try {
//       const stored = localStorage.getItem('admin_user')
//       return stored ? JSON.parse(stored) : null
//     } catch {
//       return null
//     }
//   })

//   const login = (email, password) => {
//     const found = DUMMY_USERS.find(
//       u => u.email === email && u.password === password
//     )
//     if (!found) {
//       return { success: false, message: 'Invalid email or password.' }
//     }
//     const { password: _pw, ...safeUser } = found
//     setUser(safeUser)
//     localStorage.setItem('admin_user', JSON.stringify(safeUser))
//     return { success: true, user: safeUser }
//   }

//   const logout = () => {
//     setUser(null)
//     localStorage.removeItem('admin_user')
//   }

//   const isAuthenticated = !!user

//   // Role helpers
//   const isSuperAdmin      = user?.role === 'superadmin'
//   const isEditorOrAbove   = ['superadmin', 'editor'].includes(user?.role)
//   const isModeratorOrAbove = ['superadmin', 'moderator'].includes(user?.role)
//   const hasRole = (...roles) => roles.includes(user?.role)

//   return (
//     <AdminAuthContext.Provider value={{
//       user,
//       isAuthenticated,
//       isSuperAdmin,
//       isEditorOrAbove,
//       isModeratorOrAbove,
//       hasRole,
//       login,
//       logout,
//     }}>
//       {children}
//     </AdminAuthContext.Provider>
//   )
// }

// // ─── Hook ─────────────────────────────────────────────────────────────────────
// export function useAdminAuth() {
//   const ctx = useContext(AdminAuthContext)
//   if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider')
//   return ctx
// }


// client/src/pages/admin/auth/AdminAuthContext.jsx
// Phase 2 - uses real Redux auth instead of dummy local state

import { createContext, useContext, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, logout as reduxLogout, fetchMe } from '@store/slices/authSlice'

const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const dispatch  = useDispatch()
  const { user, token, isAuthenticated, loading } = useSelector(s => s.auth)

  // On mount - if token exists but no user, fetch user
  useEffect(() => {
    const storedToken = localStorage.getItem('ip_token')
    if (storedToken && !user) {
      dispatch(fetchMe())
    }
  }, [])

  const login = async (email, password) => {
    const result = await dispatch(loginUser({ email, password }))
    if (loginUser.fulfilled.match(result)) {
      return { success: true, user: result.payload.user }
    } else {
      return { success: false, message: result.payload || 'Login failed.' }
    }
  }

  const logout = () => {
    dispatch(reduxLogout())
  }

  // Role helpers
  const isSuperAdmin       = user?.role === 'superadmin'
  const isEditorOrAbove    = ['superadmin', 'editor'].includes(user?.role)
  const isModeratorOrAbove = ['superadmin', 'moderator'].includes(user?.role)
  const hasRole            = (...roles) => roles.includes(user?.role)

  return (
    <AdminAuthContext.Provider value={{
      user,
      token,
      isAuthenticated,
      loading,
      isSuperAdmin,
      isEditorOrAbove,
      isModeratorOrAbove,
      hasRole,
      login,
      logout,
    }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider')
  return ctx
}