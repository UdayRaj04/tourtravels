import { Link } from 'react-router-dom'

const PHONE = '8882027219'
const PHONE_DISPLAY = '+91 88820 27219'
const WA_URL =
  'https://wa.me/918882027219?text=Namaste%20Sonia%20Travels%2C%20please%20share%20upcoming%20yatra%20packages%20from%20Delhi.'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{ background: '#060f2a' }}
      className="relative z-20 text-white/80 border-t border-white/10 pb-20 sm:pb-0"
    >
      {/* ── Main footer body ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-xl bg-[#132b68] shadow-[0_6px_20px_rgba(19,43,104,0.3)] flex items-center justify-center border border-white/10">
                <img
                  src="/logo.png"
                  alt="Sonia Travels"
                  className="h-full w-full object-contain p-1"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
              </div>
              <span
                className="font-display text-white font-bold leading-tight text-lg"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                Sonia Travels
                <br />
                <span className="text-[#ffad13] text-xs font-normal tracking-widest uppercase">
                  Sollutions & Hospitality
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/70">
              Fixed departure pilgrimage &amp; leisure group tours from New Delhi.
              Trusted by 500+ families across India.
            </p>

            {/* Social links */}
            <div className="flex gap-3 pt-2">
              <SocialLink href={WA_URL} label="WhatsApp">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </SocialLink>
              <SocialLink href="mailto:soniatravels1003@gmail.com" label="Email">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </SocialLink>
              <SocialLink href="https://www.facebook.com/Soniatravels01" label="Facebook">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z"/>
                </svg>
              </SocialLink>
              <SocialLink href="https://www.instagram.com/sonia_travels_" label="Instagram">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.35 3.608 1.325.975.975 1.263 2.242 1.325 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.35 2.633-1.325 3.608-.975.975-2.242 1.263-3.608 1.325-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.35-3.608-1.325-.975-.975-1.263-2.242-1.325-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.35-2.633 1.325-3.608.975-.975 2.242-1.263 3.608-1.325C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.773.131 4.602.417 3.635 1.385 2.668 2.352 2.382 3.523 2.323 4.802.013 8.332 0 8.741 0 12c0 3.259.013 3.668.072 4.948.059 1.279.345 2.45 1.312 3.417.967.967 2.138 1.253 3.417 1.312C8.332 23.987 8.741 24 12 24c3.259 0 3.668-.013 4.948-.072 1.279-.059 2.45-.345 3.417-1.312.967-.967 1.253-2.138 1.312-3.417.059-1.28.072-1.689.072-4.948 0-3.259-.013-3.668-.072-4.948-.059-1.279-.345-2.45-1.312-3.417-.967-.967-2.138-1.253-3.417-1.312C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </SocialLink>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3
              className="text-[#ffad13] font-semibold text-xs uppercase tracking-widest mb-5"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/',         label: 'Home'      },
                { to: '/trips',    label: 'All Trips' },
                { to: '/chardham', label: 'Char Dham' },
                { to: '/nepal',    label: 'Nepal'     },
                { to: '/gujarat',  label: 'Gujarat'   },
                { to: '/blog',     label: 'Blog'      },
                { to: '/tools',    label: 'Tools'     },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="hover:text-[#ffad13] transition-colors duration-200 text-white/80"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular tours */}
          <div>
            <h3
              className="text-[#ffad13] font-semibold text-xs uppercase tracking-widest mb-5"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Popular Tours
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/trips/char-dham-yatra', label: 'Char Dham Yatra' },
                { to: '/trips/nepal-spiritual-circuit', label: 'Nepal Spiritual Circuit' },
                { to: '/trips/gujarat-group-tour', label: 'Exclusive Gujarat' },
                { to: '/trips/kashi-ayodhya-prayagraj-yatra', label: 'Kashi Ayodhya Prayagraj' },
                { to: '/trips/kashmir-special', label: 'Kashmir Special' },
                { to: '/trips/kedarnath-badrinath-do-dham-yatra', label: 'Do Dham Yatra' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="hover:text-[#ffad13] transition-colors duration-200 text-white/80"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-[#ffad13] font-semibold text-xs uppercase tracking-widest mb-5"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <span className="mt-0.5 shrink-0 text-[#ffad13]">
                  <PinIcon />
                </span>
                <span className="text-white/80 leading-relaxed">
                  WEA 16/19, Azmal Khan Road, Karol Bagh,
                  New Delhi – 110005
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <span className="text-[#ffad13]"><PhoneIcon /></span>
                <a href={`tel:${PHONE}`} className="hover:text-[#ffad13] transition-colors text-white/80 font-medium">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <span className="text-[#ffad13]"><WAIcon /></span>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#ffad13] transition-colors text-white/80">
                  WhatsApp Us
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <span className="text-[#ffad13]"><MailIcon /></span>
                <a
                  href="mailto:soniatravels1003@gmail.com"
                  className="hover:text-[#ffad13] transition-colors text-white/80 break-all"
                >
                  soniatravels1003@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10 bg-[#040a1d]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {year} Sonia Travels. All rights reserved.</p>
          <p>Crafted with 🙏 for pilgrims across India</p>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      aria-label={label}
      className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 hover:bg-[#f47c20] text-white transition-colors duration-200"
    >
      {children}
    </a>
  )
}

function PinIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  )
}
function PhoneIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  )
}
function WAIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
function MailIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  )
}
