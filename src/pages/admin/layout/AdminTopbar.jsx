// // client/src/pages/admin/layout/AdminTopbar.jsx

// import { useState } from 'react'
// import { useLocation, useNavigate, Link } from 'react-router-dom'
// import { motion, AnimatePresence } from 'framer-motion'
// import {
//   MdMenu, MdNotifications, MdPerson, MdSettings,
//   MdLogout, MdChevronRight, MdOutlineAdminPanelSettings
// } from 'react-icons/md'

// // Dummy data - replace with Redux in Phase 2
// import { useAdminAuth } from '../auth/AdminAuthContext'

// const DUMMY_NOTIFICATIONS = [
//   { id: 1, text: 'New guest pitch from Ravi Sharma', time: '2m ago', unread: true },
//   { id: 2, text: 'New contact message received', time: '15m ago', unread: true },
//   { id: 3, text: 'Comment pending approval on Ep. 42', time: '1h ago', unread: true },
//   { id: 4, text: 'Subscriber count crossed 5,000', time: '3h ago', unread: false },
// ]

// // Maps route segments to readable labels
// const BREADCRUMB_MAP = {
//   admin: 'Admin',
//   dashboard: 'Dashboard',
//   episodes: 'Episodes',
//   videos: 'Videos',
//   shorts: 'Shorts',
//   blogs: 'Blogs',
//   guests: 'Guests',
//   team: 'Team',
//   founder: 'Founder',
//   categories: 'Categories',
//   comments: 'Comments',
//   messages: 'Messages',
//   pitches: 'Pitches',
//   subscribers: 'Subscribers',
//   users: 'Users',
//   settings: 'Settings',
//   profile: 'Profile',
//   new: 'New',
//   edit: 'Edit',
// }

// function useBreadcrumbs() {
//   const { pathname } = useLocation()
//   const segments = pathname.split('/').filter(Boolean)
//   return segments.map((seg, idx) => ({
//     label: BREADCRUMB_MAP[seg] || seg,
//     to: '/' + segments.slice(0, idx + 1).join('/'),
//     isLast: idx === segments.length - 1,
//   }))
// }

// export default function AdminTopbar({ onToggleSidebar }) {
//   const navigate = useNavigate()
//   const breadcrumbs = useBreadcrumbs()
//   const { user, logout } = useAdminAuth()

//   const [notifOpen, setNotifOpen] = useState(false)
//   const [profileOpen, setProfileOpen] = useState(false)

//   const unreadCount = DUMMY_NOTIFICATIONS.filter(n => n.unread).length

//   const handleLogout = () => {
//     logout()
//     setProfileOpen(false)
//     navigate('/admin/login')
//   }

//   // Close dropdowns when clicking outside
//   const closeAll = () => {
//     setNotifOpen(false)
//     setProfileOpen(false)
//   }

//   return (
//     <>
//       <header className="h-16 flex items-center justify-between px-6 bg-darker border-b border-border flex-shrink-0 z-20 relative">

//         {/* Left - hamburger + breadcrumb */}
//         <div className="flex items-center gap-4 min-w-0">
//           <button
//             onClick={onToggleSidebar}
//             className="text-muted hover:text-white transition-colors p-1 -ml-1 rounded-md hover:bg-white/5 lg:hidden"
//           >
//             <MdMenu className="text-xl" />
//           </button>

//           {/* Breadcrumb */}
//           <nav className="flex items-center gap-1 text-sm min-w-0">
//             {breadcrumbs.map((crumb, idx) => (
//               <span key={crumb.to} className="flex items-center gap-1 min-w-0">
//                 {idx > 0 && (
//                   <MdChevronRight className="text-border flex-shrink-0 text-base" />
//                 )}
//                 {crumb.isLast ? (
//                   <span className="text-white font-semibold font-heading truncate">
//                     {crumb.label}
//                   </span>
//                 ) : (
//                   <Link
//                     to={crumb.to}
//                     className="text-muted hover:text-white transition-colors truncate"
//                   >
//                     {crumb.label}
//                   </Link>
//                 )}
//               </span>
//             ))}
//           </nav>
//         </div>

//         {/* Right - notifications + profile */}
//         <div className="flex items-center gap-2 flex-shrink-0">

//           {/* Notifications */}
//           <div className="relative">
//             <button
//               onClick={() => { setNotifOpen(prev => !prev); setProfileOpen(false) }}
//               className="relative w-9 h-9 flex items-center justify-center rounded-lg text-muted hover:text-white hover:bg-white/5 transition-all"
//             >
//               <MdNotifications className="text-xl" />
//               {unreadCount > 0 && (
//                 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
//               )}
//             </button>

//             <AnimatePresence>
//               {notifOpen && (
//                 <>
//                   <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
//                   <motion.div
//                     initial={{ opacity: 0, y: -8, scale: 0.96 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: -8, scale: 0.96 }}
//                     transition={{ duration: 0.15 }}
//                     className="absolute right-0 top-11 w-80 bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50"
//                   >
//                     <div className="flex items-center justify-between px-4 py-3 border-b border-border">
//                       <span className="text-sm font-semibold text-white font-heading">Notifications</span>
//                       {unreadCount > 0 && (
//                         <span className="text-xs text-primary font-medium">{unreadCount} new</span>
//                       )}
//                     </div>

//                     <ul className="divide-y divide-border max-h-72 overflow-y-auto">
//                       {DUMMY_NOTIFICATIONS.map(notif => (
//                         <li
//                           key={notif.id}
//                           className={`px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors ${notif.unread ? 'bg-primary/5' : ''}`}
//                         >
//                           <div className="flex items-start gap-3">
//                             {notif.unread && (
//                               <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
//                             )}
//                             <div className={notif.unread ? '' : 'pl-[18px]'}>
//                               <p className="text-sm text-white leading-snug">{notif.text}</p>
//                               <p className="text-xs text-muted mt-0.5">{notif.time}</p>
//                             </div>
//                           </div>
//                         </li>
//                       ))}
//                     </ul>

//                     <div className="px-4 py-2.5 border-t border-border">
//                       <button className="text-xs text-primary hover:underline w-full text-center">
//                         Mark all as read
//                       </button>
//                     </div>
//                   </motion.div>
//                 </>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Profile dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => { setProfileOpen(prev => !prev); setNotifOpen(false) }}
//               className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-white/5 transition-all group"
//             >
//               <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
//                 <span className="text-primary text-xs font-bold">
//                   {user.name.charAt(0)}
//                 </span>
//               </div>
//               <div className="hidden sm:block text-left">
//                 <p className="text-white text-xs font-semibold leading-tight">{user.name}</p>
//                 <p className="text-muted text-[10px] capitalize">{user.role}</p>
//               </div>
//             </button>

//             <AnimatePresence>
//               {profileOpen && (
//                 <>
//                   {/* Backdrop - z-40 so dropdown links at z-50 are always on top */}
//                   <div
//                     className="fixed inset-0 z-40"
//                     onClick={() => setProfileOpen(false)}
//                   />

//                   <motion.div
//                     initial={{ opacity: 0, y: -8, scale: 0.96 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: -8, scale: 0.96 }}
//                     transition={{ duration: 0.15 }}
//                     className="absolute right-0 top-11 w-52 bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50"
//                   >
//                     {/* User info */}
//                     <div className="px-4 py-3 border-b border-border">
//                       <p className="text-sm font-semibold text-white">{user.name}</p>
//                       <p className="text-xs text-muted capitalize mt-0.5">{user.role}</p>
//                     </div>

//                     {/* Menu items */}
//                     <ul className="py-1">
//                       <li>
//                         <Link
//                           to="/admin/profile"
//                           onClick={() => setProfileOpen(false)}
//                           className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
//                         >
//                           <MdPerson className="text-base" />
//                           My Profile
//                         </Link>
//                       </li>
//                       <li>
//                         <Link
//                           to="/admin/settings"
//                           onClick={() => setProfileOpen(false)}
//                           className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
//                         >
//                           <MdSettings className="text-base" />
//                           Settings
//                         </Link>
//                       </li>
//                       <li>
//                         <Link
//                           to="/"
//                           target="_blank"
//                           rel="noreferrer"
//                           onClick={() => setProfileOpen(false)}
//                           className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
//                         >
//                           <MdOutlineAdminPanelSettings className="text-base" />
//                           View Website
//                         </Link>
//                       </li>
//                     </ul>

//                     {/* Logout */}
//                     <div className="border-t border-border py-1">
//                       <button
//                         onClick={() => {
//                           setProfileOpen(false)
//                           logout()
//                           navigate('/admin/login')
//                         }}
//                         className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-red-400 hover:bg-red-400/5 transition-colors w-full"
//                       >
//                         <MdLogout className="text-base" />
//                         Logout
//                       </button>
//                     </div>
//                   </motion.div>
//                 </>
//               )}
//             </AnimatePresence>
//           </div>

//         </div>
//       </header>
//     </>
//   )
// }


// client/src/pages/admin/layout/AdminTopbar.jsx

import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence }         from 'framer-motion'
import {
  MdMenu, MdNotifications, MdPerson, MdSettings,
  MdLogout, MdChevronRight, MdOutlineAdminPanelSettings,
  MdClose,
} from 'react-icons/md'
import { useAdminAuth } from '../auth/AdminAuthContext'

// ─── Dummy notifications ──────────────────────────────────────────────────────

const DUMMY_NOTIFICATIONS = [
  { id: 1, text: 'New guest pitch from Ravi Sharma',    time: '2m ago',  unread: true  },
  { id: 2, text: 'New contact message received',         time: '15m ago', unread: true  },
  { id: 3, text: 'Comment pending approval on Ep. 42',  time: '1h ago',  unread: true  },
  { id: 4, text: 'Subscriber count crossed 5,000',       time: '3h ago',  unread: false },
]

// ─── Breadcrumb map ───────────────────────────────────────────────────────────

const BREADCRUMB_MAP = {
  admin: 'Admin', dashboard: 'Dashboard', episodes: 'Episodes',
  videos: 'Videos', shorts: 'Shorts', blogs: 'Blogs',
  guests: 'Guests', team: 'Team', founder: 'Founder',
  categories: 'Categories', comments: 'Comments', messages: 'Messages',
  pitches: 'Pitches', subscribers: 'Subscribers', users: 'Users',
  settings: 'Settings', profile: 'Profile', new: 'New', edit: 'Edit',
}

function useBreadcrumbs() {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)
  return segments.map((seg, idx) => ({
    label:  BREADCRUMB_MAP[seg] || seg,
    to:     '/' + segments.slice(0, idx + 1).join('/'),
    isLast: idx === segments.length - 1,
  }))
}

// ─── Main Topbar ──────────────────────────────────────────────────────────────

export default function AdminTopbar({
  collapsed,
  onToggleSidebar,        // desktop collapse toggle
  onOpenMobileSidebar,    // mobile open toggle
}) {
  const navigate    = useNavigate()
  const breadcrumbs = useBreadcrumbs()
  const { user, logout } = useAdminAuth()

  const [notifOpen,   setNotifOpen]   = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const unreadCount = DUMMY_NOTIFICATIONS.filter(n => n.unread).length

  const handleLogout = () => {
    logout()
    setProfileOpen(false)
    navigate('/admin/login')
  }

  const closeAll = () => {
    setNotifOpen(false)
    setProfileOpen(false)
  }

  return (
    <>
      {/* Backdrop for dropdowns */}
      {(notifOpen || profileOpen) && (
        <div className="fixed inset-0 z-30" onClick={closeAll} />
      )}

      <header className="h-14 sm:h-16 flex items-center justify-between px-3 sm:px-6 bg-darker border-b border-border flex-shrink-0 z-20 relative">

        {/* ── Left ──────────────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">

          {/* Mobile hamburger - only on < lg */}
          <button
            onClick={onOpenMobileSidebar}
            className="lg:hidden p-2 rounded-lg text-muted hover:text-white hover:bg-white/5 transition-all flex-shrink-0"
            aria-label="Open menu"
          >
            <MdMenu className="text-xl" />
          </button>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 text-sm min-w-0">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.to} className="flex items-center gap-1 min-w-0">
                {idx > 0 && (
                  <MdChevronRight className="text-border flex-shrink-0 text-base" />
                )}
                {crumb.isLast ? (
                  <span className="text-white font-semibold font-heading truncate max-w-[120px] sm:max-w-none">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    to={crumb.to}
                    className="text-muted hover:text-white transition-colors truncate hidden sm:block"
                  >
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        </div>

        {/* ── Right ─────────────────────────────────────────────────────── */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(p => !p); setProfileOpen(false) }}
              className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg text-muted hover:text-white hover:bg-white/5 transition-all"
            >
              <MdNotifications className="text-xl" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0,  scale: 1    }}
                    exit={{   opacity: 0, y: -8, scale: 0.96  }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-11 w-72 sm:w-80 bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50"
                  >
                    <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                      <span className="text-sm font-semibold text-white font-heading">Notifications</span>
                      {unreadCount > 0 && (
                        <span className="text-xs text-primary font-medium">{unreadCount} new</span>
                      )}
                    </div>
                    <ul className="divide-y divide-border max-h-64 overflow-y-auto">
                      {DUMMY_NOTIFICATIONS.map(notif => (
                        <li
                          key={notif.id}
                          className={`px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors ${notif.unread ? 'bg-primary/5' : ''}`}
                        >
                          <div className="flex items-start gap-3">
                            {notif.unread && <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />}
                            <div className={notif.unread ? '' : 'pl-[18px]'}>
                              <p className="text-sm text-white leading-snug">{notif.text}</p>
                              <p className="text-xs text-muted mt-0.5">{notif.time}</p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <div className="px-4 py-2.5 border-t border-border">
                      <button className="text-xs text-primary hover:underline w-full text-center">
                        Mark all as read
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => { setProfileOpen(p => !p); setNotifOpen(false) }}
              className="flex items-center gap-1.5 sm:gap-2 pl-1.5 sm:pl-2 pr-2 sm:pr-3 py-1.5 rounded-lg hover:bg-white/5 transition-all"
            >
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                <span className="text-primary text-xs font-bold">
                  {user?.name?.charAt(0) || 'A'}
                </span>
              </div>
              {/* Name - hidden on mobile */}
              <div className="hidden sm:block text-left">
                <p className="text-white text-xs font-semibold leading-tight">{user?.name}</p>
                <p className="text-muted text-[10px] capitalize">{user?.role}</p>
              </div>
            </button>

            <AnimatePresence>
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0,  scale: 1    }}
                    exit={{   opacity: 0, y: -8, scale: 0.96  }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-11 w-52 bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-sm font-semibold text-white">{user?.name}</p>
                      <p className="text-xs text-muted capitalize mt-0.5">{user?.role}</p>
                    </div>
                    <ul className="py-1">
                      <li>
                        <Link
                          to="/admin/profile"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <MdPerson className="text-base" /> My Profile
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/admin/settings"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <MdSettings className="text-base" /> Settings
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/"
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <MdOutlineAdminPanelSettings className="text-base" /> View Website
                        </Link>
                      </li>
                    </ul>
                    <div className="border-t border-border py-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-red-400 hover:bg-red-400/5 transition-colors w-full"
                      >
                        <MdLogout className="text-base" /> Logout
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

        </div>
      </header>
    </>
  )
}