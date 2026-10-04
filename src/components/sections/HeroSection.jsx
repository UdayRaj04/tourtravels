import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { upcomingDepartures } from '../../data/departures'

const WA_URL =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20please%20share%20upcoming%20yatra%20packages%20from%20Delhi.'

const destinations = [
  'Char Dham', 'Nepal', 'Kashmir', 'Gujarat', 'Varanasi', 'Ayodhya',
  'Rajasthan', 'Muktinath', 'Kedarnath', 'Badrinath', 'Meghalaya', 'Assam',
  'Dwarka', 'Somnath', 'Puri', 'Manali', 'Shimla', 'Lumbini',
]

const trustBadges = [
  { icon: '🏆', text: '19+ Years' },
  { icon: '👨‍👩‍👧', text: '500+ Families' },
  { icon: '⭐', text: 'Google 4.9★' },
  { icon: '📅', text: 'Fixed Departures' },
  { icon: '🤲', text: 'Senior-Friendly' },
]

// Orbital mandala SVG
function MandalaSVG({ size = 400, opacity = 0.14, className = '' }) {
  return (
    <div className={`pointer-events-none ${className}`} style={{ width: size, height: size, opacity }}>
      <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
        <circle cx="200" cy="200" r="196" stroke="#ffad13" strokeWidth="0.4" strokeDasharray="4 6" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="160" stroke="#ffad13" strokeWidth="0.4" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="120" stroke="#ffad13" strokeWidth="0.7" strokeDasharray="4 6" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="80" stroke="#ffad13" strokeWidth="0.4" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="40" stroke="#ffad13" strokeWidth="0.4" strokeDasharray="4 6" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="8" fill="#ffad13" fillOpacity="0.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180
          const x2 = 200 + 156 * Math.cos(rad)
          const y2 = 200 + 156 * Math.sin(rad)
          return <line key={angle} x1="200" y1="200" x2={x2} y2={y2} stroke="#ffad13" strokeWidth="0.25" strokeOpacity="0.35" />
        })}
        <circle cx="394" cy="200" r="3" fill="#ffad13" fillOpacity="0.5" />
        <circle cx="200" cy="394" r="3" fill="#ffad13" fillOpacity="0.5" />
        <circle cx="6" cy="200" r="3" fill="#ffad13" fillOpacity="0.5" />
        <circle cx="200" cy="6" r="3" fill="#ffad13" fillOpacity="0.5" />
      </svg>
    </div>
  )
}

export default function HeroSection() {
  const contentRef = useRef(null)
  const next = upcomingDepartures.find((d) => d.active)

  // Content entrance animation
  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    const t = setTimeout(() => {
      el.style.transition = 'opacity 1s ease, transform 1s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden"
      style={{ background: 'transparent' }}
    >
      {/* ── Translucent Glass Overlay (allows 3D WebGL scenery to shine through 100%) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, rgba(8,24,71,0.25), rgba(8,24,71,0.65) 90%), radial-gradient(circle at 15% 20%, rgba(196,82,42,0.2), transparent 45%)',
        }}
      />

      {/* ── Mandala decorations with slow ambient rotation ── */}
      <MandalaSVG
        size={680}
        opacity={0.22}
        className="absolute inset-0 flex items-center justify-center max-w-[90vw] max-h-[90vw] m-auto animate-[spin_120s_linear_infinite]"
      />
      <MandalaSVG
        size={900}
        opacity={0.12}
        className="absolute inset-0 flex items-center justify-center max-w-[120vw] max-h-[120vw] m-auto animate-[spin_180s_linear_infinite_reverse]"
      />

      {/* Ambient glow orbs */}
      <div
        className="absolute top-20 left-[6%] h-56 w-56 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,82,42,0.3), transparent 65%)' }}
      />
      <div
        className="absolute bottom-28 right-[7%] h-72 w-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,173,19,0.25), transparent 60%)' }}
      />

      {/* ── Main content ── */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-14 pt-6 text-center sm:px-6 sm:pt-8"
      >
        {/* Top divider line */}
        <div className="mb-5 h-px w-36 bg-[linear-gradient(90deg,transparent,#ffad13,#f47c20,transparent)] shadow-[0_0_12px_#ffad13]" />

        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ffad13]/40 bg-[#081847]/75 px-5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.45em] text-[#ffad13] backdrop-blur-md shadow-[0_4px_24px_rgba(255,173,19,0.2)]">
          <span className="h-2 w-2 rounded-full bg-[#ffad13] animate-pulse shadow-[0_0_8px_#ffad13]" />
          Fixed Departure Pilgrimage Tours · New Delhi
        </div>

        {/* H1 */}
        <h1
          className="mt-5 text-4xl font-normal leading-[1.18] text-white sm:text-5xl lg:text-6xl xl:text-[72px]"
          style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.03em' }}
        >
          <span className="text-gold-gradient block drop-shadow-[0_4px_20px_rgba(255,173,19,0.3)]">
            Sacred Journeys,
          </span>
          <span className="text-white drop-shadow-md">
            Carried Forward for Families.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 w-full max-w-xs text-base leading-8 text-white/90 sm:max-w-xl sm:text-lg sm:leading-9">
          From New Delhi — pilgrimage tours to <strong className="text-[#ffad13] font-semibold">Char Dham, Kashi, Nepal, Ayodhya</strong>, and other sacred circuits with hotels, meals, and personal guidance.
        </p>

        {/* CTAs */}
        <div className="mt-7 flex w-full max-w-xs flex-col gap-3.5 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f47c20,#c4522a)] border border-[#ffad13]/40 px-9 py-4 text-sm font-bold text-white shadow-[0_18px_50px_rgba(196,82,42,0.5)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(196,82,42,0.7)] sm:w-auto"
          >
            Begin your yatra
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <Link
            to="/trips"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/15 border-[#ffad13]/30 px-9 py-4 text-sm font-bold text-white backdrop-blur-xl transition hover:bg-white/25 hover:border-[#ffad13]/60 sm:w-auto shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
          >
            View all departures
            <svg className="h-4 w-4 text-[#ffad13]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          {/* ── Explore 3D World Button ── */}
          <Link
            to="/explore"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#ffad13]/50 bg-[linear-gradient(135deg,rgba(255,173,19,0.18),rgba(8,24,71,0.55))] px-9 py-4 text-sm font-bold text-[#ffad13] backdrop-blur-xl transition hover:bg-[rgba(255,173,19,0.28)] hover:border-[#ffad13]/80 hover:shadow-[0_0_28px_rgba(255,173,19,0.4)] hover:-translate-y-1 sm:w-auto shadow-[0_8px_32px_rgba(0,0,0,0.35)] group"
          >
            <span className="text-base transition-transform group-hover:rotate-45 duration-500">🧭</span>
            Explore 3D World
          </Link>
        </div>

        {/* Trust badges */}
        <div className="mt-7 flex w-full max-w-xs flex-wrap justify-center gap-2.5 sm:max-w-none">
          {trustBadges.map(({ icon, text }) => (
            <span
              key={text}
              className="rounded-full border border-[#ffad13]/30 bg-[#081847]/60 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition hover:border-[#ffad13]/60 hover:scale-105"
            >
              {icon} {text}
            </span>
          ))}
        </div>
      </div>

      {/* ── Next departure card (desktop only) ── */}
      {next && (
        <div className="absolute bottom-20 right-8 z-20 hidden w-60 xl:right-16 lg:block">
          <div className="rounded-2xl border border-white/20 bg-[#081847]/65 p-5 text-left shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffad13] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffad13]" />
              </span>
              <p className="text-[0.52rem] font-semibold uppercase tracking-[0.3em] text-[#f47c20]">
                Next departure
              </p>
            </div>
            <p
              className="mt-2 text-sm font-normal leading-snug text-white"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {next.tour}
            </p>
            <p className="mt-1 text-xs text-white/70">{next.date}</p>
            <Link
              to={next.url}
              className="mt-4 flex w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,#f47c20,#c4522a)] py-2 text-xs font-bold text-white transition hover:shadow-[0_8px_24px_rgba(196,82,42,0.4)]"
            >
              View details →
            </Link>
          </div>
        </div>
      )}

      {/* ── Bottom destination ticker ── */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-white/15 py-3 bg-[#081847]/50 backdrop-blur-md">
        <div className="marquee-track">
          {[...destinations, ...destinations].map((d, i) => (
            <span
              key={i}
              className="inline-flex shrink-0 items-center gap-3 px-8 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/70"
            >
              <span className="text-[#ffad13]">✦</span>{d}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
