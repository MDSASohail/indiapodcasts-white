// client/src/pages/admin/pages/AdminDashboard.jsx

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  MdPodcasts, MdVideoLibrary, MdVideoCall, MdArticle,
  MdPeople, MdSubscriptions, MdMail, MdMicNone,
  MdComment, MdTrendingUp, MdTrendingDown, MdArrowForward,
  MdCircle, MdCheckCircle, MdSchedule, MdDrafts
} from 'react-icons/md'
import { useAdminAuth } from '../auth/AdminAuthContext'

// ─── Dummy Data ───────────────────────────────────────────────────────────────

const STATS = [
  {
    label: 'Episodes',
    value: 42,
    change: +5,
    icon: MdPodcasts,
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/20',
    to: '/admin/episodes',
  },
  {
    label: 'Videos',
    value: 128,
    change: +12,
    icon: MdVideoLibrary,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
    to: '/admin/videos',
  },
  {
    label: 'Shorts',
    value: 64,
    change: +8,
    icon: MdVideoCall,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10',
    border: 'border-pink-400/20',
    to: '/admin/shorts',
  },
  {
    label: 'Blogs',
    value: 31,
    change: +3,
    icon: MdArticle,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/20',
    to: '/admin/blogs',
  },
  {
    label: 'Guests',
    value: 89,
    change: +2,
    icon: MdPeople,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20',
    to: '/admin/guests',
  },
  {
    label: 'Subscribers',
    value: 5240,
    change: +143,
    icon: MdSubscriptions,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
    border: 'border-orange-400/20',
    to: '/admin/subscribers',
  },
  {
    label: 'Messages',
    value: 18,
    change: -2,
    icon: MdMail,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
    border: 'border-cyan-400/20',
    to: '/admin/messages',
  },
  {
    label: 'Pitches',
    value: 7,
    change: +7,
    icon: MdMicNone,
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/20',
    to: '/admin/pitches',
  },
]

const RECENT_EPISODES = [
  { id: 1, title: 'Building India\'s Startup Ecosystem', guest: 'Rahul Mehta', status: 'published', date: '2 Jul 2025' },
  { id: 2, title: 'Women in Tech Leadership',            guest: 'Priya Singh',  status: 'published', date: '28 Jun 2025' },
  { id: 3, title: 'Future of EdTech in India',          guest: 'Arun Sharma',  status: 'draft',     date: '25 Jun 2025' },
  { id: 4, title: 'Climate Innovation & Green Finance',  guest: 'Neha Gupta',   status: 'published', date: '20 Jun 2025' },
  { id: 5, title: 'The Creator Economy Revolution',     guest: 'Vikram Joshi',  status: 'scheduled', date: '15 Jul 2025' },
]

const RECENT_ACTIVITY = [
  { id: 1, type: 'comment',    text: 'New comment on "Building India\'s Startup Ecosystem"', time: '5m ago',  dot: 'bg-yellow-400' },
  { id: 2, type: 'pitch',      text: 'Guest pitch received from Kavita Reddy',               time: '22m ago', dot: 'bg-purple-400' },
  { id: 3, type: 'message',    text: 'Contact message from Rohan Das',                        time: '1h ago',  dot: 'bg-cyan-400'   },
  { id: 4, type: 'subscriber', text: '14 new subscribers in the last hour',                   time: '1h ago',  dot: 'bg-green-400'  },
  { id: 5, type: 'comment',    text: '3 comments pending moderation',                         time: '2h ago',  dot: 'bg-yellow-400' },
  { id: 6, type: 'pitch',      text: 'Guest pitch from Sunita Verma approved',                time: '3h ago',  dot: 'bg-purple-400' },
  { id: 7, type: 'message',    text: 'Contact message marked as replied',                     time: '5h ago',  dot: 'bg-cyan-400'   },
]

const PENDING_TASKS = [
  { id: 1, label: 'Approve 3 pending comments',    to: '/admin/comments',    count: 3  },
  { id: 2, label: 'Review 7 guest pitches',        to: '/admin/pitches',     count: 7  },
  { id: 3, label: 'Reply to 18 contact messages',  to: '/admin/messages',    count: 18 },
  { id: 4, label: 'Publish 2 scheduled episodes',  to: '/admin/episodes',    count: 2  },
]

// ─── Subcomponents ────────────────────────────────────────────────────────────

function StatCard({ stat, index }) {
  const Icon = stat.icon
  const isPositive = stat.change >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link
        to={stat.to}
        className={`block bg-card border ${stat.border} rounded-xl p-5 hover:border-opacity-60 hover:shadow-lg transition-all duration-200 group`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-lg ${stat.bg} ${stat.border} border flex items-center justify-center`}>
            <Icon className={`${stat.color} text-xl`} />
          </div>
          <span className={`flex items-center gap-0.5 text-xs font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive
              ? <MdTrendingUp className="text-sm" />
              : <MdTrendingDown className="text-sm" />
            }
            {isPositive ? '+' : ''}{stat.change}
          </span>
        </div>

        <p className="text-2xl font-bold font-heading text-white mb-1">
          {stat.value.toLocaleString()}
        </p>
        <p className="text-sm text-muted group-hover:text-white/70 transition-colors">
          {stat.label}
        </p>
      </Link>
    </motion.div>
  )
}

function StatusBadge({ status }) {
  const map = {
    published: 'bg-green-400/10 text-green-400 border-green-400/20',
    draft:     'bg-gray-400/10  text-gray-400  border-gray-400/20',
    scheduled: 'bg-blue-400/10  text-blue-400  border-blue-400/20',
  }
  const icons = {
    published: MdCheckCircle,
    draft:     MdDrafts,
    scheduled: MdSchedule,
  }
  const Icon = icons[status] || MdCircle
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${map[status] || map.draft}`}>
      <Icon className="text-xs" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const { user } = useAdminAuth()

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="space-y-8 max-w-[1400px]">

      {/* ── Page header ─────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="font-heading font-bold text-white text-2xl">
            {greeting()}, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-muted text-sm mt-1">
            Here's what's happening with IndiaPodcasts today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted bg-card border border-border px-3 py-2 rounded-lg">
          <MdCircle className="text-green-400 text-[8px]" />
          All systems operational
        </div>
      </motion.div>

      {/* ── Stats grid ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>

      {/* ── Pending tasks ───────────────────────────────────────────────── */}
      {PENDING_TASKS.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-primary/5 border border-primary/20 rounded-xl p-5"
        >
          <h2 className="font-heading font-semibold text-white text-sm mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
            Action Required
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PENDING_TASKS.map(task => (
              <Link
                key={task.id}
                to={task.to}
                className="flex items-center justify-between bg-darker border border-border hover:border-primary/40 rounded-lg px-4 py-3 transition-all group"
              >
                <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                  {task.label}
                </span>
                <span className="ml-3 flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">
                  {task.count}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── Bottom grid: Recent Episodes + Activity ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* Recent Episodes — 3 cols */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="lg:col-span-3 bg-card border border-border rounded-xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-heading font-semibold text-white text-sm">Recent Episodes</h2>
            <Link
              to="/admin/episodes"
              className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors font-medium"
            >
              View all <MdArrowForward className="text-sm" />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {RECENT_EPISODES.map(ep => (
              <div key={ep.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium truncate">{ep.title}</p>
                  <p className="text-xs text-muted mt-0.5 truncate">with {ep.guest}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <StatusBadge status={ep.status} />
                  <span className="text-xs text-muted hidden sm:block">{ep.date}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity — 2 cols */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="lg:col-span-2 bg-card border border-border rounded-xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-heading font-semibold text-white text-sm">Recent Activity</h2>
            <MdComment className="text-muted text-base" />
          </div>

          <ul className="divide-y divide-border">
            {RECENT_ACTIVITY.map(item => (
              <li key={item.id} className="flex items-start gap-3 px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
                <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${item.dot}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/80 leading-snug">{item.text}</p>
                  <p className="text-xs text-muted mt-0.5">{item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* ── Content breakdown bar ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.35 }}
        className="bg-card border border-border rounded-xl p-5"
      >
        <h2 className="font-heading font-semibold text-white text-sm mb-5">Content Overview</h2>

        <div className="space-y-4">
          {[
            { label: 'Episodes',  value: 42,  total: 50, color: 'bg-yellow-400' },
            { label: 'Videos',    value: 128, total: 150, color: 'bg-blue-400'  },
            { label: 'Shorts',    value: 64,  total: 100, color: 'bg-pink-400'  },
            { label: 'Blogs',     value: 31,  total: 50,  color: 'bg-green-400' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-4">
              <span className="text-sm text-muted w-20 flex-shrink-0">{item.label}</span>
              <div className="flex-1 h-2 bg-darker rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.value / item.total) * 100}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
                  className={`h-full ${item.color} rounded-full`}
                />
              </div>
              <span className="text-sm text-white font-medium w-12 text-right flex-shrink-0">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  )
}