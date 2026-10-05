import SEO from '../components/SEO'
import { useState, useMemo, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'

/* ─── Gallery data ──────────────────────────────────────────────────── */
const galleryImages = [
  { id: 1,  src: '/images/hero0266.jpg', title: 'Himalayan Shrine',           category: 'Himalayas' },
  { id: 2,  src: '/images/hero04da.jpg', title: 'Kedarnath Temple',           category: 'Temples' },
  { id: 3,  src: '/images/hero06c8.jpg', title: 'Ganga Aarti Ceremony',       category: 'Cultural' },
  { id: 4,  src: '/images/hero1167.jpg', title: 'Badrinath Valley',           category: 'Himalayas' },
  { id: 5,  src: '/images/hero152b.jpg', title: 'Pashupatinath Temple Nepal', category: 'Temples' },
  { id: 6,  src: '/images/hero1cfc.jpg', title: 'Kashi Vishwanath Corridor',  category: 'Temples' },
  { id: 7,  src: '/images/hero3519.jpg', title: 'Muktinath Mustang Nepal',    category: 'Himalayas' },
  { id: 8,  src: '/images/hero3e6e.jpg', title: 'Ayodhya Ram Mandir',         category: 'Temples' },
  { id: 9,  src: '/images/hero3eb7.jpg', title: 'Prayagraj Triveni Sangam',   category: 'Cultural' },
  { id: 10, src: '/images/hero66e7.jpg', title: 'Somnath Jyotirlinga',        category: 'Temples' },
  { id: 11, src: '/images/hero6b10.jpg', title: 'Kashmir Valley Landscapes',  category: 'Scenic' },
  { id: 12, src: '/images/hero6cb2.jpg', title: 'Dwarkadhish Temple Gujarat', category: 'Temples' },
  { id: 13, src: '/images/hero7963.jpg', title: 'Yamunotri Glacier Source',   category: 'Himalayas' },
  { id: 14, src: '/images/hero7a4c.jpg', title: 'Gangotri Temple Heights',    category: 'Himalayas' },
  { id: 15, src: '/images/hero7f0e.jpg', title: 'Vaishno Devi Katra',         category: 'Temples' },
  { id: 16, src: '/images/hero891c.jpg', title: 'Golden Temple Amritsar',     category: 'Temples' },
  { id: 17, src: '/images/hero8fe5.jpg', title: 'Ujjain Mahakal Temple',      category: 'Temples' },
  { id: 18, src: '/images/hero90d6.jpg', title: 'Omkareshwar Island',         category: 'Cultural' },
  { id: 19, src: '/images/hero9df0.jpg', title: 'Puri Jagannath Temple',      category: 'Temples' },
  { id: 20, src: '/images/heroa9b4.jpg', title: 'Shimla Manali Mountains',    category: 'Scenic' },
  { id: 21, src: '/images/herobe9e.jpg', title: 'Royal Rajasthan Palaces',    category: 'Cultural' },
  { id: 22, src: '/images/heroc301.jpg', title: 'Meghalaya Living Root Bridge',category: 'Scenic' },
  { id: 23, src: '/images/heroc81f.jpg', title: 'Assam Kaziranga Park',       category: 'Scenic' },
  { id: 24, src: '/images/herocc65.jpg', title: 'Sikkim Monastery Heights',   category: 'Scenic' },
  { id: 25, src: '/images/herocd98.jpg', title: 'Deoghar Baidyanath Dham',    category: 'Temples' },
  { id: 26, src: '/images/heroee96.jpg', title: 'Sasan Gir Asiatic Lions',    category: 'Scenic' },
  { id: 27, src: '/images/herof443.jpg', title: 'Lumbini Buddha Birthplace',  category: 'Cultural' },
  { id: 28, src: '/images/herofd94.jpg', title: 'Janakpurdham Sita Mandir',   category: 'Temples' },
  { id: 29, src: '/images/herofed1.jpg', title: 'Har Ki Pauri Ghats',         category: 'Cultural' },
  { id: 30, src: '/images/hero0cb1.jpg', title: 'Himalayan Sunrise Peaks',    category: 'Himalayas' },
  { id: 31, src: '/images/hero0d34.jpg', title: 'Sacred River Confluence',    category: 'Cultural' },
  { id: 32, src: '/images/hero3029.jpg', title: 'Varanasi Evening Boats',     category: 'Cultural' },
  { id: 33, src: '/images/hero4889.jpg', title: 'Garhwal Valley Trails',      category: 'Himalayas' },
  { id: 34, src: '/images/hero59fe.jpg', title: 'Mountain Temple Pass',       category: 'Himalayas' },
  { id: 35, src: '/images/hero5a62.jpg', title: 'Kathmandu Durbar Square',    category: 'Cultural' },
  ...Array.from({ length: 20 }, (_, i) => ({
    id: 100 + i + 1,
    src: `/reviewimg/${i + 1}.jpeg`,
    title: `Customer Yatra Memory #${i + 1}`,
    category: 'Customer Reviews',
  })),
  ...Array.from({ length: 20 }, (_, i) => ({
    id: 200 + i + 1,
    src: `/transport/${i + 1}.jpeg`,
    title: `Yatra Bus & Vehicle #${i + 1}`,
    category: 'Vehicles & Transport',
  })),
]

const categories = ['All', 'Temples', 'Himalayas', 'Cultural', 'Scenic', 'Customer Reviews', 'Vehicles & Transport']

/* ─── Component ─────────────────────────────────────────────────────── */
export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredImages = useMemo(() => {
    return galleryImages.filter((img) => {
      const matchCat = activeCategory === 'All' || img.category === activeCategory
      const matchSearch = !search || img.title.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [activeCategory, search])

  /* close lightbox on Escape; navigate with arrow keys */
  const handleKey = useCallback((e) => {
    if (lightboxIndex === null) return
    if (e.key === 'Escape') setLightboxIndex(null)
    if (e.key === 'ArrowRight') setLightboxIndex(i => Math.min(i + 1, filteredImages.length - 1))
    if (e.key === 'ArrowLeft')  setLightboxIndex(i => Math.max(i - 1, 0))
  }, [lightboxIndex, filteredImages.length])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  /* lock body scroll when lightbox is open */
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightboxIndex])

  const lightboxImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null

  return (
    <>
    <div className="relative z-10 min-h-screen bg-[#fffbf3]/75 backdrop-blur-md pb-20">
      <SEO
        title="Sonia Travels | Photo Gallery & Yatra Memories"
        description="View authentic yatra photos, temple darshan moments, luxury transport fleet, and happy customer review memories from Sonia Travels."
        canonical="/gallery"
      />

      {/* ── Page Header with bg image ── */}
      <section className="relative text-white overflow-hidden" style={{ minHeight: '260px' }}>
        {/* Background image at low opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero1167.jpg')",
            opacity: 0.60,
          }}
        />
        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(170deg, #050e2e 0%, #0d1f5c 55%, #1a0a3a 100%)',
            opacity: 0.88,
          }}
        />
        {/* Gold accent line at top */}
        <div className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ background: 'linear-gradient(90deg,transparent,#ffad13 30%,#f47c20 70%,transparent)' }} />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 text-center py-16 lg:py-24">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.45em] text-[#ffad13] mb-3">
            Sonia Travels Photo Archive
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white drop-shadow-lg"
            style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.03em' }}
          >
            Sacred Pilgrimage Gallery
          </h1>
          <p className="mt-4 text-white/75 max-w-2xl mx-auto text-base leading-relaxed">
            Explore authentic photographs of holy shrines, Himalayan circuits, cultural aartis,
            and serene travel moments captured across India &amp; Nepal.
          </p>

          {/* Stat badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {[
              { n: '75+', label: 'Destinations' },
              { n: '500+', label: 'Happy Families' },
              { n: galleryImages.length + '+', label: 'Photos' },
            ].map(({ n, label }) => (
              <div key={label} className="px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-sm">
                <span className="font-bold text-[#ffad13]">{n}</span>
                <span className="text-white/70 ml-1.5">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 h-8 overflow-hidden">
          <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,32 C360,0 1080,0 1440,32 L1440,32 L0,32 Z" fill="#fffbf3"  />
          </svg>
        </div>
      </section>

      {/* ── Filter Bar ──
          Desktop: sticky below navbar
          Mobile: NOT sticky — scrolls with page (no `sticky` class on small screens) ── */}
      <section className="md:sticky md:top-[67px] z-30 bg-[#fffbf3]/95 backdrop-blur-md border-b border-[#e8dcc8] py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">

          {/* Category Pills — horizontally scrollable on mobile */}
          <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap w-full sm:w-auto"
               style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#c4522a] text-white shadow-md'
                    : 'bg-white/80 text-[#60687a] hover:bg-white border border-[#e8dcc8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-64 shrink-0">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c4522a]" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search photos…"
              className="w-full bg-white rounded-full border border-[#e8dcc8] pl-9 pr-4 py-2 text-xs text-[#081847] outline-none focus:border-[#c4522a] focus:ring-2 focus:ring-[#c4522a]/20"
            />
          </div>
        </div>
      </section>

      {/* ── Photo Grid ──
          Mobile: 2 columns  |  sm: 2  |  md: 3  |  lg: 4 ── */}
      <section className="max-w-7xl mx-auto px-3 sm:px-8 lg:px-10 py-8 ml-auto mr-auto sm:py-12 ml-2 mr-2">
        {filteredImages.length === 0 ? (
          <div className="text-center py-24 text-[#60687a]">
            <svg className="mx-auto mb-4 opacity-30" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <p className="text-lg font-semibold">No photos found</p>
            <p className="text-sm mt-1">Try a different search term or category</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-[#60687a] mb-4 ml-1">
              Showing <span className="font-semibold text-[#c4522a]">{filteredImages.length}</span> photos
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5">
              {filteredImages.map((img, idx) => (
                <div
                  key={img.id}
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative rounded-xl sm:rounded-2xl overflow-hidden border border-[#e8dcc8] bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                  style={{ aspectRatio: '4/3' }}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081847]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Caption — always visible on mobile, hover-only on desktop */}
                  <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 text-white translate-y-0 sm:translate-y-2 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#ffad13] block leading-tight">
                      {img.category}
                    </span>
                    <h3 className="text-[11px] sm:text-sm font-semibold text-white leading-snug line-clamp-1" style={{ fontFamily: 'Cinzel, serif' }}>
                      {img.title}
                    </h3>
                  </div>

                  {/* Expand icon on hover */}
                  <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <svg width="13" height="13" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* ── Lightbox Modal — rendered via portal, above all stacking contexts ── */}
    </div>

    {lightboxImage && createPortal(
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center"
        style={{ zIndex: 99999 }}
        onClick={() => setLightboxIndex(null)}
      >
        {/* Modal box — 90vw × 90vh */}
        <div
          className="relative flex flex-col items-center justify-center"
          style={{ width: '90vw', height: '90vh', zIndex: 100000 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-0 right-0 w-10 h-10 rounded-full bg-white/20 hover:bg-[#c4522a] flex items-center justify-center text-white transition-colors duration-200"
            style={{ zIndex: 100001, transform: 'translate(50%,-50%)' }}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>

          {/* Prev arrow */}
          {lightboxIndex > 0 && (
            <button
              onClick={() => setLightboxIndex(i => i - 1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white/20 hover:bg-[#ffad13] flex items-center justify-center text-white transition-colors duration-200"
              style={{ zIndex: 100001 }}
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
          )}

          {/* Next arrow */}
          {lightboxIndex < filteredImages.length - 1 && (
            <button
              onClick={() => setLightboxIndex(i => i + 1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-11 h-11 rounded-full bg-white/20 hover:bg-[#ffad13] flex items-center justify-center text-white transition-colors duration-200"
              style={{ zIndex: 100001 }}
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          )}

          {/* Image */}
          <img
            key={lightboxImage.src}
            src={lightboxImage.src}
            alt={lightboxImage.title}
            className="rounded-xl shadow-2xl border border-white/10 object-contain"
            style={{ maxWidth: '100%', maxHeight: 'calc(90vh - 90px)' }}
          />

          {/* Caption */}
          <div className="mt-4 text-center text-white space-y-1 px-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ffad13]">
              {lightboxImage.category}
            </span>
            <h3 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>
              {lightboxImage.title}
            </h3>
            <p className="text-xs text-white/40">
              {lightboxIndex + 1} / {filteredImages.length}
              {/* <span className="ml-3 hidden sm:inline">← → to navigate · Esc to close</span> */}
            </p>
          </div>
        </div>
      </div>,
      document.body
    )}
  </>
  )
}
