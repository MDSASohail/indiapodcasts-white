import { Routes, Route, Navigate } from "react-router-dom";
import PageLayout from "@components/layout/PageLayout";


import Home from "@pages/Home";
import Episodes from "@pages/Episodes";
import EpisodeDetailPage from "@pages/EpisodeDetailPage";
import Videos from "@pages/Videos";
import VideoDetailPage from "@pages/VideoDetailPage";
import Blog from "@pages/Blog";
import BlogDetailPage from "@pages/BlogDetailPage";
import About from "@pages/About";

import Team from "@pages/Team";
import Guests from "@pages/Guests";
import Contact from "@pages/Contact";
import Search from "@pages/Search";
import PrivacyPolicy from "@pages/PrivacyPolicy";
import TermsOfService from "@pages/TermsOfService";
import NotFound from "@pages/NotFound";
import GuestDetailPage from "@pages/GuestDetailPage";

import Watch from "@pages/Watch";
import WatchDetailPage from "@pages/WatchDetailPage";

import { lazy, Suspense } from 'react'
import AdminLayout from '@pages/admin/layout/AdminLayout'
import AdminProtectedRoute from '@pages/admin/auth/AdminProtectedRoute'
import AdminSpinner from '@pages/admin/components/AdminSpinner'

const AdminLogin = lazy(() => import('@pages/admin/pages/AdminLogin'))
const AdminDashboard = lazy(() => import('@pages/admin/pages/AdminDashboard'))
const AdminEpisodes = lazy(() => import('@pages/admin/pages/AdminEpisodes'))
const AdminVideos = lazy(() => import('@pages/admin/pages/AdminVideos'))
const AdminShorts = lazy(() => import('@pages/admin/pages/AdminShorts'))
const AdminBlogs = lazy(() => import('@pages/admin/pages/AdminBlogs'))
const AdminGuests = lazy(() => import('@pages/admin/pages/AdminGuests'))
const AdminTeam = lazy(() => import('@pages/admin/pages/AdminTeam'))
const AdminFounder = lazy(() => import('@pages/admin/pages/AdminFounder'))
// const AdminCategories = lazy(() => import('@pages/admin/pages/AdminCategories'))
// const AdminComments = lazy(() => import('@pages/admin/pages/AdminComments'))
// const AdminMessages = lazy(() => import('@pages/admin/pages/AdminMessages'))
// const AdminPitches = lazy(() => import('@pages/admin/pages/AdminPitches'))
// const AdminSubscribers = lazy(() => import('@pages/admin/pages/AdminSubscribers'))
// const AdminUsers = lazy(() => import('@pages/admin/pages/AdminUsers'))
// const AdminSettings = lazy(() => import('@pages/admin/pages/AdminSettings'))
// const AdminProfile = lazy(() => import('@pages/admin/pages/AdminProfile'))

// const AdminVideos     = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Videos — Coming Soon</div> }))
// const AdminShorts     = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Shorts — Coming Soon</div> }))
// const AdminBlogs      = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Blogs — Coming Soon</div> }))
// const AdminGuests     = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Guests — Coming Soon</div> }))
// const AdminTeam       = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Team — Coming Soon</div> }))
// const AdminFounder    = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Founder — Coming Soon</div> }))
const AdminCategories = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Categories — Coming Soon</div> }))
const AdminComments   = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Comments — Coming Soon</div> }))
const AdminMessages   = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Messages — Coming Soon</div> }))
const AdminPitches    = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Pitches — Coming Soon</div> }))
const AdminSubscribers= lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Subscribers — Coming Soon</div> }))
const AdminUsers      = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Users — Coming Soon</div> }))
const AdminSettings   = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Settings — Coming Soon</div> }))
const AdminProfile    = lazy(() => Promise.resolve({ default: () => <div className="text-white p-8">Profile — Coming Soon</div> }))

const S = ({ children }) => (
  <Suspense fallback={<AdminSpinner fullPage />}>{children}</Suspense>
)

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PageLayout>
            <Home />
          </PageLayout>
        }
      />
      {/* <Route
        path="/episodes"
        element={
          <PageLayout>
            <Episodes />
          </PageLayout>
        }
      /> */}
      {/* <Route
        path="/episodes/:slug"
        element={
          <PageLayout>
            <EpisodeDetailPage />
          </PageLayout>
        }
      /> */}
      {/* <Route
        path="/videos"
        element={
          <PageLayout>
            <Videos />
          </PageLayout>
        }
      /> */}
      {/* <Route
        path="/videos/:slug"
        element={
          <PageLayout>
            <VideoDetailPage />
          </PageLayout>
        }
      /> */}
      <Route path="/episodes" element={<Navigate to="/watch?tab=episodes" replace />} />
      <Route path="/episodes/:slug" element={<Navigate to="/watch" replace />} />
      <Route path="/videos" element={<Navigate to="/watch?tab=videos" replace />} />
      <Route path="/videos/:slug" element={<Navigate to="/watch" replace />} />
      <Route path="/watch" element={<PageLayout><Watch /></PageLayout>} />
      <Route path="/watch/:slug" element={<PageLayout><WatchDetailPage /></PageLayout>} />
      <Route
        path="/blog"
        element={
          <PageLayout>
            <Blog />
          </PageLayout>
        }
      />
      <Route
        path="/blog/:slug"
        element={
          <PageLayout>
            <BlogDetailPage />
          </PageLayout>
        }
      />
      <Route
        path="/about"
        element={
          <PageLayout>
            <About />
          </PageLayout>
        }
      />
      <Route
        path="/founder"
        element={<Navigate to="/team" replace />}
      />
      <Route
        path="/team"
        element={
          <PageLayout>
            <Team />
          </PageLayout>
        }
      />
      <Route
        path="/guests"
        element={
          <PageLayout>
            <Guests />
          </PageLayout>
        }
      />
      <Route
        path="/guests/:id"
        element={
          <PageLayout>
            <GuestDetailPage />
          </PageLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <PageLayout>
            <Contact />
          </PageLayout>
        }
      />
      <Route
        path="/search"
        element={
          <PageLayout>
            <Search />
          </PageLayout>
        }
      />
      <Route
        path="/privacy-policy"
        element={
          <PageLayout>
            <PrivacyPolicy />
          </PageLayout>
        }
      />
      <Route
        path="/terms-of-service"
        element={
          <PageLayout>
            <TermsOfService />
          </PageLayout>
        }
      />
      {/* ── Admin login (no layout) ── */}
      <Route path="/admin/login" element={<S><AdminLogin /></S>} />

      {/* ── Admin protected layout ── */}
      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminLayout />
          </AdminProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<S><AdminDashboard /></S>} />

        <Route path="episodes" element={<AdminProtectedRoute roles={['superadmin', 'editor']}><S><AdminEpisodes /></S></AdminProtectedRoute>} />
        <Route path="videos" element={<AdminProtectedRoute roles={['superadmin', 'editor']}><S><AdminVideos /></S></AdminProtectedRoute>} />
        <Route path="shorts" element={<AdminProtectedRoute roles={['superadmin', 'editor']}><S><AdminShorts /></S></AdminProtectedRoute>} />
        <Route path="blogs" element={<AdminProtectedRoute roles={['superadmin', 'editor']}><S><AdminBlogs /></S></AdminProtectedRoute>} />
        <Route path="guests" element={<AdminProtectedRoute roles={['superadmin', 'editor']}><S><AdminGuests /></S></AdminProtectedRoute>} />
        <Route path="team" element={<AdminProtectedRoute roles={['superadmin', 'editor']}><S><AdminTeam /></S></AdminProtectedRoute>} />
        <Route path="founder" element={<AdminProtectedRoute roles={['superadmin', 'editor']}><S><AdminFounder /></S></AdminProtectedRoute>} />
        <Route path="categories" element={<AdminProtectedRoute roles={['superadmin', 'editor']}><S><AdminCategories /></S></AdminProtectedRoute>} />

        <Route path="comments" element={<AdminProtectedRoute roles={['superadmin', 'moderator']}><S><AdminComments /></S></AdminProtectedRoute>} />
        <Route path="messages" element={<AdminProtectedRoute roles={['superadmin', 'moderator']}><S><AdminMessages /></S></AdminProtectedRoute>} />
        <Route path="pitches" element={<AdminProtectedRoute roles={['superadmin', 'moderator']}><S><AdminPitches /></S></AdminProtectedRoute>} />
        <Route path="subscribers" element={<AdminProtectedRoute roles={['superadmin', 'moderator']}><S><AdminSubscribers /></S></AdminProtectedRoute>} />

        <Route path="users" element={<AdminProtectedRoute roles={['superadmin']}><S><AdminUsers /></S></AdminProtectedRoute>} />
        <Route path="settings" element={<AdminProtectedRoute roles={['superadmin']}><S><AdminSettings /></S></AdminProtectedRoute>} />
        <Route path="profile" element={<S><AdminProfile /></S>} />

        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
      <Route
        path="*"
        element={
          <PageLayout>
            <NotFound />
          </PageLayout>
        }
      />
    </Routes>
  );
};

export default AppRoutes;