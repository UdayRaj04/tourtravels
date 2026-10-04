import SEO from '../components/SEO'
import { Link } from 'react-router-dom'
import TripCard from '../components/ui/TripCard'
import CTASection from '../components/sections/CTASection'
import { trips } from '../data/trips'

const HERO_IMG = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80'
const PHONE_DISPLAY = '+91 88820 27219'
const PHONE = '8882027219'
const WA_URL = 'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20please%20share%20details%20for%20Char%20Dham%20Yatra.'

const chardhamTrips = trips.filter(
  (t) => t.id === 'char-dham-yatra' || t.id === 'kedarnath-badrinath-do-dham-yatra'
)

const itinerary = [
  { day: 'Day 1–2', title: 'New Delhi & Barkot', desc: 'Depart New Delhi. Arrive Haridwar. Ganga aarti. Drive to Barkot.' },
  { day: 'Day 3', title: 'Yamunotri Darshan', desc: 'Trek to Yamunotri temple. Janki Chatti base. Return to Barkot.' },
  { day: 'Day 4', title: 'Uttarkashi & Harsil', desc: 'Drive to Uttarkashi. Evening prayer. Drive towards Gangotri.' },
  { day: 'Day 5', title: 'Gangotri Darshan', desc: 'Visit Gangotri temple. Return to Uttarkashi.' },
  { day: 'Day 6–7', title: 'Sitapur & Kedarnath', desc: 'Drive to Sitapur. Pony/helicopter to Kedarnath. Darshan at Kedarnath temple.' },
  { day: 'Day 8', title: 'Badrinath', desc: 'Drive to Badrinath. Mana village visit. Badrinath darshan.' },
  { day: 'Day 9', title: 'Rudraprayag & Haridwar', desc: 'Descend. Visit Rudraprayag confluence. Reach Haridwar.' },
  { day: 'Day 10', title: 'Rishikesh & Return', desc: 'Rishikesh visit. Return journey to New Delhi.' },
  { day: 'Day 11–12', title: 'Arrive New Delhi', desc: 'Arrive home. Tour concludes with divine blessings.' },
]

const faqs = [
  {
    q: 'Is the Char Dham Yatra suitable for senior citizens?',
    a: 'Yes. We maintain a comfortable pace, offer pony/doli/helicopter options for Kedarnath, and select hotels with minimal stairs.',
  },
  {
    q: 'What is the best time to do Char Dham Yatra?',
    a: 'May–June and September–October are ideal. The portals remain closed during monsoon (July–August) and winter (November–April).',
  },
  {
    q: 'Are helicopter services included?',
    a: 'Helicopter for Kedarnath is optional at an additional cost. We assist with booking if you choose this upgrade.',
  },
  {
    q: 'What documents are required?',
    a: 'Aadhaar card, Biometric registration (done at Haridwar), and a basic medical fitness certificate are required.',
  },
]

export default function ChardhamPage() {
  return (
    <div className="relative z-10 min-h-screen bg-[#fffbf3]/75 backdrop-blur-md">
      <SEO
        title="Sonia Travels | Char Dham Yatra Package"
        description="Book Char Dham Yatra (Yamunotri, Gangotri, Kedarnath, Badrinath) from Delhi. 12 days tour with hotels, meals, transport & escort. Call +91 88820 27219."
        canonical="/chardham"
      />
      {/* Hero */}
      <section className="relative h-80 sm:h-96 lg:h-[28rem] flex items-end overflow-hidden bg-[#081847]/75 backdrop-blur-md border-b border-white/10">
        <img src={HERO_IMG} alt="Char Dham Yatra" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          <p className="text-[#ffad13] text-xs font-semibold uppercase tracking-widest mb-2">Pilgrimage · Uttarakhand</p>
          <h1 className="text-white text-4xl lg:text-6xl font-bold leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
            Char Dham Yatra
          </h1>
          <p className="text-white/80 mt-3 max-w-xl text-lg">
            Yamunotri · Gangotri · Kedarnath · Badrinath — the four sacred shrines of Uttarakhand.
          </p>
        </div>
      </section>

      {/* Quick info bar */}
      <div className="bg-[#081847]/80 backdrop-blur-md py-5 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-8">
          {[
            { label: 'Duration', val: '11 Nights / 12 Days' },
            { label: 'From', val: '₹37,900', gold: true },
            { label: 'Departures', val: 'Fixed group dates' },
            { label: 'Suitability', val: 'All ages, senior-friendly' },
          ].map(({ label, val, gold }) => (
            <div key={label}>
              <p className="text-xs text-white/50 uppercase tracking-widest">{label}</p>
              <p className={`font-bold ${gold ? 'text-[#ffad13] text-lg' : 'text-white'}`}>{val}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
                About the Sacred Circuit
              </h2>
              <p className="text-[#60687a] leading-relaxed text-base">
                The Char Dham Yatra in the Garhwal Himalayas is one of Hinduism's most sacred pilgrimage circuits.
                Over 12 days, we guide you through Yamunotri (origin of River Yamuna), Gangotri (seat of Goddess Ganga),
                Kedarnath (one of the 12 Jyotirlingas), and Badrinath (home of Lord Badri Narayan).
              </p>
              <p className="text-[#60687a] leading-relaxed text-base">
                Our tours depart directly from New Delhi, with comfortable AC vehicles, handpicked hotel stays, pure vegetarian meals,
                and an experienced tour manager ensuring your family travels with total peace of mind.
              </p>

              {/* Inclusions grid */}
              <div className="bg-white/80 p-6 rounded-2xl border border-[#e8dcc8] space-y-4 shadow-sm backdrop-blur-sm">
                <h3 className="font-bold text-[#081847] text-lg">What Sonia Travels Provides</h3>
                <div className="grid sm:grid-cols-2 gap-3 text-sm text-[#081847]">
                  {[
                    '✓ AC Tempo Traveler / Bus from Delhi',
                    '✓ Hotels on twin/triple sharing',
                    '✓ Pure veg breakfast, lunch & dinner',
                    '✓ Tour Manager accompanying group',
                    '✓ Biometric registration assistance',
                    '✓ Travel insurance up to ₹4 Lakhs',
                  ].map((item) => (
                    <div key={item}>{item}</div>
                  ))}
                </div>
              </div>

              {/* Itinerary overview */}
              <div className="space-y-4 pt-4">
                <h3 className="text-2xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
                  Yatra Schedule
                </h3>
                <div className="space-y-3">
                  {itinerary.map(({ day, title, desc }) => (
                    <div key={day} className="bg-white/80 p-4 rounded-xl border border-[#e8dcc8] flex gap-4 backdrop-blur-sm">
                      <span className="font-bold text-[#c4522a] text-sm shrink-0 w-24">{day}</span>
                      <div>
                        <p className="font-semibold text-[#081847] text-sm">{title}</p>
                        <p className="text-[#60687a] text-xs mt-0.5">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="space-y-6">
              <div className="bg-white/90 p-6 rounded-2xl border border-[#e8dcc8] shadow-lg space-y-4 backdrop-blur-sm">
                <h3 className="font-bold text-[#081847] text-xl" style={{ fontFamily: 'Cinzel, serif' }}>
                  Enquire for Seats
                </h3>
                <p className="text-[#60687a] text-sm">
                  Char Dham seats fill up fast. Connect with our New Delhi team for current batch dates and early bird booking.
                </p>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center w-full py-3.5 rounded-xl text-white font-bold shadow-md"
                  style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
                >
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="block text-center w-full py-3 rounded-xl border border-[#081847] text-[#081847] font-semibold text-sm hover:bg-[#fffbf3] transition"
                >
                  Call {PHONE_DISPLAY}
                </a>
              </div>

              {/* FAQs */}
              <div className="bg-white/80 p-6 rounded-2xl border border-[#e8dcc8] space-y-4 backdrop-blur-sm">
                <h3 className="font-bold text-[#081847] text-lg">FAQs</h3>
                {faqs.map(({ q, a }) => (
                  <details key={q} className="group">
                    <summary className="font-semibold text-xs text-[#081847] cursor-pointer hover:text-[#f47c20]">
                      {q}
                    </summary>
                    <p className="text-[#60687a] text-xs mt-1.5 leading-relaxed">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Packages Grid */}
      <section className="py-12 bg-[#fffbf3]/80 border-t border-[#e8dcc8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#081847] mb-8" style={{ fontFamily: 'Cinzel, serif' }}>
            Uttarakhand Pilgrimage Packages
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {chardhamTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
