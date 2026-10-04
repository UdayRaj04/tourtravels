import { useEffect, useRef, useState } from 'react'
import { World } from '../webgl/World.js'

export default function ThreeDBackground({ onWorldReady }) {
  const containerRef = useRef(null)
  const worldRef = useRef(null)
  const [isExploring, setIsExploring] = useState(false)
  const [currentTheme, setCurrentTheme] = useState('golden')
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let world
    try {
      world = new World(container, () => {})
      worldRef.current = world
      if (onWorldReady) onWorldReady(world)
    } catch (e) {
      console.warn('3D WebGL world init error:', e)
      return
    }

    // Initial scroll position update
    const updateCamera = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min(Math.max(scrollTop / (maxScroll || 1), 0), 1)
      world.updateScrollCamera(progress)
    }
    updateCamera()

    // Scroll-driven camera flight
    window.addEventListener('scroll', updateCamera, { passive: true })

    // Listen for 'Explore 3D World' button events fired from HeroSection
    const onExploreEvent = () => {
      if (!worldRef.current) return
      const exploring = worldRef.current.toggleFreeExplore()
      setIsExploring(exploring)
    }
    window.addEventListener('toggle-3d-explore', onExploreEvent)

    return () => {
      window.removeEventListener('scroll', updateCamera)
      window.removeEventListener('toggle-3d-explore', onExploreEvent)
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

  const handleToggleExplore = () => {
    if (!worldRef.current) return
    const exploring = worldRef.current.toggleFreeExplore()
    setIsExploring(exploring)
  }

  const handleSetTheme = (theme) => {
    if (!worldRef.current) return
    worldRef.current.setLightingPreset(theme)
    setCurrentTheme(theme)
  }

  const handleToggleAudio = () => {
    if (!worldRef.current?.audio) return
    const playing = worldRef.current.audio.toggle()
    setIsPlayingAudio(playing)
  }

  return (
    <>
      {/* ── WebGL Canvas Container ── */}
      <div
        ref={containerRef}
        id="webgl-container"
        className="bg-[#081847]/90 backdrop-blur-md"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          backgroundcolor: '#081847',
          pointerEvents: isExploring ? 'auto' : 'none',
          overflow: 'hidden',
        }}
      />

      {/* ── Interactive 3D Control Floating Bar ── */}
      <div className="fixed bottom-20 left-6 z-40 hidden md:flex items-center gap-2 bg-[#081847]/80 backdrop-blur-md border border-white/15 p-2 rounded-full shadow-2xl text-white text-xs">
        {/* Explore Mode */}
        <button
          onClick={handleToggleExplore}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold transition-all ${
            isExploring
              ? 'bg-[#f47c20] text-white shadow-md'
              : 'bg-white/10 text-white/80 hover:bg-white/20'
          }`}
          title="Toggle 3D Orbit Camera Control"
        >
          <span>🚁</span>
          <span>{isExploring ? 'Exit 3D View' : 'Explore 3D'}</span>
        </button>

        <div className="w-px h-4 bg-white/20" />

        {/* Lighting Themes */}
        <button
          onClick={() => handleSetTheme('golden')}
          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
            currentTheme === 'golden' ? 'bg-[#ffad13] text-[#081847] font-bold' : 'text-white/70 hover:text-white'
          }`}
        >
          ☀️ Day
        </button>
        <button
          onClick={() => handleSetTheme('sunset')}
          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
            currentTheme === 'sunset' ? 'bg-[#c4522a] text-white font-bold' : 'text-white/70 hover:text-white'
          }`}
        >
          🌅 Sunset
        </button>
        <button
          onClick={() => handleSetTheme('night')}
          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
            currentTheme === 'night' ? 'bg-[#1e293b] text-white font-bold border border-white/20' : 'text-white/70 hover:text-white'
          }`}
        >
          🌙 Night
        </button>

        <div className="w-px h-4 bg-white/20" />

        {/* Audio Nature Sound */}
        <button
          onClick={handleToggleAudio}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] transition ${
            isPlayingAudio ? 'bg-emerald-600 text-white font-bold' : 'text-white/70 hover:text-white'
          }`}
          title="Toggle Nature Sound (Breeze & Birds)"
        >
          <span>{isPlayingAudio ? '🔊' : '🔇'}</span>
          <span>Nature</span>
        </button>
      </div>
    </>
  )
}
