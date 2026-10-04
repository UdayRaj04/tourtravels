import { useState, useEffect } from 'react'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?w=1200&q=80',
    title: 'Haridwar Ganga Aarti',
    location: 'Haridwar, Uttarakhand',
    desc: 'Evening spiritual aarti ceremony on the banks of holy river Ganga.',
  },
  {
    src: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80',
    title: 'Muktinath Temple & Annapurna Range',
    location: 'Mustang, Nepal',
    desc: 'High Himalayan sacred shrine dedicated to Lord Vishnu with 108 water spouts.',
  },
  {
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80',
    title: 'Kashi Vishwanath Ghats at Dawn',
    location: 'Varanasi, Uttar Pradesh',
    desc: 'Sunrise boat ride along the timeless ghats of Varanasi.',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    title: 'Kedarnath Temple Shrine',
    location: 'Garhwal Himalayas, Uttarakhand',
    desc: 'Majestic Kedarnath temple situated at 3,583m altitude surrounded by snow peaks.',
  },
  {
    src: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=1200&q=80',
    title: 'Somnath Jyotirlinga Coastal Temple',
    location: 'Veraval, Gujarat',
    desc: 'The first among twelve Jyotirlinga shrines located on the Arabian Sea coast.',
  },
  {
    src: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200&q=80',
    title: 'Golden Temple & Amritsar Shrines',
    location: 'Amritsar, Punjab',
    desc: 'Sacred Golden Temple complex known for spiritual peace and warmth.',
  },
]

export default function GalleryCarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Auto slide every 4 seconds
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [isPaused])

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)

  return (
    <section className="py-16 lg:py-24 bg-[#060f2a]/80 backdrop-blur-md text-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Title */}
        <div className="text-center mb-10">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.45em] text-[#ffad13] mb-2">
            Spiritual Gallery
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Moments of Devotion &amp; Majesty
          </h2>
          <p className="text-white/70 text-sm mt-3 max-w-xl mx-auto">
            Glimpses of sacred shrines, mountain vistas, and blessed journeys experienced by our pilgrims.
          </p>
        </div>

        {/* Carousel Box */}
        <div
          className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/20 shadow-[0_24px_80px_rgba(0,0,0,0.6)] group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Main Slide Container */}
          <div className="relative h-[320px] sm:h-[480px] lg:h-[540px] w-full overflow-hidden">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060f2a] via-[#060f2a]/30 to-transparent" />

                {/* Caption overlay */}
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 z-20 space-y-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#ffad13] text-[#081847]">
                    {img.location}
                  </span>
                  <h3
                    className="text-2xl sm:text-4xl font-bold text-white leading-tight"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {img.title}
                  </h3>
                  <p className="text-white/80 text-xs sm:text-base max-w-2xl line-clamp-2">
                    {img.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#f47c20] transition-colors"
            aria-label="Previous Slide"
          >
            ❮
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#f47c20] transition-colors"
            aria-label="Next Slide"
          >
            ❯
          </button>

          {/* Indicators dots */}
          <div className="absolute bottom-4 right-6 sm:bottom-6 sm:right-10 z-30 flex gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'w-8 bg-[#ffad13]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
