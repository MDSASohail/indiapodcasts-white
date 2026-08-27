// // client/src/pages/admin/layout/AdminSidebar.jsx

// import { NavLink, useNavigate } from 'react-router-dom'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//     MdDashboard, MdPodcasts, MdVideoLibrary, MdVideoCall,
//     MdArticle, MdPeople, MdGroup, MdPerson, MdCategory,
//     MdComment, MdMail, MdMicNone, MdSubscriptions,
//     MdManageAccounts, MdSettings, MdLogout, MdChevronLeft,
//     MdChevronRight
// } from 'react-icons/md'

// // Dummy auth - replace with Redux in Phase 2
// // const DUMMY_USER = {
// //   name: 'Anku Goyal',
// //   role: 'superadmin',
// //   avatar: null,
// // }


// import { useAdminAuth } from '../auth/AdminAuthContext'

// const NAV_SECTIONS = [
//     {
//         label: 'Overview',
//         items: [
//             { to: '/admin/dashboard', icon: MdDashboard, label: 'Dashboard', roles: ['superadmin', 'editor', 'moderator', 'viewer'] },
//         ],
//     },
//     {
//         label: 'Content',
//         items: [
//             { to: '/admin/episodes', icon: MdPodcasts, label: 'Episodes', roles: ['superadmin', 'editor'] },
//             { to: '/admin/videos', icon: MdVideoLibrary, label: 'Videos', roles: ['superadmin', 'editor'] },
//             { to: '/admin/shorts', icon: MdVideoCall, label: 'Shorts', roles: ['superadmin', 'editor'] },
//             { to: '/admin/blogs', icon: MdArticle, label: 'Blogs', roles: ['superadmin', 'editor'] },
//             { to: '/admin/guests', icon: MdPeople, label: 'Guests', roles: ['superadmin', 'editor'] },
//             { to: '/admin/team', icon: MdGroup, label: 'Team', roles: ['superadmin', 'editor'] },
//             { to: '/admin/founder', icon: MdPerson, label: 'Founder', roles: ['superadmin', 'editor'] },
//             { to: '/admin/categories', icon: MdCategory, label: 'Categories', roles: ['superadmin', 'editor'] },
//         ],
//     },
//     {
//         label: 'Inbox',
//         items: [
//             { to: '/admin/comments', icon: MdComment, label: 'Comments', roles: ['superadmin', 'moderator'] },
//             { to: '/admin/messages', icon: MdMail, label: 'Messages', roles: ['superadmin', 'moderator'] },
//             { to: '/admin/pitches', icon: MdMicNone, label: 'Pitches', roles: ['superadmin', 'moderator'] },
//             { to: '/admin/subscribers', icon: MdSubscriptions, label: 'Subscribers', roles: ['superadmin', 'moderator'] },
//         ],
//     },
//     {
//         label: 'System',
//         items: [
//             { to: '/admin/users', icon: MdManageAccounts, label: 'Users', roles: ['superadmin'] },
//             { to: '/admin/settings', icon: MdSettings, label: 'Settings', roles: ['superadmin'] },
//             { to: '/admin/profile', icon: MdPerson, label: 'Profile', roles: ['superadmin', 'editor', 'moderator', 'viewer'] },
//         ],
//     },
// ]

// export default function AdminSidebar({ collapsed, onToggle }) {
//     const navigate = useNavigate()
//     //   const user = DUMMY_USER

//     const { user, logout } = useAdminAuth()

//     const handleLogout = () => {
//         logout()
//         navigate('/admin/login')
//     }

//     const visibleSections = NAV_SECTIONS.map(section => ({
//         ...section,
//         items: section.items.filter(item => item.roles.includes(user.role)),
//     })).filter(section => section.items.length > 0)

//     return (
//         <motion.aside
//             animate={{ width: collapsed ? 68 : 240 }}
//             transition={{ duration: 0.25, ease: 'easeInOut' }}
//             className="relative flex flex-col h-full bg-darker border-r border-border flex-shrink-0 overflow-hidden z-20"
//         >
//             {/* Logo */}
//             <div className="flex items-center h-16 px-4 border-b border-border flex-shrink-0">
//                 <div className="flex items-center gap-3 min-w-0">
//                     <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
//                         <MdPodcasts className="text-dark text-lg" />
//                     </div>
//                     <AnimatePresence>
//                         {!collapsed && (
//                             <motion.span
//                                 initial={{ opacity: 0, x: -8 }}
//                                 animate={{ opacity: 1, x: 0 }}
//                                 exit={{ opacity: 0, x: -8 }}
//                                 transition={{ duration: 0.15 }}
//                                 className="font-heading font-bold text-white text-sm whitespace-nowrap truncate"
//                             >
//                                 IndiaPodcasts
//                             </motion.span>
//                         )}
//                     </AnimatePresence>
//                 </div>
//             </div>

//             {/* Nav */}
//             <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 space-y-6 scrollbar-hide">
//                 {visibleSections.map(section => (
//                     <div key={section.label}>
//                         <AnimatePresence>
//                             {!collapsed && (
//                                 <motion.p
//                                     initial={{ opacity: 0 }}
//                                     animate={{ opacity: 1 }}
//                                     exit={{ opacity: 0 }}
//                                     className="px-4 mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted"
//                                 >
//                                     {section.label}
//                                 </motion.p>
//                             )}
//                         </AnimatePresence>

//                         <ul className="space-y-0.5 px-2">
//                             {section.items.map(item => (
//                                 <li key={item.to}>
//                                     <NavLink
//                                         to={item.to}
//                                         title={collapsed ? item.label : undefined}
//                                         className={({ isActive }) =>
//                                             `flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium transition-all duration-150 group relative
//                        ${isActive
//                                                 ? 'bg-primary/10 text-primary'
//                                                 : 'text-muted hover:text-white hover:bg-white/5'
//                                             }`
//                                         }
//                                     >
//                                         {({ isActive }) => (
//                                             <>
//                                                 {/* Active indicator bar */}
//                                                 {isActive && (
//                                                     <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r" />
//                                                 )}
//                                                 <item.icon className={`text-xl flex-shrink-0 ${isActive ? 'text-primary' : 'text-muted group-hover:text-white'}`} />
//                                                 <AnimatePresence>
//                                                     {!collapsed && (
//                                                         <motion.span
//                                                             initial={{ opacity: 0 }}
//                                                             animate={{ opacity: 1 }}
//                                                             exit={{ opacity: 0 }}
//                                                             transition={{ duration: 0.12 }}
//                                                             className="whitespace-nowrap truncate"
//                                                         >
//                                                             {item.label}
//                                                         </motion.span>
//                                                     )}
//                                                 </AnimatePresence>
//                                             </>
//                                         )}
//                                     </NavLink>
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>
//                 ))}
//             </nav>

//             {/* User + Logout */}
//             <div className="flex-shrink-0 border-t border-border p-3">
//                 <div className={`flex items-center gap-3 mb-2 px-1 ${collapsed ? 'justify-center' : ''}`}>
//                     <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
//                         <span className="text-primary text-xs font-bold">
//                             {user.name.charAt(0)}
//                         </span>
//                     </div>
//                     <AnimatePresence>
//                         {!collapsed && (
//                             <motion.div
//                                 initial={{ opacity: 0 }}
//                                 animate={{ opacity: 1 }}
//                                 exit={{ opacity: 0 }}
//                                 className="min-w-0"
//                             >
//                                 <p className="text-white text-xs font-semibold truncate">{user.name}</p>
//                                 <p className="text-muted text-[10px] capitalize">{user.role}</p>
//                             </motion.div>
//                         )}
//                     </AnimatePresence>
//                 </div>

//                 <button
//                     onClick={handleLogout}
//                     title={collapsed ? 'Logout' : undefined}
//                     className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-muted hover:text-red-400 hover:bg-red-400/5 transition-all duration-150 ${collapsed ? 'justify-center' : ''}`}
//                 >
//                     <MdLogout className="text-xl flex-shrink-0" />
//                     <AnimatePresence>
//                         {!collapsed && (
//                             <motion.span
//                                 initial={{ opacity: 0 }}
//                                 animate={{ opacity: 1 }}
//                                 exit={{ opacity: 0 }}
//                                 className="text-sm"
//                             >
//                                 Logout
//                             </motion.span>
//                         )}
//                     </AnimatePresence>
//                 </button>
//             </div>

//             {/* Collapse toggle button */}
//             <button
//                 onClick={onToggle}
//                 className="absolute -right-3 top-[72px] w-6 h-6 rounded-full bg-darker border border-border flex items-center justify-center text-muted hover:text-white hover:border-primary transition-all z-30 shadow-md"
//             >
//                 {collapsed
//                     ? <MdChevronRight className="text-sm" />
//                     : <MdChevronLeft className="text-sm" />
//                 }
//             </button>
//         </motion.aside>
//     )
// }


// client/src/pages/admin/layout/AdminSidebar.jsx

import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence }            from 'framer-motion'
import {
  MdDashboard, MdPodcasts, MdVideoLibrary, MdVideoCall,
  MdArticle, MdPeople, MdGroup, MdPerson, MdCategory,
  MdComment, MdMail, MdMicNone, MdSubscriptions,
  MdManageAccounts, MdSettings, MdLogout,
  MdChevronLeft, MdChevronRight,
} from 'react-icons/md'
import { useAdminAuth } from '../auth/AdminAuthContext'

// ─── Nav config ───────────────────────────────────────────────────────────────

const NAV_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { to: '/admin/dashboard', icon: MdDashboard,    label: 'Dashboard',   roles: ['superadmin','editor','moderator','viewer'] },
    ],
  },
  {
    label: 'Content',
    items: [
      { to: '/admin/episodes',   icon: MdPodcasts,     label: 'Episodes',    roles: ['superadmin','editor'] },
      { to: '/admin/videos',     icon: MdVideoLibrary, label: 'Videos',      roles: ['superadmin','editor'] },
      { to: '/admin/shorts',     icon: MdVideoCall,    label: 'Shorts',      roles: ['superadmin','editor'] },
      { to: '/admin/blogs',      icon: MdArticle,      label: 'Blogs',       roles: ['superadmin','editor'] },
      { to: '/admin/guests',     icon: MdPeople,       label: 'Guests',      roles: ['superadmin','editor'] },
      { to: '/admin/team',       icon: MdGroup,        label: 'Team',        roles: ['superadmin','editor'] },
      { to: '/admin/founder',    icon: MdPerson,       label: 'Founder',     roles: ['superadmin','editor'] },
      { to: '/admin/categories', icon: MdCategory,     label: 'Categories',  roles: ['superadmin','editor'] },
    ],
  },
  {
    label: 'Inbox',
    items: [
      { to: '/admin/comments',    icon: MdComment,       label: 'Comments',    roles: ['superadmin','moderator'] },
      { to: '/admin/messages',    icon: MdMail,          label: 'Messages',    roles: ['superadmin','moderator'] },
      { to: '/admin/pitches',     icon: MdMicNone,       label: 'Pitches',     roles: ['superadmin','moderator'] },
      { to: '/admin/subscribers', icon: MdSubscriptions, label: 'Subscribers', roles: ['superadmin','moderator'] },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/admin/users',    icon: MdManageAccounts, label: 'Users',    roles: ['superadmin'] },
      { to: '/admin/settings', icon: MdSettings,       label: 'Settings', roles: ['superadmin'] },
      { to: '/admin/profile',  icon: MdPerson,         label: 'Profile',  roles: ['superadmin','editor','moderator','viewer'] },
    ],
  },
]

// ─── Width constants ──────────────────────────────────────────────────────────

const SIDEBAR_W_EXPANDED  = 240
const SIDEBAR_W_COLLAPSED = 64

// ─── Main Sidebar ─────────────────────────────────────────────────────────────

export default function AdminSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onMobileClose,
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout, hasRole } = useAdminAuth()

  const handleLogout = () => {
    logout()
    onMobileClose()
    navigate('/admin/login')
  }

  const visibleSections = NAV_SECTIONS.map(section => ({
    ...section,
    items: section.items.filter(item => hasRole(...item.roles)),
  })).filter(s => s.items.length > 0)

  // Close mobile on nav
  const handleNavClick = () => {
    if (window.innerWidth < 1024) onMobileClose()
  }

  // ── Shared inner content ──────────────────────────────────────────────────
  const sidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full">

      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <MdPodcasts className="text-dark text-lg" />
          </div>
          {/* Show label when: mobile (always) or desktop expanded */}
          {(isMobile || !collapsed) && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="font-heading font-bold text-white text-sm whitespace-nowrap truncate"
            >
              IndiaPodcasts
            </motion.span>
          )}
        </div>

        {/* Desktop collapse toggle - inside header, right side */}
        {!isMobile && (
          <button
            onClick={onToggleCollapse}
            className="ml-auto w-6 h-6 rounded-full bg-darker border border-border flex items-center justify-center text-muted hover:text-white hover:border-primary/40 transition-all flex-shrink-0"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed
              ? <MdChevronRight className="text-sm" />
              : <MdChevronLeft  className="text-sm" />
            }
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 space-y-5 scrollbar-hide">
        {visibleSections.map(section => (
          <div key={section.label}>
            {/* Section label - hidden when desktop collapsed */}
            {(isMobile || !collapsed) && (
              <p className="px-4 mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted">
                {section.label}
              </p>
            )}

            <ul className="space-y-0.5 px-2">
              {section.items.map(item => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={handleNavClick}
                    title={(!isMobile && collapsed) ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 relative group
                       ${isActive
                         ? 'bg-primary/10 text-primary'
                         : 'text-muted hover:text-white hover:bg-white/5'
                       }
                       ${(!isMobile && collapsed) ? 'justify-center' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {/* Active bar */}
                        {isActive && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r" />
                        )}

                        <item.icon className={`text-xl flex-shrink-0 ${isActive ? 'text-primary' : 'text-muted group-hover:text-white'}`} />

                        {/* Label - always shown on mobile, only when expanded on desktop */}
                        {(isMobile || !collapsed) && (
                          <span className="whitespace-nowrap truncate">{item.label}</span>
                        )}

                        {/* Tooltip for collapsed desktop */}
                        {!isMobile && collapsed && (
                          <span className="
                            absolute left-full ml-2 px-2 py-1 bg-card border border-border
                            rounded-lg text-xs text-white whitespace-nowrap
                            opacity-0 group-hover:opacity-100 pointer-events-none
                            transition-opacity z-50 shadow-xl
                          ">
                            {item.label}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="flex-shrink-0 border-t border-border p-3 space-y-1">
        {/* User info */}
        <div className={`flex items-center gap-3 px-2 py-1.5 ${(!isMobile && collapsed) ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
            <span className="text-primary text-xs font-bold">
              {user?.name?.charAt(0) || 'A'}
            </span>
          </div>
          {(isMobile || !collapsed) && (
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">{user?.name}</p>
              <p className="text-muted text-[10px] capitalize">{user?.role}</p>
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          title={(!isMobile && collapsed) ? 'Logout' : undefined}
          className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-muted hover:text-red-400 hover:bg-red-400/5 transition-all duration-150 group relative
            ${(!isMobile && collapsed) ? 'justify-center' : ''}`}
        >
          <MdLogout className="text-xl flex-shrink-0" />
          {(isMobile || !collapsed) && <span>Logout</span>}

          {/* Tooltip for collapsed desktop */}
          {!isMobile && collapsed && (
            <span className="
              absolute left-full ml-2 px-2 py-1 bg-card border border-border
              rounded-lg text-xs text-white whitespace-nowrap
              opacity-0 group-hover:opacity-100 pointer-events-none
              transition-opacity z-50 shadow-xl
            ">
              Logout
            </span>
          )}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* ── Desktop sidebar ─────────────────────────────────────────────── */}
      <motion.aside
        animate={{ width: collapsed ? SIDEBAR_W_COLLAPSED : SIDEBAR_W_EXPANDED }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col h-full bg-darker border-r border-border flex-shrink-0 overflow-hidden relative z-20"
      >
        {sidebarContent(false)}
      </motion.aside>

      {/* ── Mobile sidebar - slides in from left ────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -SIDEBAR_W_EXPANDED }}
            animate={{ x: 0 }}
            exit={{ x: -SIDEBAR_W_EXPANDED }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            style={{ width: SIDEBAR_W_EXPANDED }}
            className="fixed top-0 left-0 h-full bg-darker border-r border-border z-50 flex flex-col lg:hidden shadow-2xl"
          >
            {sidebarContent(true)}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}