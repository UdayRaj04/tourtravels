import SEO from '../components/SEO'
import { useState, useMemo } from 'react'

// Curated list of images from public/images
const galleryImages = [
  { id: 1, src: '/images/hero0266.jpg', title: 'Himalayan Shrine', category: 'Himalayas' },
  { id: 2, src: '/images/hero04da.jpg', title: 'Kedarnath Temple', category: 'Temples' },
  { id: 3, src: '/images/hero06c8.jpg', title: 'Ganga Aarti Ceremony', category: 'Cultural' },
  { id: 4, src: '/images/hero1167.jpg', title: 'Badrinath Valley', category: 'Himalayas' },
  { id: 5, src: '/images/hero152b.jpg', title: 'Pashupatinath Temple Nepal', category: 'Temples' },
  { id: 6, src: '/images/hero1cfc.jpg', title: 'Kashi Vishwanath Corridor', category: 'Temples' },
  { id: 7, src: '/images/hero3519.jpg', title: 'Muktinath Mustang Nepal', category: 'Himalayas' },
  { id: 8, src: '/images/hero3e6e.jpg', title: 'Ayodhya Ram Mandir', category: 'Temples' },
  { id: 9, src: '/images/hero3eb7.jpg', title: 'Prayagraj Triveni Sangam', category: 'Cultural' },
  { id: 10, src: '/images/hero66e7.jpg', title: 'Somnath Jyotirlinga', category: 'Temples' },
  { id: 11, src: '/images/hero6b10.jpg', title: 'Kashmir Valley Landscapes', category: 'Scenic' },
  { id: 12, src: '/images/hero6cb2.jpg', title: 'Dwarkadhish Temple Gujarat', category: 'Temples' },
  { id: 13, src: '/images/hero7963.jpg', title: 'Yamunotri Glacier Source', category: 'Himalayas' },
  { id: 14, src: '/images/hero7a4c.jpg', title: 'Gangotri Temple Heights', category: 'Himalayas' },
  { id: 15, src: '/images/hero7f0e.jpg', title: 'Vaishno Devi Katra', category: 'Temples' },
  { id: 16, src: '/images/hero891c.jpg', title: 'Golden Temple Amritsar', category: 'Temples' },
  { id: 17, src: '/images/hero8fe5.jpg', title: 'Ujjain Mahakal Temple', category: 'Temples' },
  { id: 18, src: '/images/hero90d6.jpg', title: 'Omkareshwar Island', category: 'Cultural' },
  { id: 19, src: '/images/hero9df0.jpg', title: 'Puri Jagannath Temple', category: 'Temples' },
  { id: 20, src: '/images/heroa9b4.jpg', title: 'Shimla Manali Mountains', category: 'Scenic' },
  { id: 21, src: '/images/herobe9e.jpg', title: 'Royal Rajasthan Palaces', category: 'Cultural' },
  { id: 22, src: '/images/heroc301.jpg', title: 'Meghalaya Living Root Bridge', category: 'Scenic' },
  { id: 23, src: '/images/heroc81f.jpg', title: 'Assam Kaziranga Park', category: 'Scenic' },
  { id: 24, src: '/images/herocc65.jpg', title: 'Sikkim Monastery Heights', category: 'Scenic' },
  { id: 25, src: '/images/herocd98.jpg', title: 'Deoghar Baidyanath Dham', category: 'Temples' },
  { id: 26, src: '/images/heroee96.jpg', title: 'Sasan Gir Asiatic Lions', category: 'Scenic' },
  { id: 27, src: '/images/herof443.jpg', title: 'Lumbini Buddha Birthplace', category: 'Cultural' },
  { id: 28, src: '/images/herofd94.jpg', title: 'Janakpurdham Sita Mandir', category: 'Temples' },
  { id: 29, src: '/images/herofed1.jpg', title: 'Har Ki Pauri Ghats', category: 'Cultural' },
  { id: 30, src: '/images/hero0cb1.jpg', title: 'Himalayan Sunrise Peaks', category: 'Himalayas' },
  { id: 31, src: '/images/hero0d34.jpg', title: 'Sacred River Confluence', category: 'Cultural' },
  { id: 32, src: '/images/hero3029.jpg', title: 'Varanasi Evening Boats', category: 'Cultural' },
  { id: 33, src: '/images/hero4889.jpg', title: 'Garhwal Valley Trails', category: 'Himalayas' },
  { id: 34, src: '/images/hero59fe.jpg', title: 'Mountain Temple Pass', category: 'Himalayas' },
  { id: 35, src: '/images/hero5a62.jpg', title: 'Kathmandu Durbar Square', category: 'Cultural' },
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

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [lightboxImage, setLightboxImage] = useState(null)

  const filteredImages = useMemo(() => {
    return galleryImages.filter((img) => {
      const matchCat = activeCategory === 'All' || img.category === activeCategory
      const matchSearch = !search || img.title.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [activeCategory, search])

  return (
    <div className="relative z-10 min-h-screen bg-[#fffbf3]/75 backdrop-blur-md pb-20">
      <SEO
        title="Sonia Travels | Photo Gallery & Yatra Memories"
        description="View authentic yatra photos, temple darshan moments, luxury transport fleet, and happy customer review memories from Sonia Travels."
        canonical="/gallery"
      />
      {/* ── Page Header ── */}
      <section className="relative bg-[#081847]/75 backdrop-blur-md text-white py-16 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.45em] text-[#ffad13] mb-3">
            Sonia Travels Photo Archive
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white"
            style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.03em' }}
          >
            Sacred Pilgrimage Gallery
          </h1>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto text-base leading-relaxed">
            Explore authentic photographs of holy shrines, Himalayan circuits, cultural aartis, and serene travel moments captured across India &amp; Nepal.
          </p>
        </div>
      </section>

      {/* ── Filter Bar ── */}
      <section className="sticky top-[67px] z-30 bg-[#fffbf3]/90 backdrop-blur-md border-b border-[#e8dcc8] py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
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
          <div className="relative w-full sm:w-72">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search gallery photo..."
              className="w-full bg-white/90 rounded-full border border-[#e8dcc8] px-4 py-2 text-xs text-[#081847] outline-none focus:border-[#c4522a]"
            />
          </div>
        </div>
      </section>

      {/* ── Photo Grid ── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((img) => (
            <div
              key={img.id}
              onClick={() => setLightboxImage(img)}
              className="group relative h-64 rounded-2xl overflow-hidden border border-[#e8dcc8] bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081847]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#ffad13] block">
                  {img.category}
                </span>
                <h3 className="text-sm font-semibold text-white leading-snug truncate" style={{ fontFamily: 'Cinzel, serif' }}>
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Lightbox Modal ── */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-4xl w-full text-center space-y-4">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 text-white text-3xl font-bold hover:text-[#ffad13]"
            >
              ✕
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="max-h-[80vh] mx-auto rounded-2xl shadow-2xl border border-white/20"
            />
            <div className="text-white space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#ffad13]">
                {lightboxImage.category}
              </span>
              <h3 className="text-2xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>
                {lightboxImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
