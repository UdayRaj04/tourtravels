import SEO from '../components/SEO'
import TripCard from '../components/ui/TripCard'
import CTASection from '../components/sections/CTASection'
import { trips } from '../data/trips'

const HERO_IMG = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=80'

const nepalTrips = trips.filter((t) =>
  t.category === 'International Yatra' || t.slug.includes('nepal')
)

const highlights = [
  { icon: '✈️', title: 'Lumbini',       desc: 'Birthplace of Lord Buddha — a UNESCO World Heritage Site.' },
  { icon: '⛵', title: 'Pokhara',        desc: 'Peaceful lakeside town with views of Annapurna range.' },
  { icon: '🏔️', title: 'Muktinath',     desc: 'Sacred Vishnu temple at 3,800m altitude in Mustang district.' },
  { icon: '🕍', title: 'Pashupatinath', desc: "Kathmandu's great Shiva temple on the Bagmati river." },
  { icon: '🙏', title: 'Manokamna',     desc: 'Cable-car temple of the wish-granting goddess.' },
  { icon: '🏛️', title: 'Janakpur',      desc: 'Birthplace of Sita Mata — Janaki Mandir.' },
]

const WA_URL = 'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20please%20share%20details%20for%20Nepal%20Yatra.'

export default function NepalPage() {
  return (
    <>
      <SEO
        title="Sonia Travels | Nepal Muktinath Yatra Tour Package"
        description="Book Nepal Muktinath Yatra tour packages from New Delhi. Lumbini, Pokhara, Muktinath, Kathmandu, Manokamna & Janakpur with charter flight option. Call +91 88820 27219."
        canonical="/nepal"
      />
      {/* Hero */}
      <section className="relative h-80 sm:h-96 lg:h-[28rem] flex items-end overflow-hidden">
        <img src={HERO_IMG} alt="Nepal Yatra" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'rgba(8,24,71,0.78)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          <p className="text-[#ffad13] text-xs font-semibold uppercase tracking-widest mb-2">
            International Pilgrimage
          </p>
          <h1 className="text-white text-4xl lg:text-6xl font-bold leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
            Nepal Yatra
          </h1>
          <p className="text-white/70 mt-3 max-w-xl text-lg">
            Lumbini · Pokhara · Muktinath · Kathmandu · Janakpur — sacred Nepal with full comfort.
          </p>
        </div>
      </section>

      {/* Quick info bar */}
      <div style={{ background: '#081847' }} className="py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-8">
          {[
            { label: 'Options',     val: '3 tour variants available' },
            { label: 'From',        val: '₹28,900',                   gold: true },
            { label: 'Next departure', val: '11 Oct 2026' },
            { label: 'Type',        val: 'International pilgrimage' },
          ].map(({ label, val, gold }) => (
            <div key={label}>
              <p className="text-white/50 text-xs uppercase tracking-wider">{label}</p>
              <p className={`font-bold text-lg mt-0.5 ${gold ? 'text-[#ffad13]' : 'text-white'}`}
                style={gold ? { fontFamily: 'Cinzel, serif' } : {}}>{val}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Highlights */}
      <section style={{ background: '#fffbf3' }} className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#f47c20] text-xs font-semibold uppercase tracking-widest mb-2">Destinations Covered</p>
            <h2 className="text-[#081847] text-3xl lg:text-4xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>
              Sacred sites across Nepal
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {highlights.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl border border-[#e8dcc8] p-5 hover:shadow-md transition-shadow">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-3"
                  style={{ background: 'linear-gradient(135deg, #fff3e0, #ffe0b2)' }}>
                  {icon}
                </div>
                <h3 className="text-[#081847] font-bold mb-1" style={{ fontFamily: 'Cinzel, serif' }}>{title}</h3>
                <p className="text-[#60687a] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* About */}
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-[#081847] text-2xl font-bold mb-4 gold-underline" style={{ fontFamily: 'Cinzel, serif' }}>
                About Our Nepal Tours
              </h2>
              <p className="text-[#60687a] leading-relaxed mb-4">
                Nepal is home to some of the most important pilgrimage sites in the Hindu and Buddhist traditions.
                Shubhayatra Holidays offers three distinct Nepal itineraries — from the budget-friendly Nepal Spiritual
                Circuit to the Premium Charter with internal flights at Muktinath.
              </p>
              <p className="text-[#60687a] leading-relaxed mb-4">
                All tours depart from Bengaluru and include visa formalities, border crossings, internal transport,
                accommodation, and guided darshan at all major temples. Our escort accompanies the group throughout
                Nepal — so you can focus entirely on the spiritual experience.
              </p>
              <p className="text-[#60687a] leading-relaxed">
                Muktinath, situated at an altitude of 3,800 metres, is one of the holiest Vishnu kshetras. Our
                Premium Charter uses helicopter sectors to make this accessible even for senior pilgrims.
              </p>
            </div>

            {/* Booking sidebar */}
            <div>
              <div className="bg-white rounded-2xl shadow-lg border border-[#e8dcc8] p-6">
                <p className="text-[#60687a] text-sm mb-1">Spiritual Circuit from</p>
                <p className="text-3xl font-bold text-[#f47c20] mb-1" style={{ fontFamily: 'Cinzel, serif' }}>₹28,900</p>
                <p className="text-[#60687a] text-xs mb-4">Premium Charter from ₹75,500</p>
                <div className="flex items-center gap-2 mb-5 p-3 rounded-xl bg-[#fffbf3] border border-[#e8dcc8]">
                  <span className="w-2 h-2 rounded-full bg-[#ffad13] animate-pulse shrink-0" />
                  <p className="text-[#081847] text-sm font-semibold">Next: 11 Oct 2026</p>
                </div>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                  className="block text-center py-3.5 rounded-xl text-white font-semibold mb-3"
                  style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}>
                  Enquire on WhatsApp
                </a>
                <a href="tel:8882027219"
                  className="block text-center py-3 rounded-xl border border-[#e8dcc8] text-[#081847] font-medium text-sm">
                  Call +91 88820 27219
                </a>
              </div>
            </div>
          </div>

          {/* Tour cards */}
          <div className="mt-16">
            <h2 className="text-[#081847] text-2xl font-bold mb-8" style={{ fontFamily: 'Cinzel, serif' }}>
              Choose Your Nepal Tour
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {nepalTrips.map((t) => <TripCard key={t.id} trip={t} />)}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
