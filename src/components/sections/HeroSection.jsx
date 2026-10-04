import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Typed from 'typed.js'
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
  const typedElement = useRef(null)
  const typedInstance = useRef(null)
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

  // Typed.js typewriter effect
  useEffect(() => {
    if (!typedElement.current) return

    typedInstance.current = new Typed(typedElement.current, {
      strings: [
        'Discover Incredible India',
        'Customized Tour Packages',
        'Family & Group Holidays',
        'Honeymoon Getaways',
        'Pilgrimage & Spiritual Tours',
        'Hotel & Transport Solutions',
        'Your Journey, Our Responsibility',
      ],
      typeSpeed: 60,
      backSpeed: 30,
      backDelay: 1200,
      loop: true,
      cursorChar: '|',
    })

    return () => {
      if (typedInstance.current) {
        typedInstance.current.destroy()
      }
    }
  }, [])

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg"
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
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ffad13]/40 bg-[#081847]/75 px-5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.45em] text-[#ffad13] backdrop-blur-md shadow-[0_4px_24px_rgba(255,173,19,0.2)]">
          <span className="h-2 w-2 rounded-full bg-[#ffad13] animate-pulse shadow-[0_0_8px_#ffad13]" />
          Fixed Departure Pilgrimage Tours · New Delhi
        </div>

        {/* H1 Title using Bebas Neue font */}
        <h1
          className="mt-6 text-5xl font-bold leading-[1.05] tracking-wider text-white sm:text-6xl md:text-7xl lg:text-8xl xl:text-[92px] uppercase drop-shadow-lg"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Explore 
          <span className="text-[#f47c20] drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"> India</span><br /> With <span className="text-[#f47c20] drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"> Sonia </span><span className="text-[#0280f5] drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]">Travels</span>
        </h1>

        {/* Subtitle with Typed.js Effect */}
        <p className="mt-5 text-lg font-medium leading-relaxed text-white/95 sm:text-xl md:text-2xl lg:text-3xl max-w-3xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
          Your journey starts with{' '}
          <span
            ref={typedElement}
            className="typing-text font-bold text-[#ffad13] drop-shadow-[0_2px_12px_rgba(255,173,19,0.5)]"
          ></span>
        </p>

        {/* ── Social Media Links (as in footer) ── */}
        <div className="mt-6 flex items-center justify-center gap-3.5">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#25D366] hover:border-[#25D366] text-white shadow-lg backdrop-blur-md hover:scale-110 transition-all duration-300 group"
            title="WhatsApp"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
          <a
            href="mailto:soniatravels1003@gmail.com"
            aria-label="Email"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#ea4335] hover:border-[#ea4335] text-white shadow-lg backdrop-blur-md hover:scale-110 transition-all duration-300 group"
            title="Email"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/Soniatravels01"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#1877F2] hover:border-[#1877F2] text-white shadow-lg backdrop-blur-md hover:scale-110 transition-all duration-300 group"
            title="Facebook"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z"/>
            </svg>
          </a>
          <a
            href="https://www.instagram.com/sonia_travels_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#E4405F] hover:border-[#E4405F] text-white shadow-lg backdrop-blur-md hover:scale-110 transition-all duration-300 group"
            title="Instagram"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.35 3.608 1.325.975.975 1.263 2.242 1.325 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.35 2.633-1.325 3.608-.975.975-2.242 1.263-3.608 1.325-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.35-3.608-1.325-.975-.975-1.263-2.242-1.325-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.35-2.633 1.325-3.608.975-.975 2.242-1.263 3.608-1.325C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.773.131 4.602.417 3.635 1.385 2.668 2.352 2.382 3.523 2.323 4.802.013 8.332 0 8.741 0 12c0 3.259.013 3.668.072 4.948.059 1.279.345 2.45 1.312 3.417.967.967 2.138 1.253 3.417 1.312C8.332 23.987 8.741 24 12 24c3.259 0 3.668-.013 4.948-.072 1.279-.059 2.45-.345 3.417-1.312.967-.967 1.253-2.138 1.312-3.417.059-1.28.072-1.689.072-4.948 0-3.259-.013-3.668-.072-4.948-.059-1.279-.345-2.45-1.312-3.417-.967-.967-2.138-1.253-3.417-1.312C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
            </svg>
          </a>
          <a
            href="https://www.youtube.com/@KanishkGupta/videos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#FF0000] hover:border-[#FF0000] text-white shadow-lg backdrop-blur-md hover:scale-110 transition-all duration-300 group"
            title="YouTube"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
        </div>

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
