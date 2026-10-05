import SEO from '../components/SEO'
import { useEffect, useState } from 'react'

/* ─────────────────────────────────────────────
   YouTube Video IDs from @KanishkGupta channel
───────────────────────────────────────────────*/
const YOUTUBE_VIDEOS = [
  { id: 'kiZ7wjWN_Gs', title: 'Char Dham Yatra 2024 — Full Tour by Sonia Travels' },
  { id: 'JTecFa94sTM', title: 'Kedarnath Darshan — Sacred Moments' },
  { id: 'kiZ7wjWN_Gs', title: 'Badrinath Temple — Yatra Highlights' },
  { id: 'kiZ7wjWN_Gs', title: 'Gangotri & Yamunotri — Dham Experience' },
  { id: 'kiZ7wjWN_Gs', title: 'Nepal Muktinath Yatra — Group Tour' },
  { id: 'kiZ7wjWN_Gs', title: 'Kashmir Special Package — Sonia Travels' },
]

/* ─────────────────────────────────────────────
   Instagram Reel URLs from @sonia_travels_
───────────────────────────────────────────────*/
const INSTAGRAM_REELS = [
  'https://www.instagram.com/sonia_travels_/reel/DeBj9GLINew/',
  'https://www.instagram.com/sonia_travels_/reel/DcX_xohTYlw/',
  'https://www.instagram.com/sonia_travels_/reel/DcoKMRfzpc8/',
  'https://www.instagram.com/reel/DZrCBT8Tbf7/',
]

const YT_CHANNEL = 'https://www.youtube.com/@KanishkGupta/videos'
const IG_PROFILE = 'https://www.instagram.com/sonia_travels_/reels/'

// Extract Instagram shortcode for embedding
function getInstagramEmbedInfo(url) {
  if (!url || url.includes('placeholder')) return null
  const match = url.match(/(?:reel|p)\/([A-Za-z0-9_-]+)/)
  if (match && match[1]) {
    const code = match[1]
    return {
      code,
      embedUrl: `https://www.instagram.com/p/${code}/embed/captioned/`,
      directUrl: `https://www.instagram.com/reel/${code}/`,
    }
  }
  return null
}

export default function VideoPage() {
  const [activeTab, setActiveTab] = useState('youtube')
  const [playingId, setPlayingId] = useState(null)

  // Ensure Instagram embed.js processes any blockquotes if available
  useEffect(() => {
    if (activeTab !== 'instagram') return

    const loadAndProcess = () => {
      if (window.instgrm?.Embeds) {
        window.instgrm.Embeds.process()
      } else {
        const existingScript = document.getElementById('ig-embed-script')
        if (!existingScript) {
          const script = document.createElement('script')
          script.id = 'ig-embed-script'
          script.src = 'https://www.instagram.com/embed.js'
          script.async = true
          script.onload = () => {
            if (window.instgrm?.Embeds) window.instgrm.Embeds.process()
          }
          document.body.appendChild(script)
        }
      }
    }

    const timer = setTimeout(loadAndProcess, 150)
    return () => clearTimeout(timer)
  }, [activeTab])

  return (
    <div className="min-h-screen bg-[#fffbf3]">
        <SEO
          title="Sonia Travels | Yatra Videos & Instagram Reels"
        description="Watch YouTube tour videos and Instagram Reels of Char Dham Yatra, Kedarnath, Nepal, and Kashmir tours by Sonia Travels."
        canonical="/videos"
      />
      {/* ── Hero ── */}
      <section className="relative bg-[#081847] text-white overflow-hidden">
      {/* Background image at low opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero4c3d.jpg')",
            opacity: 0.50,
          }}
        />
        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(170deg, #050e2e 0%, #0d1f5c 55%, #1a0a3a 100%)',
            opacity: 0.60,
          }}
        />
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, #ffad13 0%, transparent 50%), radial-gradient(circle at 80% 20%, #f47c20 0%, transparent 40%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#ffad13] mb-5 backdrop-blur-sm">
            🎬 Our Video Channel
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
            Watch Our{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FFF5C0, #FFD700, #FFA800)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Yatra Stories
            </span>
          </h1>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">
            Real pilgrimage experiences — divine temples, Himalayan journeys and happy travellers — captured by the Sonia
            Travels family.
          </p>

          {/* Tab switcher */}
          <div className="mt-8 inline-flex rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm p-1 gap-1">
            <button
              onClick={() => setActiveTab('youtube')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'youtube' ? 'bg-red-600 text-white shadow-lg' : 'text-white/70 hover:text-white'
              }`}
            >
              <YoutubeIcon className="w-4 h-4" />
              YouTube
            </button>
            <button
              onClick={() => setActiveTab('instagram')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'instagram' ? 'text-[#081847] bg-[#ffad13] shadow-lg font-extrabold' : 'text-white/70 hover:text-white'
              }`}
            >
              <InstagramIcon className="w-4 h-4" />
              Instagram Reels
            </button>
          </div>
        </div>
        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 h-8 overflow-hidden">
          <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,32 C360,0 1080,0 1440,32 L1440,32 L0,32 Z" fill="#fffbf3"  />
          </svg>
        </div>
      </section>

      {/* ── YOUTUBE TAB ── */}
      {activeTab === 'youtube' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 p-5 rounded-2xl bg-red-50 border border-red-100">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg shrink-0">
                <YoutubeIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-[#081847] text-lg">@KanishkGupta</p>
                <p className="text-[#60687a] text-sm">YouTube — Yatra vlogs, temple tours & travel guides</p>
              </div>
            </div>
            <a
              href={YT_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition-colors shadow"
            >
              <YoutubeIcon className="w-4 h-4" />
              View All Videos
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {YOUTUBE_VIDEOS.map((vid, i) => (
              <div
                key={i}
                className="group rounded-2xl overflow-hidden border border-[#e8dcc8] bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                {playingId === `yt-${i}` ? (
                  <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube.com/embed/${vid.id}?autoplay=1&rel=0`}
                      title={vid.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div
                    className="relative w-full cursor-pointer"
                    style={{ paddingTop: '56.25%' }}
                    onClick={() => setPlayingId(`yt-${i}`)}
                  >
                    <img
                      className="absolute inset-0 w-full h-full object-cover"
                      src={`https://img.youtube.com/vi/${vid.id}/maxresdefault.jpg`}
                      alt={vid.title}
                      onError={(e) => {
                        e.currentTarget.src = `https://img.youtube.com/vi/${vid.id}/hqdefault.jpg`
                      }}
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      <YoutubeIcon className="w-3 h-3" /> YouTube
                    </div>
                  </div>
                )}
                <div className="p-4">
                  <p className="text-sm font-semibold text-[#081847] line-clamp-2">{vid.title}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-[#60687a]">Sonia Travels</span>
                    <a
                      href={`https://www.youtube.com/watch?v=${vid.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-red-600 font-semibold hover:underline flex items-center gap-1"
                    >
                      Open on YouTube ↗
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={YT_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-bold text-sm shadow-lg bg-red-600 hover:bg-red-700 transition-colors"
            >
              <YoutubeIcon className="w-5 h-5" />
              Subscribe &amp; Watch All Videos on YouTube
            </a>
          </div>
        </section>
      )}

      {/* ── INSTAGRAM TAB ── */}
      {activeTab === 'instagram' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Channel banner */}
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 p-5 rounded-2xl border"
            style={{ background: 'linear-gradient(135deg, #fdf0ff, #fff5f0)', borderColor: '#f3c4f5' }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg shrink-0"
                style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}
              >
                <InstagramIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-[#081847] text-lg">@sonia_travels_</p>
                <p className="text-[#60687a] text-sm">Instagram — Reels, stories &amp; yatra moments</p>
              </div>
            </div>
            <a
              href={IG_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow hover:-translate-y-0.5 transition-transform"
              style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}
            >
              <InstagramIcon className="w-4 h-4" />
              Follow &amp; Watch All Reels
            </a>
          </div>

          {/* Grid of Reels */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {INSTAGRAM_REELS.map((reelUrl, i) => {
              const info = getInstagramEmbedInfo(reelUrl)

              if (!info) {
                /* Placeholder slot */
                return (
                  <div
                    key={i}
                    className="rounded-2xl border-2 border-dashed border-[#e8dcc8] bg-white/60 flex flex-col items-center justify-center gap-3 text-center p-8 min-h-[440px]"
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}
                    >
                      <InstagramIcon className="w-7 h-7 text-white" />
                    </div>
                    <p className="text-[#60687a] text-sm font-medium">Reel #{i + 1}</p>
                    <p className="text-xs text-[#60687a]/70">Paste reel URL in VideoPage.jsx</p>
                    <a
                      href={IG_PROFILE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 text-xs font-semibold px-4 py-2 rounded-xl text-white"
                      style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}
                    >
                      View on Instagram
                    </a>
                  </div>
                )
              }

              /* Active Reel Card */
              return (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden border border-[#e8dcc8] bg-white shadow-lg flex flex-col"
                >
                  <div className="p-3 bg.fdf8f4 border-b border-[#e8dcc8] flex items-center justify-between text-xs font-semibold text-[#081847]">
                    <span className="flex items-center gap-1.5 font-bold">
                      <InstagramIcon className="w-4 h-4 text-pink-600" />
                      Reel #{i + 1} ({info.code})
                    </span>
                    <a
                      href={info.directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-600 hover:underline text-xs flex items-center gap-1 font-bold"
                    >
                      Open in Instagram ↗
                    </a>
                  </div>

                  {/* Embedded Reel iframe */}
                  <div className="relative w-full bg-slate-900" style={{ height: '520px' }}>
                    <iframe
                      src={info.embedUrl}
                      className="w-full h-full border-0"
                      frameBorder="0"
                      scrolling="no"
                      allowTransparency="true"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      title={`Instagram Reel ${info.code}`}
                    />
                  </div>

                  {/* Direct Link Footer */}
                  <div className="p-3 bg-white border-t border-[#e8dcc8] text-center">
                    <a
                      href={info.directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white px-5 py-2.5 rounded-xl transition-transform hover:scale-105 w-full shadow"
                      style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}
                    >
                      <InstagramIcon className="w-4 h-4" />
                      Watch Reel on Instagram
                    </a>
                  </div>
                </div>
              )
            })}
          </div>

          {/* View more CTA */}
          <div className="mt-12 text-center">
            <a
              href={IG_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-bold text-sm shadow-lg hover:-translate-y-0.5 transition-transform"
              style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}
            >
              <InstagramIcon className="w-5 h-5" />
              Follow @sonia_travels_ on Instagram
            </a>
          </div>
        </section>
      )}

      {/* ── Social strip ── */}
      <section className="bg-[#081847] text-white py-12 mt-4">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ fontFamily: 'Cinzel, serif' }}>
            Follow Our Yatra Journey
          </h2>
          <p className="text-white/60 text-sm mb-8">
            Stay connected for live yatra updates, divine moments and travel tips
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={YT_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm bg-red-600 hover:bg-red-700 transition-colors shadow-lg"
            >
              <YoutubeIcon className="w-5 h-5" />
              Subscribe on YouTube
            </a>
            <a
              href={IG_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm shadow-lg hover:-translate-y-0.5 transition-transform"
              style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}
            >
              <InstagramIcon className="w-5 h-5" />
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ─── Icons ─── */
function YoutubeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
    </svg>
  )
}

function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}
