import SEO from '../components/SEO'
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { trips } from '../data/trips'
import { getTripDetails, getYouTubeEmbedUrl } from '../data/tripDetails'

const WA_BASE = 'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20I%20am%20interested%20in%20'
const PHONE_DISPLAY = '+91 88820 27219'
const PHONE = '8882027219'

export default function TripDetailPage() {
  const { slug } = useParams()
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedImage, setSelectedImage] = useState(null)

  const trip = trips.find((t) => t.slug === slug || t.id === slug) || trips[0]
  const details = getTripDetails(trip)

  const tripSchema = trip ? {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": trip.title,
    "description": trip.description || `${trip.title} tour package by Sonia Travels from Delhi.`,
    "touristType": trip.category || "Pilgrimage",
    "image": trip.image,
    "offers": {
      "@type": "Offer",
      "price": trip.price ? trip.price.replace(/[^0-9]/g, '') : "0",
      "priceCurrency": "INR",
      "availability": trip.status === 'open' ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "url": `https://thesoniatravels.com/trips/${trip.slug}`
    },
    "provider": {
      "@type": "TravelAgency",
      "name": "Sonia Travels",
      "telephone": "+918882027219",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "New Delhi",
        "addressCountry": "IN"
      }
    }
  } : null

  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fffbf3] py-20">
        <div className="text-center">
          <p className="text-6xl mb-4">🙏</p>
          <h2 className="text-2xl font-bold text-[#081847] mb-2" style={{ fontFamily: 'Cinzel, serif' }}>
            Trip Not Found
          </h2>
          <p className="text-[#60687a] mb-6">The yatra package you are looking for does not exist.</p>
          <Link
            to="/trips"
            className="px-6 py-3 rounded-full text-white font-semibold shadow-md"
            style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
          >
            Browse All 21 Trips
          </Link>
        </div>
      </div>
    )
  }

  const isOpen = trip.status === 'open'
  const waMessage = encodeURIComponent(`Namaste Sonia Travels, I am interested in booking ${trip.title}. Please share itinerary and seat status.`)
  const waUrl = `${WA_BASE}${waMessage}`

  /* ─── Shared section building blocks ─── */
  const OverviewSection = () => (
    <div className="space-y-5">
      <div className="bg-white p-5 rounded-2xl border border-[#e8dcc8] shadow-sm">
        <h2 className="text-xl font-bold text-[#081847] mb-3" style={{ fontFamily: 'Cinzel, serif' }}>
          Yatra Overview
        </h2>
        <p className="text-[#60687a] leading-relaxed text-sm">{details.overview}</p>
      </div>
      {details.highlights && (
        <div className="bg-white p-5 rounded-2xl border border-[#e8dcc8] shadow-sm">
          <h3 className="text-lg font-bold text-[#081847] mb-3" style={{ fontFamily: 'Cinzel, serif' }}>
            Key Highlights
          </h3>
          <ul className="grid sm:grid-cols-2 gap-2.5">
            {details.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-[#081847]">
                <span className="text-[#f47c20] font-bold mt-0.5 shrink-0">✦</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )

  const ItinerarySection = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
        Day-by-Day Itinerary
      </h2>
      {details.itinerary?.map((item, index) => (
        <div key={index} className="bg-white p-4 sm:p-6 rounded-2xl border border-[#e8dcc8] flex gap-3 sm:gap-4 shadow-sm">
          <div className="w-12 h-12 shrink-0 rounded-xl bg-[#c4522a] text-white font-bold flex items-center justify-center text-xs leading-tight text-center shadow">
            Day<br/>{item.day}
          </div>
          <div className="space-y-1.5 flex-1 min-w-0">
            <h3 className="font-bold text-[#081847] text-base">{item.title}</h3>
            <p className="text-[#60687a] text-sm leading-relaxed">{item.description}</p>
            <div className="flex flex-wrap gap-3 text-xs text-[#c4522a] font-medium pt-1.5 border-t border-slate-100">
              <span>🍽️ {item.meals}</span>
              <span>🏨 {item.accommodation}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  const InclusionsSection = () => (
    <div className="grid sm:grid-cols-2 gap-5">
      <div className="bg-white p-5 rounded-2xl border border-[#e8dcc8] shadow-sm">
        <h3 className="text-lg font-bold text-[#081847] mb-3 flex items-center gap-2">
          <span className="text-emerald-500">✓</span> Inclusions
        </h3>
        <ul className="space-y-2 text-sm text-[#081847]">
          {details.inclusions?.map((inc, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-emerald-500 mt-0.5 shrink-0">✔</span>
              <span>{inc}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white p-5 rounded-2xl border border-[#e8dcc8] shadow-sm">
        <h3 className="text-lg font-bold text-[#081847] mb-3 flex items-center gap-2">
          <span className="text-rose-500">✗</span> Exclusions
        </h3>
        <ul className="space-y-2 text-sm text-[#60687a]">
          {details.exclusions?.map((exc, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-rose-400 mt-0.5 shrink-0">✖</span>
              <span>{exc}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )

  const GallerySection = () => (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
            Photo Gallery
          </h2>
          <p className="text-xs text-[#60687a]">Visual moments & highlights from {trip.title} ({details.gallery?.length || 0} Photos)</p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {details.gallery?.map((img, i) => (
          <div
            key={i}
            onClick={() => setSelectedImage(img)}
            className="group relative h-40 sm:h-52 rounded-2xl overflow-hidden cursor-pointer shadow-md border border-[#e8dcc8]/60 bg-[#081847]"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
            <div className="absolute bottom-2.5 left-3 right-3">
              <span className="text-[10px] uppercase font-bold text-[#ffad13] block mb-0.5">Photo {i + 1}</span>
              <p className="text-white text-[11px] sm:text-xs font-semibold leading-tight line-clamp-2">
                {img.caption}
              </p>
            </div>
            <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/80 group-hover:text-white group-hover:scale-110 transition-all opacity-0 group-hover:opacity-100">
              <span className="text-xs">🔍</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const VideoSection = () => (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shrink-0">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
            Watch the Yatra
          </h2>
          <p className="text-[#60687a] text-xs">Tour video by Sonia Travels</p>
        </div>
      </div>
      <div className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-[#e8dcc8] bg-black"
           style={{ paddingTop: '56.25%' }}>
        <iframe
          className="absolute inset-0 w-full h-full"
          src={getYouTubeEmbedUrl(details.videoUrl)}
          title={`${trip.title} - Sonia Travels Video`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="mt-4 flex gap-3">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-bold text-sm shadow-md"
          style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
        >
          Book This Yatra →
        </a>
        <a
          href={`https://www.youtube.com/watch?v=${getYouTubeEmbedUrl(details.videoUrl).match(/embed\/([\w-]+)/)?.[1]}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 rounded-xl border border-red-200 bg-red-50 text-red-600 font-bold text-sm flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
          </svg>
          YouTube
        </a>
      </div>
    </div>
  )

  const SidebarInfo = () => (
    <div className="space-y-5">
      {/* Trip quick info */}
      <div className="bg-[#fff8ef] p-5 rounded-2xl border border-[#e8dcc8] shadow-sm">
        <h3 className="font-bold text-[#081847] mb-3 text-sm uppercase tracking-wide">Trip Info</h3>
        <div className="space-y-3 text-sm">
          {details.bestTime && (
            <div>
              <span className="text-[#60687a] block text-xs uppercase font-semibold">Best Time</span>
              <span className="text-[#081847] font-medium">{details.bestTime}</span>
            </div>
          )}
          {details.difficulty && (
            <div>
              <span className="text-[#60687a] block text-xs uppercase font-semibold">Grade / Pace</span>
              <span className="text-[#081847] font-medium">{details.difficulty}</span>
            </div>
          )}
          {details.altitude && (
            <div>
              <span className="text-[#60687a] block text-xs uppercase font-semibold">Max Altitude</span>
              <span className="text-[#081847] font-medium">{details.altitude}</span>
            </div>
          )}
        </div>
      </div>
      <div className="bg-[#081847] text-white p-5 rounded-2xl shadow-sm">
        <h4 className="font-bold mb-2 text-sm">Need Guidance?</h4>
        <p className="text-xs text-white/70 mb-4">
          Our Karol Bagh team is available 24/7 to help you choose departure dates.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center py-2.5 rounded-xl text-xs font-bold text-white shadow"
          style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#fffbf3]">
      <SEO
        title={`Sonia Travels | ${trip.title} Package`}
        description={`${trip.title} (${trip.duration}): ${trip.description || ''} Price: ${trip.price}/person inclusive of hotels, meals & escort from New Delhi.`}
        canonical={`/trips/${trip.slug}`}
        image={trip.image}
        schema={tripSchema}
      />
      {/* ── Breadcrumb ── */}
      <div className="bg-[#081847] text-white/70 py-3 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs flex items-center gap-2">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link to="/trips" className="hover:text-white transition-colors">Trips</Link>
          <span>/</span>
          <span className="text-[#ffad13] font-medium truncate">{trip.title}</span>
        </div>
      </div>

      {/* ── Hero Banner ── */}
      <section className="relative bg-[#081847] text-white overflow-hidden">
        {/* Background cover image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50 pointer-events-none"
          style={{ backgroundImage: `url(${trip.heroImage || details?.heroImage || trip.image})` }}
        />
        {/* Dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#081847]/60 via-[#081847]/80 to-[#081847]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 lg:pb-12">
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-4">
              {/* Status badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#f47c20] text-white">
                  {trip.category}
                </span>
                {isOpen ? (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#ffad13] text-[#081847] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#081847] animate-pulse" />
                    Open for Booking
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-sm">
                    Past Dates
                  </span>
                )}
              </div>

              <h1
                className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {trip.title}
              </h1>
              <p className="text-white/80 text-base">{trip.subtitle}</p>

              {/* Info badges */}
              <div className="flex flex-wrap gap-2 sm:gap-3 pt-1 text-xs sm:text-sm text-white/80">
                <div className="flex items-center gap-1.5 bg-white/10 px-3 py-2 rounded-xl backdrop-blur-sm border border-white/15">
                  <span>⏱️</span>
                  <span><strong>Duration:</strong> {trip.duration}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 px-3 py-2 rounded-xl backdrop-blur-sm border border-white/15">
                  <span>📍</span>
                  <span><strong>Departure:</strong> New Delhi</span>
                </div>
                {trip.nextDeparture && (
                  <div className="flex items-center gap-1.5 bg-[#ffad13]/20 text-[#ffad13] px-3 py-2 rounded-xl backdrop-blur-sm border border-[#ffad13]/30">
                    <span>📅</span>
                    <span><strong>Next Batch:</strong> {trip.nextDeparture}</span>
                  </div>
                )}
              </div>

              {/* Mobile: compact CTA bar */}
              <div className="flex gap-2 pt-1 lg:hidden">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-bold text-sm shadow-md"
                  style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
                >
                  <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Book via WhatsApp
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="px-4 py-3 rounded-xl border border-white/30 text-white font-semibold text-sm flex items-center gap-1.5"
                >
                  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  Call
                </a>
              </div>
            </div>

            {/* Desktop Price & Booking Card */}
            <div className="hidden lg:block bg-white rounded-2xl p-6 text-[#081847] shadow-xl border border-[#e8dcc8] space-y-5">
              <div>
                <span className="text-xs text-[#60687a] font-semibold uppercase tracking-wider">Package Price</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-bold text-[#c4522a]">{trip.price}</span>
                  <span className="text-xs text-[#60687a]">/ person</span>
                </div>
                <p className="text-xs text-emerald-600 mt-1">✓ Hotels, All Meals, Transport & Escort</p>
              </div>
              <div className="space-y-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-white font-bold shadow-md hover:scale-[1.02] transition-transform"
                  style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
                >
                  <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Book via WhatsApp
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#081847] text-[#081847] font-semibold hover:bg-slate-50 transition-colors text-sm"
                >
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  Call {PHONE_DISPLAY}
                </a>
              </div>
              <div className="border-t border-[#e8dcc8] pt-4 text-xs text-[#60687a] space-y-1.5">
                <p>📍 Office: Karol Bagh, New Delhi</p>
                <p>🛡️ 100% Safe &amp; Senior Friendly</p>
                <p>✉️ Email: soniatravels1003@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          MOBILE: All sections scroll continuously (no tabs)
          DESKTOP (lg+): Tab navigation layout
      ───────────────────────────────────────────────────────────── */}

      {/* ── MOBILE SCROLL LAYOUT (hidden on lg+) ── */}
      <div className="lg:hidden px-4 py-6 space-y-8">
        {/* Price card on mobile (below hero) */}
        <div className="bg-white rounded-2xl border border-[#e8dcc8] shadow p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#60687a] font-semibold uppercase tracking-wider">Package Price</p>
            <p className="text-2xl font-bold text-[#c4522a] mt-0.5">{trip.price}</p>
            <p className="text-xs text-emerald-600 mt-0.5">✓ Hotels · Meals · Transport · Guide</p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-3 rounded-xl text-white font-bold text-sm shadow-md"
            style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
          >
            Book Now
          </a>
        </div>

        {/* All sections scroll */}
        <OverviewSection />
        <VideoSection />
        <ItinerarySection />
        <InclusionsSection />
        <GallerySection />

        {/* Bottom CTA strip */}
        <div className="sticky bottom-4 z-30 flex gap-2 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-[#e8dcc8]">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-bold text-sm shadow"
            style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
          >
            <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Us
          </a>
          <a
            href={`tel:${PHONE}`}
            className="px-5 py-3 rounded-xl border border-[#081847] text-[#081847] font-bold text-sm flex items-center gap-1.5"
          >
            <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            Call Us
          </a>
        </div>
      </div>

      {/* ── DESKTOP TAB LAYOUT (hidden on mobile) ── */}
      <section className="hidden lg:block max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Navigation Tabs */}
        <div className="flex border-b border-[#e8dcc8] mb-8 overflow-x-auto gap-2">
          {[
            { id: 'overview',   label: 'Overview & Highlights' },
            { id: 'video',      label: '▶ Watch Video' },
            { id: 'itinerary',  label: 'Day-by-Day Itinerary' },
            { id: 'inclusions', label: 'Inclusions & Exclusions' },
            { id: 'gallery',    label: 'Photo Gallery' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? tab.id === 'video'
                    ? 'border-red-500 text-red-500'
                    : 'border-[#c4522a] text-[#c4522a]'
                  : 'border-transparent text-[#60687a] hover:text-[#081847]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-10">
          {activeTab === 'overview' && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2"><OverviewSection /></div>
              <SidebarInfo />
            </div>
          )}
          {activeTab === 'itinerary'  && <div className="max-w-4xl"><ItinerarySection /></div>}
          {activeTab === 'inclusions' && <div className="max-w-5xl"><InclusionsSection /></div>}
          {activeTab === 'gallery'    && <GallerySection />}
          {activeTab === 'video'      && <div className="max-w-4xl"><VideoSection /></div>}
        </div>
      </section>

      {/* ── Lightbox Modal ── */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-3xl w-full text-center space-y-3">
            <img src={selectedImage.src} alt={selectedImage.alt} className="max-h-[80vh] mx-auto rounded-xl shadow-2xl" />
            <p className="text-white text-sm font-medium">{selectedImage.caption}</p>
          </div>
        </div>
      )}
    </div>
  )
}