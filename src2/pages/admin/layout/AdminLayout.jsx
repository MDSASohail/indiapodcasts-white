// // client/src/pages/admin/layout/AdminLayout.jsx

// import { useState } from 'react'
// import { Outlet } from 'react-router-dom'
// import AdminSidebar from './AdminSidebar'
// import AdminTopbar from './AdminTopbar'

// export default function AdminLayout() {
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

//   return (
//     <div className="flex h-screen bg-dark text-white overflow-hidden font-sans">
//       {/* Sidebar */}
//       <AdminSidebar
//         collapsed={sidebarCollapsed}
//         onToggle={() => setSidebarCollapsed(prev => !prev)}
//       />

//       {/* Main content */}
//       <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
//         <AdminTopbar
//           sidebarCollapsed={sidebarCollapsed}
//           onToggleSidebar={() => setSidebarCollapsed(prev => !prev)}
//         />
//         <main className="flex-1 overflow-y-auto p-6 bg-dark">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   )
// }


// client/src/pages/admin/layout/AdminLayout.jsx

import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminTopbar from './AdminTopbar'

export default function AdminLayout() {
  const [collapsed, setCollapsed]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close mobile sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Close mobile sidebar when route changes
  const handleMobileClose = () => setMobileOpen(false)

  return (
    <div className="flex h-screen bg-dark text-white overflow-hidden font-sans">

      {/* ── Mobile backdrop ──────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={handleMobileClose}
        />
      )}

      {/* ── Sidebar ──────────────────────────────────────────────────────── */}
      <AdminSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(p => !p)}
        mobileOpen={mobileOpen}
        onMobileClose={handleMobileClose}
      />

      {/* ── Main area ────────────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <AdminTopbar
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed(p => !p)}
          onOpenMobileSidebar={() => setMobileOpen(p => !p)}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-dark">
          <Outlet />
        </main>
      </div>
    </div>
  )
}