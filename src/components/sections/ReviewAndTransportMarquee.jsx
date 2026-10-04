import { useState } from 'react'

// Generate 20 customer review images from /reviewimg/
const reviewImages = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  src: `/reviewimg/${i + 1}.jpeg`,
  title: `Customer Feedback #${i + 1}`,
  category: 'Customer Reviews',
}))

// Generate 20 transportation images from /transport/
const transportImages = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  src: `/transport/${i + 1}.jpeg`,
  title: `Yatra Vehicle #${i + 1}`,
  category: 'Vehicles & Transport',
}))

export default function ReviewAndTransportMarquee() {
  const [lightboxImg, setLightboxImg] = useState(null)

  return (
    <section className="py-14 bg-[#081847]/80 backdrop-blur-md relative z-10 overflow-hidden border-t border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mb-10 text-center">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.45em] text-[#ffad13] mb-2">
          Real Experiences &amp; Comfort
        </p>
        <h2
          className="text-3xl sm:text-4xl font-normal text-white"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Customer Reviews &amp; Yatra Transport
        </h2>
        <p className="mt-3 text-sm text-white/80 max-w-xl mx-auto">
          Take a look at photos shared by our happy pilgrim families and our fleet of luxury AC buses, Tempo Travelers, and SUVs.
        </p>
      </div>

      {/* ── Marquee 1: Customer Reviews (Leftward animation) ── */}
      <div className="mb-8">
        <div className="max-w-7xl mx-auto px-5 mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#ffad13] flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ffad13] animate-pulse" />
            Pilgrim Reviews &amp; Group Photos
          </span>
          <span className="text-[10px] text-white/60 uppercase tracking-widest hidden sm:inline">
            Scrolls automatically · Click to expand
          </span>
        </div>
        <div className="flex overflow-hidden select-none group marquee-mask">
          <div className="flex animate-marquee gap-4 shrink-0 group-hover:[animation-play-state:paused]">
            {[...reviewImages, ...reviewImages].map((img, idx) => (
              <div
                key={`rev-${idx}`}
                onClick={() => setLightboxImg(img)}
                className="w-48 sm:w-60 h-36 sm:h-44 rounded-2xl overflow-hidden shrink-0 border border-[#ffad13]/30 shadow-[0_8px_24px_rgba(0,0,0,0.4)] relative cursor-pointer hover:scale-105 hover:border-[#ffad13]/80 hover:shadow-[0_12px_32px_rgba(255,173,19,0.3)] transition-all duration-300 bg-[#060f2a]"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                  <span className="truncate drop-shadow-sm">Review Image #{img.id}</span>
                  <span className="text-[10px] bg-[linear-gradient(135deg,#f47c20,#c4522a)] border border-[#ffad13]/40 px-2 py-0.5 rounded-full font-bold shadow-md">Zoom</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Marquee 2: Vehicles & Transport (Rightward animation) ── */}
      <div>
        <div className="max-w-7xl mx-auto px-5 mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#ffad13] flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#f47c20] animate-pulse" />
            Transport Fleet &amp; Luxury Buses
          </span>
          <span className="text-[10px] text-white/60 uppercase tracking-widest hidden sm:inline">
            Scrolls automatically · Click to expand
          </span>
        </div>
        <div className="flex overflow-hidden select-none group marquee-mask">
          <div className="flex animate-marquee-reverse gap-4 shrink-0 group-hover:[animation-play-state:paused]">
            {[...transportImages, ...transportImages].map((img, idx) => (
              <div
                key={`trans-${idx}`}
                onClick={() => setLightboxImg(img)}
                className="w-48 sm:w-60 h-36 sm:h-44 rounded-2xl overflow-hidden shrink-0 border border-[#ffad13]/30 shadow-[0_8px_24px_rgba(0,0,0,0.4)] relative cursor-pointer hover:scale-105 hover:border-[#ffad13]/80 hover:shadow-[0_12px_32px_rgba(255,173,19,0.3)] transition-all duration-300 bg-[#060f2a]"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                  <span className="truncate drop-shadow-sm">Fleet Vehicle #{img.id}</span>
                  <span className="text-[10px] bg-[linear-gradient(135deg,#c4522a,#081847)] border border-[#ffad13]/40 px-2 py-0.5 rounded-full font-bold shadow-md">Zoom</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Lightbox Modal ── */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightboxImg(null)}
        >
          <div className="max-w-3xl w-full text-center space-y-4 relative">
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute -top-10 right-0 text-white text-2xl font-bold bg-white/20 hover:bg-white/40 h-10 w-10 rounded-full flex items-center justify-center transition"
            >
              ✕
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="max-h-[75vh] mx-auto rounded-2xl shadow-2xl border border-white/20 object-contain"
            />
            <div>
              <p
                className="text-white font-semibold text-lg"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {lightboxImg.category} · {lightboxImg.title}
              </p>
              <p className="text-white/60 text-xs mt-1">Sonia Travels Official Archive</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
