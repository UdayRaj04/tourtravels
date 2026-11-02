import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Typed from 'typed.js'
import { upcomingDepartures } from '../../data/departures'

const WA_URL =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20please%20share%20upcoming%20yatra%20packages.'

const destinations = [
  'Char Dham', 'Nepal', 'Kashmir', 'Gujarat', 'Varanasi', 'Ayodhya',
  'Rajasthan', 'Muktinath', 'Kedarnath', 'Badrinath', 'Meghalaya', 'Assam',
  'Dwarka', 'Somnath', 'Puri', 'Manali', 'Shimla', 'Lumbini',
]

const popularChips = [
  { label: 'Char Dham Yatra', url: '/trips/chardham-yatra' },
  { label: 'Nepal Muktinath', url: '/trips/nepal-yatra' },
  { label: 'Gujarat Jyotirlinga', url: '/trips/delhi-gujarat-somnath-dwarka-yatra' },
  { label: 'Kashi & Ayodhya', url: '/trips/delhi-ayodhya-varanasi-yatra' },
  { label: 'Kashmir Paradise', url: '/trips/srinagar-gulmarg-pahalgam-kashmir-special' },
]

const trustBadges = [
  { icon: '🏆', text: '19+ Years of Devotion' },
  { icon: '👨‍👩‍👧', text: '500+ Families Blessed' },
  { icon: '⭐', text: 'Google 4.9★ Rating' },
  { icon: '📅', text: 'Guaranteed Departures' },
  { icon: '🤲', text: 'Senior-First Care' },
]

// Orbital sacred mandala decoration
function MandalaSVG({ size = 400, opacity = 0.14, className = '' }) {
  return (
    <div className={`pointer-events-none ${className}`} style={{ width: size, height: size, opacity }}>
      <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
        <circle cx="200" cy="200" r="196" stroke="#ffad13" strokeWidth="0.5" strokeDasharray="4 6" strokeOpacity="0.7" />
        <circle cx="200" cy="200" r="160" stroke="#ffad13" strokeWidth="0.4" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="120" stroke="#ffad13" strokeWidth="0.8" strokeDasharray="4 6" strokeOpacity="0.7" />
        <circle cx="200" cy="200" r="80" stroke="#ffad13" strokeWidth="0.5" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="40" stroke="#ffad13" strokeWidth="0.4" strokeDasharray="4 6" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="8" fill="#ffad13" fillOpacity="0.6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180
          const x2 = 200 + 156 * Math.cos(rad)
          const y2 = 200 + 156 * Math.sin(rad)
          return <line key={angle} x1="200" y1="200" x2={x2} y2={y2} stroke="#ffad13" strokeWidth="0.3" strokeOpacity="0.4" />
        })}
        <circle cx="394" cy="200" r="3" fill="#ffad13" fillOpacity="0.6" />
        <circle cx="200" cy="394" r="3" fill="#ffad13" fillOpacity="0.6" />
        <circle cx="6" cy="200" r="3" fill="#ffad13" fillOpacity="0.6" />
        <circle cx="200" cy="6" r="3" fill="#ffad13" fillOpacity="0.6" />
      </svg>
    </div>
  )
}

export default function HeroSection() {
  const typedElement = useRef(null)
  const typedInstance = useRef(null)
  const next = upcomingDepartures.find((d) => d.active)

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
      typeSpeed: 55,
      backSpeed: 28,
      backDelay: 1400,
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
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden"
      style={{ background: 'transparent' }}
    >
      {/* ── Translucent Gradient Glass Atmosphere (allows 3D WebGL background to radiate through) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(8,24,71,0.2) 0%, rgba(8,24,71,0.72) 85%), radial-gradient(circle at 20% 25%, rgba(244,124,32,0.22), transparent 50%), radial-gradient(circle at 80% 30%, rgba(255,173,19,0.18), transparent 55%)',
        }}
      />

      {/* ── Ambient Floating Color Auras ── */}
      <div className="absolute top-16 left-[5%] h-72 w-72 rounded-full organic-orb-saffron blur-[110px] pointer-events-none animate-aura-breath" />
      <div className="absolute top-24 right-[8%] h-80 w-80 rounded-full organic-orb-gold blur-[120px] pointer-events-none animate-aura-breath" style={{ animationDelay: '3s' }} />
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 h-64 w-[600px] rounded-full organic-orb-blue blur-[130px] pointer-events-none" />

      {/* ── Rotating Sacred Mandalas ── */}
      <MandalaSVG
        size={720}
        opacity={0.24}
        className="absolute inset-0 flex items-center justify-center max-w-[92vw] max-h-[92vw] m-auto animate-[spin_110s_linear_infinite]"
      />
      <MandalaSVG
        size={960}
        opacity={0.14}
        className="absolute inset-0 flex items-center justify-center max-w-[125vw] max-h-[125vw] m-auto animate-[spin_170s_linear_infinite_reverse]"
      />

      {/* ── Floating Left Hero Badge (Desktop) ── */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute left-6 xl:left-12 top-32 z-20 hidden lg:flex items-center gap-3 rounded-2xl border border-white/20 bg-[#081847]/70 p-3.5 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.35)] animate-float-slow hover:border-[#ffad13]/60 transition-colors"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-xl shadow-md">
          🕉️
        </div>
        <div className="text-left">
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-white">4.9 / 5.0</span>
            <span className="text-[#ffad13] text-xs">★★★★★</span>
          </div>
          <p className="text-[10px] text-white/70 uppercase tracking-wider font-semibold">500+ Indian Families</p>
        </div>
      </motion.div>

      {/* ── Main Content Container ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-10 pb-16 sm:px-6 sm:pt-14 text-center"
      >
        {/* Top Sacred Shimmer Divider */}
        <div className="mb-6 flex items-center gap-3">
          <div className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent via-[#ffad13] to-transparent shadow-[0_0_10px_#ffad13]" />
          <span className="text-xs text-[#ffad13] animate-pulse">✦ ॐ ✦</span>
          <div className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent via-[#ffad13] to-transparent shadow-[0_0_10px_#ffad13]" />
        </div>

        {/* Eyebrow Pill Badge */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#ffad13]/40 bg-[#081847]/80 px-5 py-2 text-[0.65rem] sm:text-xs font-bold uppercase tracking-[0.38em] text-[#ffad13] backdrop-blur-xl shadow-[0_0_25px_rgba(255,173,19,0.25)] hover:border-[#ffad13]/80 transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffad13] opacity-80" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffad13] shadow-[0_0_8px_#ffad13]" />
          </span>
          <span>Fixed Departure Pilgrimages · Ex-New Delhi</span>
        </motion.div>

        {/* ── H1 Title with Bebas Neue Font & Radiant Accents ── */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mt-2 text-5xl font-black leading-[1.02] tracking-wider text-white sm:text-7xl md:text-8xl lg:text-[100px] uppercase drop-shadow-[0_8px_30px_rgba(0,0,0,0.7)]"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Explore{' '}
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#ffad13] via-[#f47c20] to-[#ff8c30] drop-shadow-[0_4px_25px_rgba(244,124,32,0.6)]">
            India
          </span>
          <br />
          With{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47c20] to-[#ffad13] drop-shadow-[0_4px_25px_rgba(244,124,32,0.5)]">
            Sonia
          </span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] to-[#0280f5] drop-shadow-[0_4px_25px_rgba(2,128,245,0.6)]">
            Travels
          </span>
        </motion.h1>

        {/* ── Subtitle with Glassmorphic Typing Container ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-5 max-w-2xl px-5 py-2.5 rounded-full border border-white/15 bg-[#081847]/65 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
        >
          <p className="text-sm sm:text-lg md:text-xl font-medium leading-relaxed text-white/95">
            Your journey starts with{' '}
            <span
              ref={typedElement}
              className="typing-text font-bold text-[#ffad13] drop-shadow-[0_0_15px_rgba(255,173,19,0.7)]"
            ></span>
          </p>
        </motion.div>

        {/* ── Social Media Channels Row ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 flex items-center justify-center gap-3"
        >
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Sonia Travels"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#25D366] hover:border-[#25D366] text-white shadow-lg backdrop-blur-md hover:scale-115 active:scale-95 transition-all duration-300 group"
            title="Chat on WhatsApp"
          >
            <svg width="19" height="19" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
          <a
            href="mailto:soniatravels1003@gmail.com"
            aria-label="Email Sonia Travels"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#ea4335] hover:border-[#ea4335] text-white shadow-lg backdrop-blur-md hover:scale-115 active:scale-95 transition-all duration-300 group"
            title="Send Email"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/Soniatravels01"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Page"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#1877F2] hover:border-[#1877F2] text-white shadow-lg backdrop-blur-md hover:scale-115 active:scale-95 transition-all duration-300 group"
            title="Facebook"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/sonia_travels_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Profile"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-pink-400 text-white shadow-lg backdrop-blur-md hover:scale-115 active:scale-95 transition-all duration-300 group"
            title="Instagram"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.35 3.608 1.325.975.975 1.263 2.242 1.325 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.35 2.633-1.325 3.608-.975.975-2.242 1.263-3.608 1.325-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.35-3.608-1.325-.975-.975-1.263-2.242-1.325-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.35-2.633 1.325-3.608.975-.975 2.242-1.263 3.608-1.325C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.773.131 4.602.417 3.635 1.385 2.668 2.352 2.382 3.523 2.323 4.802.013 8.332 0 8.741 0 12c0 3.259.013 3.668.072 4.948.059 1.279.345 2.45 1.312 3.417.967.967 2.138 1.253 3.417 1.312C8.332 23.987 8.741 24 12 24c3.259 0 3.668-.013 4.948-.072 1.279-.059 2.45-.345 3.417-1.312.967-.967 1.253-2.138 1.312-3.417.059-1.28.072-1.689.072-4.948 0-3.259-.013-3.668-.072-4.948-.059-1.279-.345-2.45-1.312-3.417-.967-.967-2.138-1.253-3.417-1.312C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
            </svg>
          </a>
          <a
            href="https://www.youtube.com/@KanishkGupta/videos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube Channel"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:bg-[#FF0000] hover:border-[#FF0000] text-white shadow-lg backdrop-blur-md hover:scale-115 active:scale-95 transition-all duration-300 group"
            title="Watch on YouTube"
          >
            <svg width="19" height="19" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </motion.div>

        {/* ── Magnetic Action Buttons (CTAs) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.6 }}
          className="mt-8 flex w-full max-w-md flex-col gap-3.5 sm:max-w-none sm:flex-row sm:justify-center items-center"
        >
          {/* Primary CTA */}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#f47c20] via-[#ffad13] to-[#c4522a] px-9 py-4 text-sm font-black text-white shadow-[0_16px_45px_rgba(244,124,32,0.45)] hover:shadow-[0_20px_55px_rgba(244,124,32,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
          >
            {/* Shimmer sweep */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000" />
            <span className="tracking-wide uppercase text-xs font-extrabold">Begin Your Yatra</span>
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          {/* Secondary CTA */}
          <Link
            to="/trips"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-8 py-4 text-xs font-bold text-white uppercase tracking-wider backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:bg-white/20 hover:border-[#ffad13]/80 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>View All Departures</span>
            <svg className="h-4 w-4 text-[#ffad13]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>

          {/* 3D Explorer Button */}
          <Link
            to="/explore"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#ffad13]/60 bg-gradient-to-r from-[#ffad13]/20 via-[#081847]/70 to-[#0280f5]/20 px-8 py-4 text-xs font-bold text-[#ffad13] uppercase tracking-wider backdrop-blur-xl shadow-[0_8px_30px_rgba(255,173,19,0.2)] hover:border-[#ffad13] hover:shadow-[0_0_35px_rgba(255,173,19,0.5)] hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span className="text-base transition-transform group-hover:rotate-45 duration-500">🧭</span>
            <span>Explore 3D World</span>
          </Link>
        </motion.div>

        {/* ── Popular Circuit Quick-Pills ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-2 max-w-3xl"
        >
          <span className="text-[11px] font-bold text-white/50 uppercase tracking-widest mr-1">Popular:</span>
          {popularChips.map((chip) => (
            <Link
              key={chip.label}
              to={chip.url}
              className="text-[11px] font-semibold text-white/80 px-3 py-1 rounded-full bg-white/10 border border-white/15 hover:border-[#ffad13] hover:text-[#ffad13] hover:bg-white/15 backdrop-blur-md transition-all duration-200"
            >
              {chip.label}
            </Link>
          ))}
        </motion.div>

        {/* ── Trust Badges Strip ── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex w-full max-w-xs flex-wrap justify-center gap-2 sm:max-w-none"
        >
          {trustBadges.map(({ icon, text }) => (
            <span
              key={text}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#081847]/70 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl shadow-[0_6px_20px_rgba(0,0,0,0.3)] hover:border-[#ffad13]/50 hover:scale-105 transition-all duration-200"
            >
              <span className="text-sm">{icon}</span>
              <span>{text}</span>
            </span>
          ))}
        </motion.div> */}
      </motion.div>

      {/* ── Floating Next Departure Glass Card (Desktop Right) ── */}
      {next && (
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="absolute bottom-20 right-6 xl:right-12 z-20 hidden lg:block w-64 animate-float-reverse"
        >
          <div className="rounded-3xl border border-[#ffad13]/30 bg-gradient-to-b from-[#081847]/85 to-[#050f2c]/90 p-5 text-left shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl hover:border-[#ffad13] transition-colors group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffad13] opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffad13]" />
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#ffad13]">
                  Next Departure
                </p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                Active
              </span>
            </div>

            <p
              className="mt-2.5 text-sm font-bold leading-snug text-white group-hover:text-[#ffad13] transition-colors line-clamp-2"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {next.tour}
            </p>

            <div className="mt-2 flex items-center justify-between text-xs text-white/70">
              <span>📅 {next.date}</span>
              {/* <span className="text-emerald-400 font-semibold">Ex-Delhi</span> */}
            </div>

            <Link
              to={next.url}
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f47c20] to-[#ffad13] py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(244,124,32,0.35)] hover:scale-102 active:scale-98 transition-all"
            >
              <span>View Itinerary</span>
              <span>→</span>
            </Link>
          </div>
        </motion.div>
      )}

      {/* ── Bottom Marquee Destination Ticker Ribbon ── */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-white/15 py-3 bg-[#081847]/65 backdrop-blur-xl">
        <div className="marquee-track">
          {[...destinations, ...destinations, ...destinations].map((d, i) => (
            <span
              key={i}
              className="inline-flex shrink-0 items-center gap-3.5 px-7 text-[0.65rem] font-bold uppercase tracking-[0.28em] text-white/80 hover:text-[#ffad13] transition-colors"
            >
              <span className="text-[#ffad13] drop-shadow-[0_0_6px_#ffad13]">✦</span>
              {d}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
