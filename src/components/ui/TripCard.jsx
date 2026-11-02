import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'

const WA_BASE =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20I%20am%20interested%20in%20'

export default function TripCard({ trip, index = 0 }) {
  const {
    title,
    subtitle,
    category,
    duration,
    price,
    status,
    nextDeparture,
    image,
    detailUrl,
  } = trip

  const cardRef = useRef(null)
  const isOpen = status === 'open'
  const waText = encodeURIComponent(`${title} (${duration}). Please share the detailed itinerary and next departure availability.`)
  const waUrl = WA_BASE + waText

  // Scroll-reveal animation
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          card.style.opacity = '1'
          card.style.transform = 'translateY(0)'
          observer.unobserve(card)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  // 3D card tilt on mouse move
  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)'
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col justify-between h-full overflow-hidden rounded-[2rem] border border-[#ffad13]/25 bg-gradient-to-b from-white via-[#fffdf9] to-[#fffbf3] backdrop-blur-xl shadow-[0_16px_40px_rgba(8,24,71,0.1)] hover:border-[#ffad13] hover:shadow-[0_24px_60px_rgba(244,124,32,0.22)] transition-all duration-300 hover-shimmer"
      style={{
        opacity: 0,
        transform: 'translateY(24px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.35s ease, border-color 0.35s ease',
        transitionDelay: `${index * 75}ms`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* ── Top Image Container ── */}
      <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-[#081847]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          loading="lazy"
        />

        {/* Multi-layer gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#081847] via-[#081847]/30 to-transparent opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

        {/* Top Badges Row */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
          {/* Category Pill */}
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#081847]/80 text-[#ffad13] border border-[#ffad13]/30 backdrop-blur-md shadow-md">
            <span>✈️</span>
            <span className="truncate max-w-[140px] sm:max-w-[180px]">{category}</span>
          </span>

          {/* Status Badge */}
          {isOpen ? (
            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-[#ffad13] to-[#f47c20] text-white border border-white/40 shadow-[0_4px_16px_rgba(244,124,32,0.45)] backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>Open Batch</span>
            </span>
          ) : (
            <span className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/20 text-white/90 border border-white/25 backdrop-blur-md">
              Upcoming Soon
            </span>
          )}
        </div>

        {/* Rating Floating Badge */}
        {/* <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-[11px] font-bold text-white shadow-md">
          <span className="text-[#ffad13]">★</span>
          <span>4.9</span>
          <span className="text-white/60 text-[9px]">(550+ Reviews)</span>
        </div> */}

        {/* Image Bottom Title Banner */}
        <div className="absolute bottom-4 left-4 right-28 z-10">
          <h3
            className="mt-1 text-xl font-normal leading-snug text-white drop-shadow-md"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {title}
          </h3>
        </div>
      </div>

      {/* ── Content Body ── */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Subtitle / Route Preview */}
          <p className="text-xs text-[#60687a] line-clamp-2 leading-relaxed mb-4">
            {subtitle || trip.description}
          </p>

          {/* Feature Badges Row */}
          {/* <div className="flex flex-wrap gap-1.5 mb-5">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-orange-50 text-[#c4522a] border border-orange-200/60">
              ✓ AC Transport
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/60">
              ✓ Satvik Meals
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/60">
              ✓ Tour Escort
            </span>
          </div> */}

          {/* Duration & Price Metric Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* Duration Box */}
            <div className="rounded-2xl border border-[#e8dcc8] bg-white p-3.5 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#c4522a] block">
                Duration
              </span>
              <p className="mt-1 font-bold text-[#081847] text-sm flex items-center gap-1.5">
                <span>⏱️</span>
                <span>{duration}</span>
              </p>
            </div>

            {/* Price Box */}
            <div className="rounded-2xl border border-[#ffad13]/35 bg-gradient-to-br from-[#fffdfa] to-[#fff8ee] p-3.5 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#c4522a] block">
                Starting From
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="font-black text-[#c4522a] text-base sm:text-lg">
                  {price}
                </span>
                <span className="text-[10px] text-[#60687a] font-medium">/person</span>
              </div>
            </div>
          </div>

          {/* Departure Info Strip */}
          {isOpen && nextDeparture ? (
            <div className="mb-5 flex items-center justify-between rounded-xl bg-[#ffad13]/10 border border-[#ffad13]/30 px-3.5 py-2">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffad13] opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffad13]" />
                </span>
                <span className="text-xs font-bold text-[#081847]">
                  Next Departure: {nextDeparture}
                </span>
              </div>
              {/* <span className="text-[10px] font-semibold text-[#c4522a] uppercase tracking-wider">
                Ex-Delhi
              </span> */}
            </div>
          ) : (
            <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-600">
              Next batch announcing soon · Call for dates
            </div>
          )}
        </div>

        {/* ── Action Buttons ── */}
        <div className="pt-3 border-t border-[#e8dcc8]/60 flex items-center gap-2.5">
          {/* Primary View Details Button */}
          <Link
            to={detailUrl}
            className="group/btn relative flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_rgba(244,124,32,0.35)] hover:shadow-[0_14px_30px_rgba(244,124,32,0.55)] transition-all duration-200 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #f47c20 0%, #c4522a 100%)' }}
          >
            {/* Shimmer sweep */}
            <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700" />
            <span className="uppercase tracking-wider text-xs font-black">Explore Yatra</span>
            <svg
              className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>

          {/* Quick WhatsApp Inquiry Icon Button */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Book or Inquire on WhatsApp"
            aria-label={`Inquire about ${title} on WhatsApp`}
            className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm shrink-0"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
