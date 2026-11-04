import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

const WA_URL =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20I%20would%20like%20to%20know%20more%20about%20your%20upcoming%20Trips.'
const PHONE_DISPLAY = '+91 88820 27219'

const pillars = [
  {
    num: '01',
    icon: '🕉️',
    title: '19+ Years of Devotion',
    desc: 'Over two decades of organising sacred pilgrimages with precision, deep Vedic reverence, and authentic hospitality.',
    highlights: [
      'Serving pilgrims since 2006',
      'Over 500+ happy Indian families',
      'Direct guidance from Delhi founders',
    ],
    badgeColor: 'border-amber-400/40 text-amber-300',
    glowColor: 'rgba(255,173,19,0.22)',
  },
  {
    num: '02',
    icon: '👨‍👩‍👧',
    title: 'Family-First Planning',
    desc: 'Itineraries crafted with elder comfort at heart — unhurried schedules, handpicked hotels, and satvik vegetarian food.',
    highlights: [
      'Senior-friendly walking pace',
      'Ground floor hotel allocations',
      'Pure satvik vegetarian meals',
    ],
    badgeColor: 'border-orange-400/40 text-orange-300',
    glowColor: 'rgba(244,124,32,0.22)',
  },
  {
    num: '03',
    icon: '📍',
    title: 'Fixed Departures from Delhi',
    desc: 'No last-minute cancellations or waiting for quotas. Fixed dates from central Karol Bagh with 100% transparent pricing.',
    highlights: [
      'Guaranteed fixed departure dates',
      'Modern sanitized luxury AC coaches',
      'Zero hidden surcharges or surprise costs',
    ],
    badgeColor: 'border-yellow-400/40 text-yellow-300',
    glowColor: 'rgba(255,215,0,0.2)',
  },
  {
    num: '04',
    icon: '🎤',
    title: 'Personal Tour Manager',
    desc: 'An experienced tour escort accompanies your group from Delhi departure till safe return home.',
    highlights: [
      'Escort travels on the coach with you',
      'Temple darshan & queue facilitation',
      '24×7 on-trip medical & family helpline',
    ],
    badgeColor: 'border-emerald-400/40 text-emerald-300',
    glowColor: 'rgba(52,211,153,0.2)',
  },
]

function InteractivePillarCard({ item, index }) {
  const cardRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.14 }}
      whileHover={{ y: -10, transition: { duration: 0.25 } }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.12] via-white/[0.05] to-transparent p-7 sm:p-8 backdrop-blur-2xl shadow-[0_16px_40px_rgba(0,0,0,0.35)] hover:border-[#ffad13]/60 hover:shadow-[0_24px_60px_rgba(244,124,32,0.22)] transition-all duration-300 overflow-hidden hover-shimmer"
    >
      {/* ── Dynamic Mouse Flashlight Spotlight ── */}
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,173,19,0.18), transparent 70%)`,
          }}
        />
      )}

      {/* Ambient background glow circle */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-36 h-36 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500"
        style={{ background: item.glowColor }}
      />

      {/* Top Card Header: Icon & Pillar Badge */}
      <div>
        <div className="flex items-center justify-between mb-6">
          {/* Animated floating icon */}
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br from-[#132b68] to-[#081847] border border-white/20 shadow-md group-hover:border-[#ffad13]/80 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
            {item.icon}
          </div>

          {/* Pillar Index */}
          <span
            className={`text-xs font-bold uppercase tracking-[0.25em] px-3.5 py-1 rounded-full bg-white/5 border ${item.badgeColor} backdrop-blur-sm`}
          >
            Pillar {item.num}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-xl font-bold text-white group-hover:text-[#ffad13] transition-colors leading-snug mb-3"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-white/70 text-sm leading-relaxed mb-6">
          {item.desc}
        </p>

        {/* Key Points Checklist */}
        {/* <ul className="space-y-2.5 pt-4 border-t border-white/10">
          {item.highlights.map((point, idx) => (
            <li key={idx} className="flex items-center gap-2.5 text-xs text-white/85">
              <span className="w-4 h-4 rounded-full flex items-center justify-center bg-[#ffad13]/20 text-[#ffad13] text-[10px] font-bold shrink-0">
                ✓
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul> */}
      </div>

      {/* Card Footer Indicator */}
      <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
        <span className="font-semibold text-white/75 group-hover:text-[#ffad13] transition-colors">
          Sonia Travels Standard
        </span>
        <span className="text-sm transition-transform group-hover:translate-x-1 duration-200 text-[#ffad13]">
          →
        </span>
      </div>
    </motion.div>
  )
}

export default function WhyUsSection() {
  return (
    <section className="relative z-20 py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-[#060f2a]/60 via-[#081847]/90 to-[#060f2a]/95 backdrop-blur-2xl text-white border-t border-b border-white/10">
      {/* ── Vibrant Organic Ambient Gradient Blobs ── */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full organic-orb-blue blur-[140px] pointer-events-none animate-aura-breath" />
      <div className="absolute bottom-1/4 right-1/4 w-[480px] h-[480px] rounded-full organic-orb-saffron blur-[130px] pointer-events-none animate-aura-breath" style={{ animationDelay: '3.5s' }} />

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
              Why Families Trust Sonia Travels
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
            A Journey of <span className="text-saffron-gradient">Trust and Devotion</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl mx-auto"
          >
            Pilgrimage is not mere sightseeing. It is an inner transformation where peace of mind, elder safety, and pure devotion must lead every single mile.
          </motion.p>
        </div>

        {/* ── 4 Pillar Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {pillars.map((item, index) => (
            <InteractivePillarCard key={item.title} item={item} index={index} />
          ))}
        </div>

        {/* ── Reassurance Banner with Direct Call / WhatsApp ── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 p-8 sm:p-10 rounded-3xl border border-[#ffad13]/30 bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-white/[0.08] backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ffad13] to-transparent" />

          <div className="text-center md:text-left max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ffad13] block mb-2">
              Our Solemn Promise
            </span>
            <p
              className="text-lg sm:text-2xl font-bold text-white leading-snug"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              "Every pilgrimage is arranged as if escorting our own family elders to the sanctum sanctorum."
            </p>
            <p className="text-xs sm:text-sm text-white/60 mt-2">
              Have questions about altitude, senior suitability, or dates? Speak directly with our Delhi team.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#25D366] to-[#128C7E] shadow-[0_10px_25px_rgba(37,211,102,0.35)] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>Consult on WhatsApp</span>
            </a>

            <a
              href="tel:8882027219"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white border border-[#ffad13]/50 bg-white/10 hover:bg-white/20 transition-all duration-200"
            >
              <span>Call {PHONE_DISPLAY}</span>
            </a>
          </div>
        </motion.div> */}
      </div>
    </section>
  )
}
