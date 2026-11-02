import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import SEO from '../components/SEO'
import TripCard from '../components/ui/TripCard'
import HeroSection from '../components/sections/HeroSection'
import DeparturesStrip from '../components/sections/DeparturesStrip'
import StatsSection from '../components/sections/StatsSection'
import WhyUsSection from '../components/sections/WhyUsSection'
import AllYatraPackagesSection from '../components/sections/AllYatraPackagesSection'
import GalleryCarouselSection from '../components/sections/GalleryCarouselSection'
import ReviewAndTransportMarquee from '../components/sections/ReviewAndTransportMarquee'
import SpecialTripsSection from '../components/sections/SpecialTripsSection'
import { featuredTrips } from '../data/trips'
import { upcomingDepartures } from '../data/departures'

const WA_URL =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20please%20share%20upcoming%20yatra%20packages%20from%20Delhi.'
const PHONE = '8882027219'

const inclusions = [
  { icon: '🏨', text: 'Hotels' },
  { icon: '🍽️', text: 'All meals' },
  { icon: '🚌', text: 'Group transport' },
  { icon: '👤', text: 'Tour manager' },
  { icon: '🛡️', text: '₹4L insurance' },
  { icon: '📞', text: '24/7 Support' },
]

const testimonials = [
  {
    name: 'Meera Sharma',
    location: 'Karol Bagh, Delhi',
    text: 'Our Char Dham Yatra with Sonia Travels was truly divine. The arrangements were flawless and the tour manager made everyone feel safe.',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    location: 'Rohini, Delhi',
    text: 'Nepal Muktinath Yatra exceeded all expectations. From hotel quality to darshan timings — perfectly organized.',
    rating: 5,
  },
  {
    name: 'Sunita Gupta',
    location: 'Connaught Place, Delhi',
    text: 'Senior-friendly pace, vegetarian meals, and caring staff. As a 68-year-old pilgrim I felt fully supported throughout.',
    rating: 5,
  },
]

const faqs = [
  {
    q: 'What is included in the tour packages?',
    a: 'All our packages include accommodation, vegetarian meals, AC transportation, temple darshan facilitation, and a personal tour manager. Airport/station transfers are also included.',
  },
  {
    q: 'Are the tours suitable for senior citizens?',
    a: 'Yes, our tours are designed to be senior-friendly with comfortable accommodations, manageable walking distances, medical support, and a caring tour manager.',
  },
  {
    q: 'How do I book a tour?',
    a: 'You can book by calling us at +91 88820 27219 or messaging us on WhatsApp. We\'ll help you choose the right package and departure date.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'Cancellation charges vary by timing and package. Please contact us for specific terms. We offer flexible rescheduling options when possible.',
  },
]

function useReveal(ref, delay = 0) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(28px)'
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
          }, delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
}

function RevealDiv({ delay = 0, className = '', children, style = {} }) {
  const ref = useRef(null)
  useReveal(ref, delay)
  return <div ref={ref} className={className} style={style}>{children}</div>
}

export default function HomePage() {
  return (
    <div className="relative z-10">
      <SEO
        title="Sonia Travels | Pilgrimage & Group Tour Operator"
        description="Book fixed departure pilgrimage & leisure group tours from New Delhi. Char Dham Yatra, Nepal Muktinath, Gujarat Jyotirlinga, Kashmir Special & more. Senior friendly with escort. Call +91 88820 27219."
        canonical="/"
      />
      {/* ── 1. Hero Landing ── */}
      <HeroSection />

      {/* ── 2. Next Departures Strip (Animated & Interactive) ── */}
      <DeparturesStrip />

      {/* ── 3. Stats Section (Animated Count-Up & Interactive Cards) ── */}
      <StatsSection />

      {/* ── Wave divider ── */}
      <div className="relative -mb-1 overflow-hidden pointer-events-none" style={{ background: 'transparent' }}>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block w-full opacity-90" style={{ height: 'clamp(48px, 7vw, 90px)' }}>
          <path d="M0,90 C240,20 480,80 720,40 C960,0 1200,70 1440,30 L1440,90 Z" fill="rgba(255, 251, 243, 0.85)" />
        </svg>
      </div>

      {/* ── 4. Inclusions bar ── */}
      <div className="border-b border-[#e8dcc8]/60 bg-[#fffbf3]/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            <span className="shrink-0 text-[0.58rem] font-semibold uppercase tracking-[0.38em] text-[#c4522a]">
              Every package includes
            </span>
            {inclusions.map(({ icon, text }) => (
              <span key={text} className="flex items-center gap-1.5 text-xs font-semibold text-[#081847]">
                <svg className="h-3.5 w-3.5 shrink-0 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── 5. Featured Trips Grid ── */}
      <section
        className="relative pt-16 pb-16 overflow-hidden bg-[#fffbf3]/85 backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <RevealDiv delay={0} className="mb-10">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.44em] text-[#c4522a]">
              Sacred circuits
            </p>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-4">
              <h2
                className="text-3xl font-normal text-[#081847] sm:text-5xl lg:text-6xl"
                style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.03em' }}
              >
                Yatras planned for every family.
              </h2>
              <Link
                to="/trips"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#c4522a]/30 bg-white/60 text-[#081847] text-sm font-semibold hover:border-[#f47c20] hover:text-[#f47c20] transition-colors shadow-sm"
              >
                View all 21 tours
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                </svg>
              </Link>
            </div>
          </RevealDiv>

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredTrips.map((trip, i) => (
              <TripCard key={trip.id} trip={trip} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Why Sonia Travels ('A journey of trust and devotion') ── */}
      <WhyUsSection />

      {/* ── 6b. Our Special Featured Trips (Placed directly below 'Why travel with us') ── */}
      <SpecialTripsSection />

      {/* ── 7. ALL YATRA PACKAGES — EVERY SACRED CIRCUIT WE OFFER ── */}
      <AllYatraPackagesSection />

      {/* ── 8. Interactive Photo Gallery Carousel ── */}
      <GalleryCarouselSection />

      {/* ── 8b. Customer Review & Yatra Transport Marquees ── */}
      <ReviewAndTransportMarquee />

      {/* ── 9. Testimonials ── */}
      <section className="bg-[#fffbf3]/85 backdrop-blur-md py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <RevealDiv delay={0} className="text-center mb-12">
            <p className="text-[#f47c20] text-xs font-semibold uppercase tracking-widest mb-3">
              Pilgrim stories
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
              What our families say
            </h2>
          </RevealDiv>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <RevealDiv key={t.name} delay={i * 100}
                className="bg-white/90 p-6 rounded-2xl border border-[#e8dcc8] shadow-sm hover:shadow-md transition-shadow backdrop-blur-sm"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-[#ffad13]">★</span>
                  ))}
                </div>
                <p className="text-[#60687a] text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-[#081847] text-sm">{t.name}</p>
                  <p className="text-[#60687a] text-xs">{t.location}</p>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. FAQ Accordion ── */}
      <section className="bg-[#f8f8f8]/85 backdrop-blur-md py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <RevealDiv delay={0} className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
              Frequently Asked Questions
            </h2>
          </RevealDiv>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="bg-white/90 p-6 rounded-2xl border border-[#e8dcc8] group backdrop-blur-sm"
              >
                <summary className="font-semibold text-[#081847] cursor-pointer hover:text-[#f47c20] flex items-center justify-between">
                  {faq.q}
                  <span className="ml-4 text-[#f47c20] transition-transform group-open:rotate-180">▾</span>
                </summary>
                <p className="mt-3 text-[#60687a] leading-relaxed text-sm">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 11. Bottom CTA Banner ── */}
      <section
        className="py-16 lg:py-20 relative overflow-hidden bg-[#081847]/80 backdrop-blur-md"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center relative z-10">
          <RevealDiv delay={0}>
            <p className="text-[#ffad13] text-xs font-semibold uppercase tracking-widest mb-4">
              Begin your journey
            </p>
            <h2
              className="text-3xl lg:text-5xl font-normal text-white mb-6"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Ready to embark on<br />your sacred yatra?
            </h2>
            <p className="text-white/80 mb-10 max-w-xl mx-auto leading-relaxed">
              Call us or send a WhatsApp message. Our team in Karol Bagh, New Delhi will guide you to the perfect pilgrimage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-white font-bold shadow-[0_18px_44px_rgba(196,82,42,0.42)] transition hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
              >
                <svg width="20" height="20" fill="white" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us Now
              </a>
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-bold border border-white/20 hover:bg-white/10 transition"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                +91 88820 27219
              </a>
            </div>
          </RevealDiv>
        </div>
      </section>
    </div>
  )
}
