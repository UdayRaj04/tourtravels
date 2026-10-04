import SEO from '../components/SEO'
import TripCard from '../components/ui/TripCard'
import CTASection from '../components/sections/CTASection'
import { trips } from '../data/trips'

const HERO_IMG = 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=1920&q=80'

const gujaratTrips = trips.filter(
  (t) => t.subtitle.toLowerCase().includes('gujarat') || t.id.includes('gujarat')
)

const jyotirlingas = [
  { name: 'Somnath',      desc: 'First among 12 Jyotirlingas, on the Arabian Sea coast.' },
  { name: 'Dwarka',       desc: 'Lord Krishna\'s capital — Dwarkadhish temple.' },
  { name: 'Omkareshwar',  desc: 'Island Jyotirlinga where the Narmada divides.' },
  { name: 'Mahakaleshwar', desc: 'The only Dakshina-mukhi Jyotirlinga in Ujjain.' },
]

const highlights = [
  { icon: '🦁', title: 'Sasan Gir',    desc: 'Asiatic lion sanctuary — India\'s last natural habitat.' },
  { icon: '🕌', title: 'Ahmedabad',    desc: 'UNESCO heritage city with Sabarmati Ashram.' },
  { icon: '⛵', title: 'Bet Dwarka',   desc: 'Island across from Dwarka for darshan by boat.' },
  { icon: '🌅', title: 'Somnath',      desc: 'Temple on the oceanfront with spectacular evening aarti.' },
]

const WA_URL = 'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20please%20share%20details%20for%20Gujarat%20Tour.'

export default function GujaratPage() {
  return (
    <>
      <SEO
        title="Sonia Travels | Gujarat Jyotirlinga & Dwarka Tour Package"
        description="Book Somnath, Dwarka, Panchdwarka & 4 Jyotirlinga Gujarat group tours from New Delhi. All-inclusive senior-friendly package with escorts. Call +91 88820 27219."
        canonical="/gujarat"
      />
      {/* Hero */}
      <section className="relative h-80 sm:h-96 lg:h-[28rem] flex items-end overflow-hidden">
        <img src={HERO_IMG} alt="Gujarat Tour" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'rgba(8,24,71,0.78)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          <p className="text-[#ffad13] text-xs font-semibold uppercase tracking-widest mb-2">
            Group Tour · Pilgrimage
          </p>
          <h1 className="text-white text-4xl lg:text-6xl font-bold leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
            Gujarat Tours
          </h1>
          <p className="text-white/70 mt-3 max-w-xl text-lg">
            Somnath · Dwarka · Sasan Gir · Ahmedabad — and up to four Jyotirlingas.
          </p>
        </div>
      </section>

      {/* Quick info bar */}
      <div style={{ background: '#081847' }} className="py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-8">
          {[
            { label: 'Options',         val: '2 tour variants'  },
            { label: 'From',            val: '₹26,900',          gold: true },
            { label: 'Next Departure',  val: '24 Sept 2026'     },
            { label: 'Duration',        val: '8–10 Nights'      },
          ].map(({ label, val, gold }) => (
            <div key={label}>
              <p className="text-white/50 text-xs uppercase tracking-wider">{label}</p>
              <p className={`font-bold text-lg mt-0.5 ${gold ? 'text-[#ffad13]' : 'text-white'}`}
                style={gold ? { fontFamily: 'Cinzel, serif' } : {}}>{val}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <section style={{ background: '#fffbf3' }} className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Jyotirlingas */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <p className="text-[#f47c20] text-xs font-semibold uppercase tracking-widest mb-2">Sacred Sites</p>
              <h2 className="text-[#081847] text-3xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>
                Jyotirlingas on the Circuit
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {jyotirlingas.map(({ name, desc }) => (
                <div key={name} className="bg-white rounded-2xl border border-[#e8dcc8] p-5 text-center hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-xl"
                    style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}>
                    🕉️
                  </div>
                  <h3 className="text-[#081847] font-bold mb-1" style={{ fontFamily: 'Cinzel, serif' }}>{name}</h3>
                  <p className="text-[#60687a] text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights + About + Booking */}
          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            <div className="lg:col-span-2 space-y-10">
              {/* Highlights */}
              <div>
                <h2 className="text-[#081847] text-2xl font-bold mb-5 gold-underline" style={{ fontFamily: 'Cinzel, serif' }}>
                  Tour Highlights
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {highlights.map(({ icon, title, desc }) => (
                    <div key={title} className="flex gap-4 bg-white p-4 rounded-xl border border-[#e8dcc8]">
                      <span className="text-2xl">{icon}</span>
                      <div>
                        <p className="text-[#081847] font-semibold text-sm mb-0.5">{title}</p>
                        <p className="text-[#60687a] text-xs leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* About */}
              <div>
                <h2 className="text-[#081847] text-2xl font-bold mb-4 gold-underline" style={{ fontFamily: 'Cinzel, serif' }}>
                  About These Tours
                </h2>
                <p className="text-[#60687a] leading-relaxed mb-4">
                  Gujarat is one of the most spiritually rich states in India, home to Somnath — the first Jyotirlinga —
                  and Dwarka, the divine capital of Lord Krishna. Shubhayatra Holidays offers two Gujarat variants:
                </p>
                <ul className="space-y-3 text-[#60687a] text-sm">
                  <li className="flex gap-3"><span className="text-[#f47c20] shrink-0 mt-0.5">→</span>
                    <div><strong className="text-[#081847]">Exclusive Gujarat (8N/9D, from ₹26,900):</strong> Somnath, Dwarka, Bet Dwarka, Sasan Gir, Ahmedabad — covering two Jyotirlingas.</div>
                  </li>
                  <li className="flex gap-3"><span className="text-[#f47c20] shrink-0 mt-0.5">→</span>
                    <div><strong className="text-[#081847]">Gujarat + Madhya Pradesh (10N/11D, from ₹34,900):</strong> All Gujarat highlights plus Omkareshwar and Mahakaleshwar — four Jyotirlingas in one tour.</div>
                  </li>
                </ul>
                <p className="text-[#60687a] leading-relaxed mt-4">
                  Both tours depart in a comfortable AC coach from Bengaluru with a full-time escort, all meals,
                  accommodation, and darshan arrangements included. Gujarat's relatively flat terrain makes these
                  tours especially suitable for senior citizens.
                </p>
              </div>
            </div>

            {/* Booking sidebar */}
            <div>
              <div className="sticky top-24 bg-white rounded-2xl shadow-lg border border-[#e8dcc8] p-6">
                <p className="text-[#60687a] text-sm mb-1">Gujarat Tour from</p>
                <p className="text-3xl font-bold text-[#f47c20] mb-1" style={{ fontFamily: 'Cinzel, serif' }}>₹26,900</p>
                <p className="text-[#60687a] text-xs mb-4">Gujarat + MP Tour from ₹34,900</p>
                <div className="flex items-center gap-2 mb-5 p-3 rounded-xl bg-[#fffbf3] border border-[#e8dcc8]">
                  <span className="w-2 h-2 rounded-full bg-[#ffad13] animate-pulse shrink-0" />
                  <div>
                    <p className="text-[#60687a] text-xs">Next departure</p>
                    <p className="text-[#081847] text-sm font-semibold">24 Sept 2026</p>
                  </div>
                </div>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                  className="block text-center py-3.5 rounded-xl text-white font-semibold mb-3"
                  style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}>
                  Enquire on WhatsApp
                </a>
                <a href="tel:8884459994"
                  className="block text-center py-3 rounded-xl border border-[#e8dcc8] text-[#081847] font-medium text-sm">
                  Call +91 8884459994
                </a>
              </div>
            </div>
          </div>

          {/* Tour cards */}
          <div>
            <h2 className="text-[#081847] text-2xl font-bold mb-8" style={{ fontFamily: 'Cinzel, serif' }}>
              Gujarat Tour Options
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gujaratTrips.map((t) => <TripCard key={t.id} trip={t} />)}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
