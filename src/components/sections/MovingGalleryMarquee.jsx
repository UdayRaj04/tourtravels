import { useState } from 'react'

// Selected list of images from public/images
const imagesRow1 = [
  { src: '/images/hero0266.jpg', title: 'Himalayan Peaks' },
  { src: '/images/hero04da.jpg', title: 'Kedarnath Temple' },
  { src: '/images/hero06c8.jpg', title: 'Ganga Aarti' },
  { src: '/images/hero1167.jpg', title: 'Badrinath Dham' },
  { src: '/images/hero152b.jpg', title: 'Pashupatinath Nepal' },
  { src: '/images/hero1cfc.jpg', title: 'Kashi Vishwanath' },
  { src: '/images/hero3519.jpg', title: 'Muktinath Mustang' },
  { src: '/images/hero3e6e.jpg', title: 'Ayodhya Ram Mandir' },
  { src: '/images/hero3eb7.jpg', title: 'Triveni Sangam' },
  { src: '/images/hero66e7.jpg', title: 'Somnath Temple' },
  { src: '/images/hero6b10.jpg', title: 'Kashmir Meadows' },
  { src: '/images/hero6cb2.jpg', title: 'Dwarka Temple' },
]

const imagesRow2 = [
  { src: '/images/hero7963.jpg', title: 'Yamunotri Source' },
  { src: '/images/hero7a4c.jpg', title: 'Gangotri Shrine' },
  { src: '/images/hero7f0e.jpg', title: 'Vaishno Devi' },
  { src: '/images/hero891c.jpg', title: 'Golden Temple' },
  { src: '/images/hero8fe5.jpg', title: 'Ujjain Mahakal' },
  { src: '/images/hero90d6.jpg', title: 'Omkareshwar' },
  { src: '/images/hero9df0.jpg', title: 'Puri Jagannath' },
  { src: '/images/heroa9b4.jpg', title: 'Shimla Manali' },
  { src: '/images/herobe9e.jpg', title: 'Royal Rajasthan' },
  { src: '/images/heroc301.jpg', title: 'Living Root Bridge' },
  { src: '/images/heroc81f.jpg', title: 'Kaziranga Wildlife' },
  { src: '/images/herofd94.jpg', title: 'Janakpurdham' },
]

export default function MovingGalleryMarquee() {
  const [activeImg, setActiveImg] = useState(null)

  return (
    <section className="py-12 bg-[#060f2a]/75 backdrop-blur-md relative z-10 overflow-hidden border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mb-8 text-center">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.45em] text-[#ffad13] mb-2">
          Photo Stream
        </p>
        <h2
          className="text-2xl sm:text-4xl font-normal text-white"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Continuous Yatra Impressions
        </h2>
      </div>

      {/* Row 1: Leftward moving continuous marquee */}
      <div className="flex overflow-hidden select-none mb-4 group">
        <div className="flex animate-marquee gap-4 shrink-0 group-hover:[animation-play-state:paused]">
          {[...imagesRow1, ...imagesRow1].map((img, i) => (
            <div
              key={i}
              onClick={() => setActiveImg(img)}
              className="w-48 sm:w-56 h-32 sm:h-36 rounded-2xl overflow-hidden shrink-0 border border-white/20 shadow-md relative cursor-pointer hover:scale-105 transition-transform"
            >
              <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-2 left-3 right-3 text-white text-[11px] font-semibold truncate">
                {img.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Rightward moving continuous marquee */}
      <div className="flex overflow-hidden select-none group">
        <div className="flex animate-marquee-reverse gap-4 shrink-0 group-hover:[animation-play-state:paused]">
          {[...imagesRow2, ...imagesRow2].map((img, i) => (
            <div
              key={i}
              onClick={() => setActiveImg(img)}
              className="w-48 sm:w-56 h-32 sm:h-36 rounded-2xl overflow-hidden shrink-0 border border-white/20 shadow-md relative cursor-pointer hover:scale-105 transition-transform"
            >
              <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-2 left-3 right-3 text-white text-[11px] font-semibold truncate">
                {img.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImg && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveImg(null)}
        >
          <div className="max-w-3xl w-full text-center space-y-3">
            <img src={activeImg.src} alt={activeImg.title} className="max-h-[80vh] mx-auto rounded-2xl shadow-2xl border border-white/20" />
            <p className="text-white font-semibold text-lg" style={{ fontFamily: 'Cinzel, serif' }}>
              {activeImg.title}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
