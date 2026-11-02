import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const statsData = [
  {
    value: 500,
    suffix: '+',
    label: 'Pilgrim Families',
    subtext: 'Blessed across Delhi-NCR & India',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    color: 'from-amber-400 to-orange-500',
    aura: 'rgba(255,173,19,0.25)',
  },
  {
    value: 19,
    suffix: '+',
    label: 'Years of Devotion',
    subtext: 'Continuous spiritual service since 2006',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    color: 'from-orange-500 to-amber-400',
    aura: 'rgba(244,124,32,0.25)',
  },
  {
    value: 10,
    suffix: '+',
    label: 'Sacred Circuits',
    subtext: 'Char Dham, Nepal, Gujarat & beyond',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    color: 'from-yellow-400 to-amber-500',
    aura: 'rgba(255,215,0,0.25)',
  },
  {
    value: 4.9,
    suffix: '★',
    isDecimal: true,
    label: 'Google Rating',
    subtext: 'Rated 5 stars by traveling families',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ),
    color: 'from-amber-300 to-yellow-500',
    aura: 'rgba(255,193,7,0.25)',
  },
]

function CounterItem({ stat, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let startTime = null
    const duration = 1800 // ms
    const target = stat.value

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      const current = easedProgress * target

      if (stat.isDecimal) {
        setDisplayValue(parseFloat(current.toFixed(1)))
      } else {
        setDisplayValue(Math.floor(current))
      }

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setDisplayValue(target)
      }
    }

    requestAnimationFrame(step)
  }, [isInView, stat.value, stat.isDecimal])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
      className="group relative flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.12] via-white/[0.05] to-transparent p-7 backdrop-blur-2xl shadow-[0_16px_40px_rgba(0,0,0,0.35)] hover:border-[#ffad13]/60 hover:shadow-[0_24px_60px_rgba(244,124,32,0.22)] transition-all duration-300 hover-shimmer"
    >
      {/* Dynamic ambient card aura */}
      <div
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 pointer-events-none"
        style={{ background: stat.aura }}
      />

      {/* Top delicate line highlight */}
      <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:via-[#ffad13]/80 transition-colors" />

      {/* Card Header: Icon & Category */}
      <div className="flex items-center justify-between mb-6">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${stat.color} shadow-lg shadow-orange-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
        >
          {stat.icon}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#ffad13] px-3 py-1 rounded-full bg-white/5 border border-white/10 group-hover:border-[#ffad13]/40 transition-colors">
          Verified
        </span>
      </div>

      {/* Animated Number Counter */}
      <div>
        <div className="flex items-baseline gap-1">
          <span
            className="text-5xl sm:text-6xl font-black text-white tracking-tight"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {displayValue}
          </span>
          <span className="text-3xl sm:text-4xl font-extrabold text-[#ffad13] animate-pulse">
            {stat.suffix}
          </span>
        </div>

        <h3
          className="text-base font-bold text-white mt-2 group-hover:text-[#ffad13] transition-colors"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          {stat.label}
        </h3>

        <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
          {stat.subtext}
        </p>
      </div>

      {/* Bottom glowing indicator */}
      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Realtime Record
        </span>
        <span className="font-semibold text-white/80 group-hover:text-white transition-colors">
          Excellence →
        </span>
      </div>
    </motion.div>
  )
}

export default function StatsSection() {
  return (
    <section className="relative z-20 py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-[#060f2a]/75 via-[#081847]/90 to-[#050f2c]/75 backdrop-blur-2xl text-white border-b border-white/10">
      {/* ── Vibrant Organic Ambient Gradient Blobs ── */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[450px] h-[450px] rounded-full organic-orb-saffron blur-[120px] pointer-events-none animate-aura-breath" />
      <div className="absolute top-1/3 right-10 w-[420px] h-[420px] rounded-full organic-orb-gold blur-[120px] pointer-events-none animate-aura-breath" style={{ animationDelay: '4s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#132b68]/80 border border-[#ffad13]/40 shadow-[0_0_20px_rgba(255,173,19,0.25)] backdrop-blur-md mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#ffad13] animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#ffad13]">
              Trusted Since 2006 • Karol Bagh, New Delhi
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Thousands of Families.<br className="hidden sm:inline" />
            <span className="text-gold-gradient">Every Sacred Circuit.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl mx-auto"
          >
            Numbers reflecting two decades of unflinching devotion, punctuality, and heartfelt hospitality on India's most holy pilgrimages.
          </motion.p>
        </div>

        {/* ── 4 Stats Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {statsData.map((stat, i) => (
            <CounterItem key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* ── Trust Ribbon Bar ── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-wrap items-center justify-around gap-4 text-center sm:text-left"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🕉️</span>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">100% Satvik Meals</p>
              <p className="text-[11px] text-white/50">Hygienic pure vegetarian cuisine</p>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10" />

          <div className="flex items-center gap-2.5">
            <span className="text-xl">🧓</span>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Senior-First Care</p>
              <p className="text-[11px] text-white/50">Comfort pace & ground floor priority</p>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10" />

          <div className="flex items-center gap-2.5">
            <span className="text-xl">📍</span>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Direct Delhi Departure</p>
              <p className="text-[11px] text-white/50">Board comfortably from central Delhi</p>
            </div>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10" />

          <div className="flex items-center gap-2.5">
            <span className="text-xl">🛡️</span>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Transparent & Safe</p>
              <p className="text-[11px] text-white/50">No hidden fares or sudden extras</p>
            </div>
          </div>
        </motion.div> */}
      </div>
    </section>
  )
}
