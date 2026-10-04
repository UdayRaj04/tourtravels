import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'

const WA_BASE =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20I%20am%20interested%20in%20'

export default function TripCard({ trip, index = 0 }) {
  const {
    title, subtitle, category, duration, price,
    status, nextDeparture, image, detailUrl,
  } = trip

  const cardRef = useRef(null)
  const isOpen  = status === 'open'
  const waText  = encodeURIComponent(title + '. Please share details.')
  const waUrl   = WA_BASE + waText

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
    card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(0)`
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)'
  }

  return (
    <div
      ref={cardRef}
      className="group h-full overflow-hidden rounded-[1.8rem] border border-[#ffad13]/25 bg-white/95 backdrop-blur-md shadow-[0_16px_40px_rgba(8,24,71,0.12)] relative hover:border-[#ffad13]/60 hover:shadow-[0_24px_60px_rgba(244,124,32,0.25)] transition-all duration-300"
      style={{
        opacity: 0,
        transform: 'translateY(24px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        transitionDelay: `${index * 80}ms`,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image */}
      <div className="relative h-44 sm:h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-108"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,24,71,0.85),rgba(8,24,71,0.1)_60%,transparent)]" />

        {/* Status badge */}
        <div className="absolute top-4 right-4">
          {isOpen ? (
            <span className="rounded-full px-3 py-1 text-xs font-black uppercase backdrop-blur-md bg-[linear-gradient(135deg,#ffad13,#f47c20)] text-white shadow-[0_4px_16px_rgba(255,173,19,0.4)] border border-white/30">
              ✦ Open Batch
            </span>
          ) : (
            <span className="rounded-full px-3 py-1 text-xs font-black uppercase backdrop-blur-md border border-white/30 bg-white/22 text-white">
              Past dates
            </span>
          )}
        </div>

        {/* Text overlay at image bottom */}
        <div className="absolute bottom-4 left-5 right-5">
          <p className="text-[0.58rem] font-bold uppercase tracking-[0.25em] text-[#ffad13]">{category}</p>
          <h3
            className="mt-1 text-xl font-normal leading-snug text-white drop-shadow-md"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-white/80 truncate">{subtitle}</p>
        </div>
      </div>

      {/* Content panel */}
      <div className="p-5 flex flex-col flex-1">
        <p className="line-clamp-2 text-sm leading-7 text-[#60687a]">
          {trip.description}
        </p>

        {/* Duration + Price grid */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#e8dcc8] bg-[#fffbf3] p-3 shadow-inner">
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-[#c4522a]">Duration</p>
            <p className="mt-1 font-bold text-[#081847] text-sm">{duration}</p>
          </div>
          <div className="rounded-xl border border-[#ffad13]/30 bg-[#fff8ef] p-3 shadow-inner">
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-[#c4522a]">Starting From</p>
            <p className="mt-1 font-extrabold text-[#c4522a] text-sm">{price}</p>
          </div>
        </div>

        {/* Next departure or past notice */}
        {isOpen && nextDeparture ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 bg-[#ffad13]/10 border border-[#ffad13]/30 rounded-xl px-3 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffad13] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffad13]" />
            </span>
            <p className="text-xs font-bold text-[#081847]">Next departure: {nextDeparture}</p>
          </div>
        ) : !isOpen ? (
          <p className="mt-3 rounded-xl border border-[#e8dcc8] bg-[#fffbf3] px-3 py-2 text-xs font-semibold text-[#60687a]">
            Listed dates completed. Call for the next batch.
          </p>
        ) : null}

        {/* CTA buttons */}
        <div className="mt-5 flex gap-2">
          <Link
            to={detailUrl}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white transition-all duration-200 border border-[#ffad13]/30 shadow-[0_8px_24px_rgba(196,82,42,0.35)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(196,82,42,0.5)]"
            style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
          >
            View yatra details →
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 rounded-xl border border-[#e8dcc8] hover:border-[#f47c20] hover:bg-orange-50 transition-colors flex items-center justify-center shadow-sm"
            aria-label="Enquire on WhatsApp"
          >
            <svg width="18" height="18" fill="#25D366" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>

      {/* 3D shine effect on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 60%)' }}
      />
    </div>
  )
}
