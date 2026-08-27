// // client/src/pages/admin/pages/AdminLogin.jsx

// import { useState, useEffect } from 'react'
// import { useNavigate, useLocation } from 'react-router-dom'
// import { motion } from 'framer-motion'
// import { MdPodcasts, MdEmail, MdLock, MdVisibility, MdVisibilityOff, MdWarning } from 'react-icons/md'
// import { useAdminAuth } from '../auth/AdminAuthContext'

// export default function AdminLogin() {
//   const navigate  = useNavigate()
//   const location  = useLocation()
//   const { login, isAuthenticated } = useAdminAuth()

//   const from = location.state?.from?.pathname || '/admin/dashboard'

//   const [form, setForm]       = useState({ email: '', password: '' })
//   const [showPw, setShowPw]   = useState(false)
//   const [error, setError]     = useState('')
//   const [loading, setLoading] = useState(false)

//   // If already logged in, redirect immediately
//   useEffect(() => {
//     if (isAuthenticated) navigate(from, { replace: true })
//   }, [isAuthenticated])

//   const handleChange = e => {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
//     if (error) setError('')
//   }

//   const handleSubmit = async e => {
//     e.preventDefault()
//     if (!form.email.trim() || !form.password.trim()) {
//       setError('Please enter your email and password.')
//       return
//     }

//     setLoading(true)
//     // Simulate network delay for realism
//     await new Promise(r => setTimeout(r, 600))

//     const result = login(form.email.trim(), form.password)
//     setLoading(false)

//     if (result.success) {
//       navigate(from, { replace: true })
//     } else {
//       setError(result.message)
//     }
//   }

//   // Quick-fill helpers for dev
//   const quickFill = (email, password) => {
//     setForm({ email, password })
//     setError('')
//   }

//   return (
//     <div className="min-h-screen bg-dark flex items-center justify-center px-4 font-sans">

//       {/* Background glow */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
//       </div>

//       <motion.div
//         initial={{ opacity: 0, y: 24 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.4, ease: 'easeOut' }}
//         className="relative w-full max-w-md"
//       >
//         {/* Card */}
//         <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">

//           {/* Logo */}
//           <div className="flex flex-col items-center mb-8">
//             <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
//               <MdPodcasts className="text-primary text-3xl" />
//             </div>
//             <h1 className="font-heading font-bold text-white text-2xl">IndiaPodcasts</h1>
//             <p className="text-muted text-sm mt-1">Admin Dashboard</p>
//           </div>

//           {/* Error */}
//           {error && (
//             <motion.div
//               initial={{ opacity: 0, y: -8 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-lg mb-6"
//             >
//               <MdWarning className="flex-shrink-0 text-base" />
//               {error}
//             </motion.div>
//           )}

//           {/* Form */}
//           <form onSubmit={handleSubmit} className="space-y-5">

//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium text-white mb-1.5">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <MdEmail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={form.email}
//                   onChange={handleChange}
//                   placeholder="you@indiapodcasts.in"
//                   autoComplete="email"
//                   className="w-full bg-darker border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm font-medium text-white mb-1.5">
//                 Password
//               </label>
//               <div className="relative">
//                 <MdLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
//                 <input
//                   type={showPw ? 'text' : 'password'}
//                   name="password"
//                   value={form.password}
//                   onChange={handleChange}
//                   placeholder="Enter your password"
//                   autoComplete="current-password"
//                   className="w-full bg-darker border border-border rounded-lg pl-10 pr-11 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPw(prev => !prev)}
//                   className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors"
//                 >
//                   {showPw ? <MdVisibilityOff className="text-lg" /> : <MdVisibility className="text-lg" />}
//                 </button>
//               </div>
//             </div>

//             {/* Submit */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed text-dark font-semibold font-heading py-2.5 rounded-lg transition-all duration-150 flex items-center justify-center gap-2 mt-2"
//             >
//               {loading ? (
//                 <>
//                   <span className="w-4 h-4 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
//                   Signing in…
//                 </>
//               ) : (
//                 'Sign In'
//               )}
//             </button>
//           </form>

//           {/* Divider */}
//           <div className="flex items-center gap-3 my-6">
//             <div className="flex-1 h-px bg-border" />
//             <span className="text-muted text-xs">Dev Quick Access</span>
//             <div className="flex-1 h-px bg-border" />
//           </div>

//           {/* Quick fill buttons - remove in Phase 2 */}
//           <div className="grid grid-cols-2 gap-2">
//             {[
//               { label: 'Superadmin', email: 'anku@indiapodcasts.in',   password: 'admin123'  },
//               { label: 'Editor',     email: 'editor@indiapodcasts.in', password: 'editor123' },
//               { label: 'Moderator',  email: 'mod@indiapodcasts.in',    password: 'mod123'    },
//               { label: 'Viewer',     email: 'viewer@indiapodcasts.in', password: 'view123'   },
//             ].map(u => (
//               <button
//                 key={u.label}
//                 type="button"
//                 onClick={() => quickFill(u.email, u.password)}
//                 className="text-xs text-muted hover:text-white border border-border hover:border-primary/40 rounded-lg py-2 px-3 transition-all text-left truncate"
//               >
//                 <span className="text-primary font-medium">{u.label}</span>
//                 <br />
//                 <span className="text-[10px]">{u.email}</span>
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Footer */}
//         <p className="text-center text-muted text-xs mt-6">
//           India's National Audio-Video Podcast Channel
//         </p>
//       </motion.div>
//     </div>
//   )
// }


// client/src/pages/admin/pages/AdminLogin.jsx

import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MdPodcasts, MdEmail, MdLock,
  MdVisibility, MdVisibilityOff, MdWarning
} from 'react-icons/md'
import { useAdminAuth } from '../auth/AdminAuthContext'

export default function AdminLogin() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const { login, isAuthenticated, loading } = useAdminAuth()

  const from = location.state?.from?.pathname || '/admin/dashboard'

  const [form, setForm]     = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError]   = useState('')

  // Already logged in → redirect
  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true })
  }, [isAuthenticated])

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.email.trim() || !form.password.trim()) {
      setError('Please enter your email and password.')
      return
    }
    const result = await login(form.email.trim(), form.password)
    if (!result.success) {
      setError(result.message)
    }
    // On success, useEffect above handles redirect
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4 font-sans">

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative w-full max-w-md"
      >
        <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">

          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
              <MdPodcasts className="text-primary text-3xl" />
            </div>
            <h1 className="font-heading font-bold text-white text-2xl">IndiaPodcasts</h1>
            <p className="text-muted text-sm mt-1">Admin Dashboard</p>
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-lg mb-6"
            >
              <MdWarning className="flex-shrink-0 text-base" />
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm font-medium text-white mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <MdEmail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@indiapodcasts.in"
                  autoComplete="email"
                  className="w-full bg-darker border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-1.5">
                Password
              </label>
              <div className="relative">
                <MdLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none" />
                <input
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full bg-darker border border-border rounded-lg pl-10 pr-11 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(p => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors"
                >
                  {showPw
                    ? <MdVisibilityOff className="text-lg" />
                    : <MdVisibility   className="text-lg" />
                  }
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed text-dark font-semibold font-heading py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-muted text-xs mt-6">
          India's National Audio-Video Podcast Channel
        </p>
      </motion.div>
    </div>
  )
}