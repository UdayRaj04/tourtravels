import { Link } from 'react-router-dom'

const specialTrips = [
  {
    id: 'chardham',
    title: 'Char Dham Yatra',
    subtitle: 'Yamunotri · Gangotri · Kedarnath · Badrinath',
    image: '/images/hero04da.jpg',
    url: '/trips/chardham-yatra',
    badge: '✨ Char Dham',
  },
  {
    id: 'nepal',
    title: 'Nepal Yatra',
    subtitle: 'Kathmandu · Pokhara · Muktinath',
    image: '/images/hero152b.jpg',
    url: '/trips/nepal-yatra',
    badge: '🏔️ Nepal Yatra',
  },
  {
    id: 'gujarat',
    title: 'Delhi Gujarat Yatra',
    subtitle: 'Dwarka · Somnath · Girnar',
    image: '/images/hero6cb2.jpg',
    url: '/trips/delhi-gujarat-somnath-dwarka-yatra',
    badge: '🕉️ Delhi Gujarat Somnath Dwarka',
  },
  {
    id: 'Delhi-Ayodhya-Varanasi',
    title: 'Ayodhya Varanasi ',
    subtitle: 'Varanasi · Ayodhya · Prayagraj',
    image: '/images/hero3e6e.jpg',
    url: '/trips/delhi-ayodhya-varanasi-yatra',
    badge: '🚩 Ram Mandir Sangam',
  },
  {
    id: 'Srinagar-Gulmarg-Pahalgam',
    title: 'Kashmir Special',
    subtitle: 'Srinagar · Gulmarg · Pahalgam',
    image: '/images/hero6b10.jpg',
    url: '/trips/srinagar-gulmarg-pahalgam-kashmir-special',
    badge: '🌸 Kashmir Special',
  },
]

export default function SpecialTripsSection() {
  return (
    <section className="py-12 sm:py-16 bg-[#081847]/40 backdrop-blur-md relative z-10 overflow-hidden border-t border-b border-[#ffad13]/20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ffad13]/30 bg-[#081847]/50 px-4 py-1 text-[0.6rem] font-bold uppercase tracking-[0.4em] text-[#ffad13] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13] animate-pulse" />
            Signature Departures
          </span>
          <h2
            className="mt-2 text-2xl sm:text-3xl font-normal text-white"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <span className="text-gold-gradient">Our Special Featured Yatras</span>
          </h2>
        </div>

        {/* Compact 5-Card Grid */}
        // in mobile view show only 4 trips, in desktop view show 5 trips
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {specialTrips.map((trip) => (
            <Link
              key={trip.id}
              to={trip.url}
              className="group rounded-2xl border border-[#ffad13]/30 bg-[#081847]/50 backdrop-blur-md overflow-hidden shadow-md hover:border-[#ffad13]/80 hover:shadow-[0_12px_32px_rgba(255,173,19,0.3)] transition-all duration-300 flex flex-col hover:-translate-y-1"
            >
              {/* Compact Image */}
              <div className="relative h-32 sm:h-36 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081847] via-[#081847]/30 to-transparent" />

                {/* Compact Badge */}
                <div className="absolute top-2.5 left-2.5">
                  <span className="inline-block rounded-full bg-[#081847]/80 border border-[#ffad13]/40 px-2 py-0.5 text-[10px] font-bold text-[#ffad13] backdrop-blur-sm">
                    {trip.badge}
                  </span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    className="text-base sm:text-lg font-normal text-white group-hover:text-[#ffad13] transition-colors leading-snug"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {trip.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-white/70 line-clamp-1">
                    {trip.subtitle}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#ffad13]">
                  <span>Explore Yatra</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
