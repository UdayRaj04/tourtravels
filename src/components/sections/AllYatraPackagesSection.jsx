import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { trips } from '../../data/trips'
import TripCard from '../ui/TripCard'

const WA_BASE =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20I%20am%20interested%20in%20'

const categories = [
  'All Circuits',
  'Himalayas & Char Dham',
  'Jyotirlinga & Shiva',
  'Nepal International',
  'Ayodhya & Kashi',
  'Gujarat & West',
]

export default function AllYatraPackagesSection() {
  const [selectedCategory, setSelectedCategory] = useState('All Circuits')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'list'

  // Filtered trips list based on tab & search
  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      // Category match
      let matchCat = true
      if (selectedCategory === 'Himalayas & Char Dham') {
        matchCat =
          trip.title.toLowerCase().includes('dham') ||
          trip.title.toLowerCase().includes('kedarnath') ||
          trip.title.toLowerCase().includes('amarnath') ||
          trip.title.toLowerCase().includes('kashmir') ||
          trip.title.toLowerCase().includes('himachal')
      } else if (selectedCategory === 'Jyotirlinga & Shiva') {
        matchCat =
          trip.title.toLowerCase().includes('jyotirlinga') ||
          trip.title.toLowerCase().includes('shiva') ||
          trip.title.toLowerCase().includes('somnath') ||
          trip.title.toLowerCase().includes('mahakal') ||
          trip.title.toLowerCase().includes('kashi')
      } else if (selectedCategory === 'Nepal International') {
        matchCat =
          trip.title.toLowerCase().includes('nepal') ||
          trip.title.toLowerCase().includes('muktinath') ||
          trip.title.toLowerCase().includes('kathmandu')
      } else if (selectedCategory === 'Ayodhya & Kashi') {
        matchCat =
          trip.title.toLowerCase().includes('ayodhya') ||
          trip.title.toLowerCase().includes('varanasi') ||
          trip.title.toLowerCase().includes('prayagraj') ||
          trip.title.toLowerCase().includes('gaya')
      } else if (selectedCategory === 'Gujarat & West') {
        matchCat =
          trip.title.toLowerCase().includes('gujarat') ||
          trip.title.toLowerCase().includes('dwarka') ||
          trip.title.toLowerCase().includes('rajasthan')
      }

      // Search match
      const query = searchQuery.trim().toLowerCase()
      const matchSearch =
        !query ||
        trip.title.toLowerCase().includes(query) ||
        trip.subtitle.toLowerCase().includes(query) ||
        trip.category.toLowerCase().includes(query) ||
        trip.duration.toLowerCase().includes(query)

      return matchCat && matchSearch
    })
  }, [selectedCategory, searchQuery])

  return (
    <section className="relative z-10 py-20 lg:py-28 bg-[#fffbf3]/90 backdrop-blur-xl border-t border-b border-[#e8dcc8]">
      {/* ── Ambient Background Organic Glow ── */}
      <div className="absolute top-20 right-[5%] w-96 h-96 rounded-full organic-orb-gold blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-[5%] w-96 h-96 rounded-full organic-orb-saffron blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/70 border border-orange-300/60 text-[#c4522a] text-xs font-bold uppercase tracking-[0.32em] mb-3 shadow-sm">
              <span>✦</span>
              <span>Complete Tour Portfolio</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-[#081847] leading-tight"
              style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.02em' }}
            >
              Every Sacred Circuit <span className="text-[#c4522a]">We Offer.</span>
            </h2>

          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* View Mode Toggle (Grid / List) */}
            

            <Link
              to="/trips"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c4522a] hover:bg-[#f47c20] text-white text-xs font-bold uppercase tracking-wider shadow-[0_8px_20px_rgba(196,82,42,0.3)] transition-all duration-200 hover:scale-102"
            >
              <span>Explore All Trips</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        

          

        {/* ── Results Count ── */}
        <div className="flex items-center justify-between text-xs text-[#60687a] mb-6 px-1">
          <p>
            Showing <span className="font-bold text-[#c4522a]">{filteredTrips.length}</span> of {trips.length} sacred circuits
          </p>
          <p className="hidden sm:block text-[11px] text-emerald-700 font-semibold">
            ✓ Guaranteed 2026 Batch Departures
          </p>
        </div>

          <div className="flex flex-col gap-3.5">
            {filteredTrips.map((trip, idx) => {
              const isOpen = trip.status === 'open'
              const detailPath = trip.detailUrl || `/trips/${trip.slug}`
              const waUrl = `${WA_BASE}${encodeURIComponent(
                `Namaste Sonia Travels, I would like to inquire about ${trip.title} (${trip.duration}) starting at ${trip.price}. Please share details.`
              )}`

              return (
                <motion.div
                  key={trip.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-5 sm:p-6 rounded-2xl border border-[#e8dcc8] bg-white hover:border-[#ffad13] hover:shadow-[0_12px_30px_rgba(196,82,42,0.12)] transition-all duration-200"
                >
                  {/* Left: Thumbnail & Route Details */}
                  <div className="flex items-center gap-4 sm:gap-6 min-w-0 flex-1">
                    <div className="w-24 sm:w-32 h-20 sm:h-24 rounded-2xl overflow-hidden shrink-0 shadow-sm relative bg-[#081847]">
                      <img
                        src={trip.image}
                        alt={trip.title}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className="absolute bottom-1.5 left-2 text-[9px] font-bold text-white bg-black/50 px-1.5 py-0.5 rounded backdrop-blur-sm">
                        ⭐ 4.9
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#c4522a]">
                          {trip.category}
                        </span>
                        <span className="text-slate-300">•</span>
                        
                      </div>
                      <span className="text-xs font-semibold text-[#081847]">
                          ⏱️ {trip.duration}
                        </span>

                      <Link to={detailPath}>
                        <h3
                          className="text-base sm:text-lg font-bold text-[#081847] group-hover:text-[#c4522a] transition-colors leading-snug line-clamp-1"
                          style={{ fontFamily: 'Cinzel, serif' }}
                        >
                          {trip.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-[#60687a] line-clamp-1 mt-1">
                        {trip.subtitle || trip.description}
                      </p>

                      
                    </div>
                  </div>

                  {/* Right: Price & CTA Actions */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <div className="text-left sm:text-right">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl sm:text-2xl font-black text-[#c4522a]">
                          {trip.price}
                        </span>
                        <span className="text-xs text-[#60687a] font-medium">/person</span>
                      </div>
                      <p className="text-[10px] text-emerald-600 font-semibold">
                        {isOpen ? '🟢 Batch Open' : '⚡ Announcing Soon'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={detailPath}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#081847] hover:bg-[#c4522a] shadow-sm transition-colors"
                      >
                        View Details →
                      </Link>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Inquire on WhatsApp"
                        className="w-8 h-8 rounded-xl flex items-center justify-center bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                      >
                        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        {/* )} */}

        {/* ── Custom Group / Senior Citizen Pilgrimage Help Banner ── */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl border border-[#ffad13]/40 bg-gradient-to-r from-[#081847] via-[#0d225e] to-[#081847] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ffad13] block mb-1">
              Custom Dates & Private Family Coach
            </span>
            <h3
              className="text-lg sm:text-2xl font-bold text-white leading-snug"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Need a personalized pilgrimage or senior citizen assistance?
            </h3>
            <p className="text-xs sm:text-sm text-white/70 mt-1 max-w-xl">
              We arrange customized departures for private family groups of 6, 12, 16, or 25+ members with dedicated tempo travellers and door-to-door Delhi service.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20we%20want%20to%20plan%20a%20custom%20pilgrimage%20from%20Delhi.%20Please%20guide%20us."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#f47c20] to-[#ffad13] shadow-[0_8px_20px_rgba(244,124,32,0.4)] hover:scale-105 active:scale-95 transition-all"
            >
              <span>Plan Custom Yatra</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
