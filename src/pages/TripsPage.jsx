import SEO from '../components/SEO'
import { useState, useMemo } from 'react'
import TripCard from '../components/ui/TripCard'
import { trips, categories } from '../data/trips'

const HERO_IMG = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80'
const PHONE_DISPLAY = '+91 88820 27219'
const PHONE = '8882027219'

export default function TripsPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setCategory] = useState('All')

  const filtered = useMemo(() => {
    return trips.filter((t) => {
      const matchesCat = activeCategory === 'All' || t.category === activeCategory
      const q = search.toLowerCase()
      const matchesSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      return matchesCat && matchesSearch
    })
  }, [search, activeCategory])

  return (
    <div className="relative z-10 min-h-screen">
      <SEO
        title="Sonia Travels | All Yatra Packages & Fixed Departure Group Tours"
        description="Browse all 21 fixed departure pilgrimage and group tours from New Delhi. Char Dham, Nepal, Gujarat, Kashmir, Ayodhya & more."
        canonical="/trips"
      />
      {/* ── Hero banner ── */}
      <section className="relative flex items-end overflow-hidden bg-[#081847]/75 backdrop-blur-md" style={{ minHeight: '60vh' }}>
        <div className="absolute inset-0 scale-[1.06] opacity-45 pointer-events-none">
          <img
            src={HERO_IMG}
            alt="Varanasi ghats at dawn"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#081847]/30 via-[#081847]/60 to-[#081847]/90" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-10 sm:pt-20 sm:px-8 lg:px-10">
          <div className="mb-8 h-px w-24 origin-left bg-gradient-to-r from-[#f47c20] to-transparent" />
          <p className="text-[#ffad13] text-[0.62rem] font-semibold uppercase tracking-[0.48em]">
            All pilgrimage packages · From New Delhi
          </p>
          <h1
            className="text-white text-4xl font-normal leading-tight mt-5 sm:text-5xl lg:text-7xl"
            style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.03em' }}
          >
            Fixed departure yatras,
            <br />planned for every family.
          </h1>
          <p className="text-white/80 mt-5 max-w-2xl text-base leading-8">
            Compare circuits, upcoming departure windows, duration, and what each yatra is best suited for.
            Call our Karol Bagh, New Delhi team for the latest seat availability and detailed inclusions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#f47c20,#c4522a)] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_40px_rgba(196,82,42,0.38)] transition hover:-translate-y-0.5"
            >
              Call {PHONE_DISPLAY}
            </a>
            <a
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              href="#trips-grid"
            >
              Browse Tours
            </a>
          </div>
        </div>
        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 h-8 overflow-hidden">
          <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,32 C360,0 1080,0 1440,32 L1440,32 L0,32 Z" fill="#fffbf3"  />
          </svg>
        </div>
      </section>

      {/* ── Filters (Fully scrollable inline section within document flow) ── */}
      <section className="bg-[#fffbf3] backdrop-blur-md border-b border-[#e8dcc8] py-6 shadow-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <div className="relative mb-5">
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#c4522a]">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations, routes, or locations…"
              className="w-full rounded-2xl border border-[#e8dcc8] bg-white/90 py-4 pl-11 pr-5 text-sm text-[#081847] shadow-[0_4px_24px_rgba(196,82,42,0.06)] outline-none transition placeholder:text-[#60687a]/50 focus:border-[#c4522a]"
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-200 ${
                    activeCategory === cat
                      ? 'border-[#c4522a] bg-[#c4522a] text-white shadow-[0_6px_20px_rgba(196,82,42,0.28)]'
                      : 'border-[#e8dcc8] bg-white/80 text-[#60687a] hover:border-[#c4522a]/50 hover:text-[#c4522a]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#60687a]">
              Showing <span className="font-semibold text-[#081847]">{filtered.length}</span> of {trips.length} yatras
            </p>
          </div>
        </div>
      </section>

      {/* ── Trip grid ── */}
      <section id="trips-grid" className="bg-[#fffbf3]/75 backdrop-blur-md py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((trip, idx) => (
                <TripCard key={trip.id} trip={trip} index={idx} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🙏</p>
              <p className="text-[#081847] font-bold text-xl mb-2">No tours found</p>
              <p className="text-[#60687a] text-sm">
                Try a different search term or category filter.
              </p>
              <button
                onClick={() => { setSearch(''); setCategory('All') }}
                className="mt-4 px-5 py-2 rounded-full text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
