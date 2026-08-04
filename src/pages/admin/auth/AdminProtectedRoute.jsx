// client/src/pages/admin/auth/AdminProtectedRoute.jsx

import { Navigate, useLocation } from 'react-router-dom'
import { useAdminAuth } from './AdminAuthContext'

/**
 * Usage:
 *   <AdminProtectedRoute>              → any authenticated user
 *   <AdminProtectedRoute roles={['superadmin']}> → specific roles only
 */
export default function AdminProtectedRoute({ children, roles }) {
  const { isAuthenticated, hasRole } = useAdminAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/admin/login"
        state={{ from: location }}
        replace
      />
    )
  }

  if (roles && !hasRole(...roles)) {
    return (
      <Navigate
        to="/admin/dashboard"
        replace
      />
    )
  }

  return children
}