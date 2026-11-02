import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useAnimationControls } from 'framer-motion'
import { upcomingDepartures } from '../../data/departures'

const WA_BASE = 'https://wa.me/918882027219?text='

export default function DeparturesStrip() {
  const scrollContainerRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

  // Check scroll position for arrow buttons
  const checkScroll = () => {
    const el = scrollContainerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 20)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 20)
  }

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [])

  // Smooth scroll handler
  const scrollBy = (offset) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' })
    }
  }

  return (
    <section className="relative z-20 py-8 overflow-hidden bg-gradient-to-b from-[#050f2c]/95 via-[#081847]/90 to-[#060f2a]/95 backdrop-blur-2xl border-t border-b border-[#ffad13]/25 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      {/* ── Ambient Background Organic Glow Blobs ── */}
      <div className="absolute top-0 left-1/4 w-96 h-36 bg-gradient-to-r from-[#ffad13]/10 to-[#f47c20]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-36 bg-gradient-to-r from-[#0280f5]/15 to-[#ffad13]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top delicate gold gradient laser-line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#ffad13] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Header row with Live Badge & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center flex-wrap gap-3">
            {/* Live radar status pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#132b68]/80 border border-[#ffad13]/40 shadow-[0_0_15px_rgba(255,173,19,0.2)] backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              </span>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#ffad13]">
                Live Fixed Departures 2026
              </span>
            </div>

            {/* <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-white/60 font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10">
              <span className="text-emerald-400 font-bold">✓</span> Ex-Delhi Escorted Groups
            </span> */}
          </div>

          {/* Right Navigation Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs text-white/50 tracking-wide sm:block hidden">
              Swipe
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollBy(-320)}
                disabled={!canScrollLeft}
                aria-label="Previous departures"
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 ${
                  canScrollLeft
                    ? 'border-white/25 bg-white/10 text-white hover:border-[#ffad13] hover:bg-[#ffad13]/20 hover:scale-105 active:scale-95 shadow-md'
                    : 'border-white/10 bg-white/5 text-white/20 cursor-not-allowed'
                }`}
              >
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                onClick={() => scrollBy(320)}
                disabled={!canScrollRight}
                aria-label="Next departures"
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 ${
                  canScrollRight
                    ? 'border-white/25 bg-white/10 text-white hover:border-[#ffad13] hover:bg-[#ffad13]/20 hover:scale-105 active:scale-95 shadow-md'
                    : 'border-white/10 bg-white/5 text-white/20 cursor-not-allowed'
                }`}
              >
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* ── Interactive Horizontal Carousel ── */}
        <div
          ref={scrollContainerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="flex snap-x snap-mandatory gap-4.5 overflow-x-auto pb-4 pt-1 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {upcomingDepartures.map((dep, index) => {
            const dateParts = dep.date.split(' ')
            const dayNum = dateParts[0]
            const monthYear = dateParts.slice(1).join(' ') || '2026'
            const isConfirmed = dep.active
            const waInquiryUrl = `${WA_BASE}${encodeURIComponent(
              `Namaste Sonia Travels, I would like to inquire and reserve seats for the upcoming departure: ${dep.tour} (${dep.date}). Please share the seat availability and itinerary.`
            )}`

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative flex flex-col justify-between min-w-[280px] sm:min-w-[320px] max-w-[340px] shrink-0 snap-start rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.12] via-white/[0.05] to-transparent p-5 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:border-[#ffad13]/70 hover:shadow-[0_20px_45px_rgba(244,124,32,0.25)] transition-all duration-300 hover-shimmer mr-1.5"
              >
                {/* Subtle top card glow */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ffad13]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top Row: Date Badge & Status Indicator */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    {/* Glowing Date Badge */}
                    <div className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#132b68] to-[#081847] border border-[#ffad13]/40 px-3.5 py-2 text-center shadow-md group-hover:border-[#ffad13] transition-colors">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#ffad13]">
                        {monthYear}
                      </span>
                      <span
                        className="text-lg font-black text-white leading-tight"
                        style={{ fontFamily: 'Cinzel, serif' }}
                      >
                        {dayNum}
                      </span>
                    </div>

                    {/* Status Pill */}
                    <div className="text-right">
                      {isConfirmed ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Seats Open
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          Announcing
                        </div>
                      )}
                      
                    </div>
                  </div>

                  {/* Tour Title */}
                  <h3
                    className="text-base font-bold text-white group-hover:text-[#ffad13] transition-colors leading-snug line-clamp-2 mb-2"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {dep.tour}
                  </h3>

                  {/* Micro features pill tags */}
                  {/* <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/10 text-white/70 border border-white/10">
                      🚌 AC Coach
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/10 text-white/70 border border-white/10">
                      🏨 Hotel & Meals
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#ffad13]/10 text-[#ffad13] border border-[#ffad13]/20">
                      ★ Escorted
                    </span>
                  </div> */}
                </div>

                {/* Bottom Action Buttons */}
                <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                  <Link
                    to={dep.url}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white bg-white/10 hover:bg-[#ffad13] hover:text-[#081847] border border-white/15 hover:border-[#ffad13] transition-all duration-200 group/btn"
                  >
                    <span>View Itinerary</span>
                    <svg
                      width="12"
                      height="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                      className="group-hover/btn:translate-x-0.5 transition-transform"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>

                  <a
                    href={waInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Reserve seats for ${dep.tour}`}
                    title="Reserve on WhatsApp"
                    className="w-8 h-8 rounded-xl flex items-center justify-center bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-200 shrink-0"
                  >
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
