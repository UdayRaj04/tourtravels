import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { World } from '../webgl/World.js'

const THEMES = [
  { id: 'golden', label: '☀️ Day',    active: 'bg-[#ffad13] text-[#081847]' },
  { id: 'sunset', label: '🌅 Sunset', active: 'bg-[#c4522a] text-white' },
  { id: 'night',  label: '🌙 Night',  active: 'bg-[#1e293b] text-white border border-white/20' },
]

export default function ExplorePage() {
  const navigate = useNavigate()
  const containerRef = useRef(null)
  const worldRef = useRef(null)
  const [currentTheme, setCurrentTheme] = useState('golden')
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [hint, setHint] = useState(true)

  useEffect(() => {
    // Lock scroll while on this page
    document.body.style.overflow = 'hidden'

    const container = containerRef.current
    if (!container) return

    let world
    try {
      world = new World(container, () => {})
      worldRef.current = world
      // Auto-enable free explore mode immediately
      world.toggleFreeExplore()
    } catch (e) {
      console.warn('3D Explore init error:', e)
      return
    }

    // Hide the hint after 5s
    const hintTimer = setTimeout(() => setHint(false), 5000)

    return () => {
      clearTimeout(hintTimer)
      document.body.style.overflow = ''
      if (world?.renderer) {
        try {
          world.renderer.dispose()
          if (container.contains(world.renderer.domElement)) {
            container.removeChild(world.renderer.domElement)
          }
        } catch (_) {}
      }
    }
  }, [])

  const handleTheme = (themeId) => {
    worldRef.current?.setLightingPreset(themeId)
    setCurrentTheme(themeId)
  }

  const handleAudio = () => {
    if (!worldRef.current?.audio) return
    const playing = worldRef.current.audio.toggle()
    setIsPlayingAudio(playing)
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-[#060f2a]">
      {/* ── Full-screen 3D Canvas ── */}
      <div
        ref={containerRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* ── Top bar: logo + exit ── */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-5 py-4 bg-gradient-to-b from-[#060f2a]/80 to-transparent pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <img src="/logo.png" alt="Sonia Travels" className="h-10 w-10 rounded-full shadow-lg" />
          <div>
            <p className="text-white font-semibold text-sm leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
              Sonia Travels
            </p>
            <p className="text-[#ffad13] text-[10px] font-semibold uppercase tracking-widest">
              3D World Explorer
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/10 border border-white/25 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xl hover:bg-white/20 hover:border-[#ffad13]/60 transition shadow-xl"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Exit Explorer
        </button>
      </div>

      {/* ── Controls bar (bottom) ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-[#081847]/85 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-full shadow-2xl text-white text-xs">
        {/* Theme switcher */}
        {THEMES.map(({ id, label, active }) => (
          <button
            key={id}
            onClick={() => handleTheme(id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition ${
              currentTheme === id ? active : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {label}
          </button>
        ))}

        <div className="w-px h-4 bg-white/20 mx-1" />

        {/* Audio */}
        <button
          onClick={handleAudio}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition ${
            isPlayingAudio ? 'bg-emerald-600 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
          title="Toggle nature sounds"
        >
          {isPlayingAudio ? '🔊' : '🔇'} Nature Sound
        </button>

        <div className="w-px h-4 bg-white/20 mx-1" />

        {/* Go back home button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold text-[#ffad13] hover:bg-[#ffad13]/15 transition"
        >
          🏠 Home
        </button>
      </div>

      {/* ── Drag hint overlay (auto-hides after 5s) ── */}
      {hint && (
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-4 animate-pulse">
            <div className="bg-[#081847]/75 border border-white/20 backdrop-blur-xl rounded-2xl px-8 py-6 text-center shadow-2xl">
              <p className="text-4xl mb-3">🧭</p>
              <p className="text-white font-semibold text-base" style={{ fontFamily: 'Cinzel, serif' }}>
                Explore the 3D World
              </p>
              <p className="text-white/70 text-sm mt-2">
                🖱️ Drag to rotate &nbsp;·&nbsp; Scroll to zoom &nbsp;·&nbsp; Right-click to pan
              </p>
              <p className="text-white/40 text-xs mt-3">
                Touch: swipe to rotate, pinch to zoom
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
