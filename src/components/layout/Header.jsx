import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const PHONE = '8882027219'
const PHONE_DISPLAY = '+91 88820 27219'
const WA_URL =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20please%20share%20upcoming%20yatra%20packages%20from%20Delhi.'

const navLinks = [
  { to: '/',        label: 'Home'    },
  { to: '/trips',   label: 'Trips'   },
  { to: '/gallery', label: 'Gallery' },
  { to: '/videos',  label: 'Videos'  },
  // { to: '/blog',    label: 'Blog'    },
  { to: '/tools',   label: 'Tools'   },
]

export default function Header() {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const [progress, setProgress]   = useState(0)
  const location                  = useLocation()

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [location])

  // Scroll detection for shadow + progress bar
  useEffect(() => {
    const onScroll = () => {
      const scrollTop    = window.scrollY
      const docHeight    = document.documentElement.scrollHeight - window.innerHeight
      const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrolled(scrollTop > 40)
      setProgress(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Fixed header ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-[#ffad13]/20 backdrop-blur-xl ${
          scrolled ? 'bg-[#081847]/95 shadow-[0_12px_40px_rgba(0,0,0,0.5)]' : 'bg-[#081847]/85'
        }`}
      >
        {/* Progress bar */}
        <div className="h-[2.5px] w-full bg-white/10">
          <div
            className="h-full transition-all duration-100 shadow-[0_0_12px_#ffad13]"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #ffad13, #f47c20, #ffad13)',
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <div className="h-12 w-12 sm:h-14 sm:w-14  overflow-hidden rounded-xl bg-[#132b68] border border-[#ffad13]/30 shadow-[0_6px_20px_rgba(255,173,19,0.15)] flex items-center justify-center transition-transform group-hover:scale-105">
                <img
                  src="/logo.png"
                  alt="Sonia Travels"
                  className="h-full w-full object-contain p-1"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
              <div className="hidden sm:block text-left">
                <span
                  className="font-display font-bold text-white leading-tight text-sm block"
                  style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.04em' }}
                >
                  Sonia Travels
                </span>
                <span className="text-[10px] text-[#ffad13] font-semibold tracking-[0.2em] uppercase block">
                  Sollutions & Hospitality
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `text-sm font-semibold relative py-2 transition-all duration-200 ${
                      isActive
                        ? 'text-[#ffad13] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#ffad13] after:shadow-[0_0_8px_#ffad13]'
                        : 'text-white/80 hover:text-[#f47c20]'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA + phone */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${PHONE}`}
                className="text-white/90 hover:text-[#ffad13] text-sm font-bold flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 transition-all hover:bg-white/10"
              >
                <PhoneIcon />
                {PHONE_DISPLAY}
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs font-bold shadow-[0_8px_24px_rgba(196,82,42,0.4)] border border-[#ffad13]/30 transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(196,82,42,0.6)]"
                style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
              >
                <WAIcon />
                WhatsApp Us
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ffad13]/60 text-[#081847] shadow-[0_8px_20px_rgba(255,173,19,0.3)] transition-transform hover:scale-105"
              style={{ background: '#ffad13' }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile menu overlay ── */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: '#081847' }}
        >
          <div className="pt-20 px-6 pb-8 flex flex-col h-full">
            <nav className="flex flex-col gap-2 mt-4">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `py-3 px-4 rounded-xl text-lg font-medium transition-all ${
                      isActive
                        ? 'bg-white/10 text-[#ffad13]'
                        : 'text-white/80 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto space-y-3">
              <a
                href={`tel:${PHONE}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-white/20 text-white font-medium"
              >
                <PhoneIcon /> {PHONE_DISPLAY}
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold"
                style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
              >
                <WAIcon /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  )
}

function WAIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function HamburgerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
  )
}
