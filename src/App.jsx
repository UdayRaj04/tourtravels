import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/layout/WhatsAppButton'
import MobileBar from './components/layout/MobileBar'
import ThreeDBackground from './components/ThreeDBackground'
// import CustomCursor from './components/ui/CustomCursor'

import HomePage from './pages/HomePage'
import TripsPage from './pages/TripsPage'
import TripDetailPage from './pages/TripDetailPage'
import GalleryPage from './pages/GalleryPage'
import ChardhamPage from './pages/ChardhamPage'
import NepalPage from './pages/NepalPage'
import GujaratPage from './pages/GujaratPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import ToolsPage from './pages/ToolsPage'
import VideoPage from './pages/VideoPage'
import ExplorePage from './pages/ExplorePage'

// Automatically scroll to top on every navigation
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        {/* ── Full-screen 3D Explorer (no header/footer/bg) ── */}
        <Route path="/explore" element={<ExplorePage />} />

        {/* ── Normal layout with 3D background ── */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex flex-col text-[#081847] relative">
              <ScrollToTop />
              {/* <CustomCursor /> */}

              {/* Interactive 3D Background canvas */}
              <ThreeDBackground />

              <Header />

              {/* Main content area */}
              <main className="flex-1 pt-16 sm:pb-0 relative z-10">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/trips" element={<TripsPage />} />
                  <Route path="/trips/:slug" element={<TripDetailPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/chardham" element={<ChardhamPage />} />
                  <Route path="/nepal" element={<NepalPage />} />
                  <Route path="/gujarat" element={<GujaratPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogPostPage />} />
                  <Route path="/tools" element={<ToolsPage />} />
                  <Route path="/videos" element={<VideoPage />} />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </main>

              <Footer />
              <WhatsAppButton />
              <MobileBar />
            </div>
          }
        />
      </Routes>
    </LanguageProvider>
  )
}
