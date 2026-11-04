import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { trips } from '../../data/trips'

const faqData = [
  {
    id: 1,
    icon: '🎁',
    gradient: 'from-[#ff5a43] to-[#ff8c42]',
    glow: 'shadow-[#ff5a43]/30',
    bgAccent: 'from-[#fff5f3] to-[#fff8f0]',
    borderAccent: 'border-[#ff5a43]/20',
    question: 'What is included in the package price?',
    answer:
      'All our fixed packages include verified 3-star hotel accommodations on a double/triple sharing basis, daily breakfast and pure vegetarian satvik dinner, dedicated AC commercial transportation (Tempo Traveller / Innova / Mini Bus) with all interstate toll taxes, state permits, parking fees, and driver allowances. You also get 24×7 pilgrimage assistance and a dedicated tour manager from Delhi.'
  },
  {
    id: 2,
    icon: '🙏',
    gradient: 'from-[#00b894] to-[#00cec9]',
    glow: 'shadow-[#00b894]/30',
    bgAccent: 'from-[#f0fffe] to-[#f0fff8]',
    borderAccent: 'border-[#00b894]/20',
    question: 'Are your yatras suitable for senior citizens?',
    answer:
      'Yes! Over 65% of our yatris are senior citizens. We ensure an unhurried, comfortable pilgrimage with front-seat priority in Tempo Travellers, ground-floor or elevator-accessible rooms in all hotels, freshly cooked digestible satvik meals, and vehicle drops as close to temple gates as local administration allows. We also assist with authorized pony, palki, and helicopter bookings.'
  },
  {
    id: 3,
    icon: '🍱',
    gradient: 'from-[#7c5cfc] to-[#a855f7]',
    glow: 'shadow-[#7c5cfc]/30',
    bgAccent: 'from-[#faf5ff] to-[#f5f0ff]',
    borderAccent: 'border-[#7c5cfc]/20',
    question: 'What food is served on the tour?',
    answer:
      'We serve 100% pure vegetarian, freshly prepared, hygienic satvik food (morning breakfast and wholesome hot dinner). Dishes are prepared with low spices suitable for all age groups. Special dietary preferences such as strict Jain food (without onion and garlic) or South Indian meals can be arranged with prior notice during booking.'
  },
  {
    id: 4,
    icon: '🚌',
    gradient: 'from-[#38b6ff] to-[#0ea5e9]',
    glow: 'shadow-[#38b6ff]/30',
    bgAccent: 'from-[#f0f9ff] to-[#e0f2fe]',
    borderAccent: 'border-[#38b6ff]/20',
    question: 'Which cities do your yatras depart from?',
    answer:
      'All our guaranteed fixed group departures originate from New Delhi (Karol Bagh Head Office, with coordinated pickups at Delhi Airport Terminal 3 and New Delhi Railway Station NDLS). For yatris traveling from Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, or Gujarat, our team coordinates connecting train/flight arrival schedules and airport pickups in Delhi.'
  },
  {
    id: 5,
    icon: '✅',
    gradient: 'from-[#f47c20] to-[#ffad13]',
    glow: 'shadow-[#f47c20]/30',
    bgAccent: 'from-[#fffbeb] to-[#fff7e0]',
    borderAccent: 'border-[#f47c20]/20',
    question: 'Are the dates and prices confirmed?',
    answer:
      'Yes. Once your booking advance token is received, your departure batch date, seat number, and package price are 100% locked. Sonia Travels follows a transparent pricing policy with zero hidden fees, zero fuel surcharges, and no surprise escalation after booking.'
  },
  {
    id: 6,
    icon: '🏔️',
    gradient: 'from-[#e84393] to-[#f43f8e]',
    glow: 'shadow-[#e84393]/30',
    bgAccent: 'from-[#fff0f8] to-[#ffe4f2]',
    borderAccent: 'border-[#e84393]/20',
    question: 'Is travel insurance provided?',
    answer:
      'Basic travel assistance is included in all packages. We strongly recommend purchasing comprehensive travel insurance, especially for high-altitude yatras like Chardham or Amarnath. Our team can guide you to reputed insurance providers and help ensure your policy covers pilgrimage-specific scenarios including altitude sickness and trip disruption.'
  }
]

const monthsList = [
  'Nov 2026','Dec 2026','Jan 2027','Feb 2027','Mar 2027',
  'Apr 2027','May 2027','Jun 2027','Jul 2027','Aug 2027',
  'Sep 2027','Oct 2027'
]

const travellerOptions = [
  '1 traveller','2 travellers','3 travellers','4 travellers',
  '5 travellers','6 travellers','8+ travellers','Group (10+)'
]

/* ── Decorative floating om / lotus glyphs ── */
const Deco = ({ className, children }) => (
  <div className={`absolute select-none pointer-events-none opacity-[0.055] font-bold ${className}`}>{children}</div>
)

export default function FAQAndBookingSection() {
  const [openId, setOpenId] = useState(1)
  const [name, setName]     = useState('')
  const [selectedYatra, setSelectedYatra] = useState('')
  const [month, setMonth]   = useState('Nov 2026')
  const [travellers, setTravellers] = useState('2 travellers')
  const [hasSeniors, setHasSeniors] = useState(false)
  const [sent, setSent]     = useState(false)

  const yatraOptions = useMemo(() => {
    const list = trips.map(t => t.title)
    if (!list.some(t => t.toLowerCase().includes('chardham'))) list.unshift('Char Dham Yatra')
    return list
  }, [])

  // set default selection after first render
  React.useEffect(() => {
    if (!selectedYatra && yatraOptions.length) setSelectedYatra(yatraOptions[0])
  }, [yatraOptions, selectedYatra])

  const toggleFAQ = id => setOpenId(prev => (prev === id ? null : id))

  const handleSendWhatsApp = () => {
    if (!name.trim()) return
    const phone = '918882027219'
    const msg = `Namaste Sonia Travels! 🙏 I would like to plan my yatra:\n• Name: ${name.trim()}\n• Yatra Package: ${selectedYatra}\n• Departure Month: ${month}\n• Group Size: ${travellers}\n• Senior Citizens: ${hasSeniors ? 'Yes – senior care needed' : 'None'}\n\nPlease share available dates, itinerary & pricing. Jai Shri Ram! 🚩`
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f3e8] via-[#fffdf8] to-[#eef4ff] py-20 sm:py-28">

      {/* ── Deep layered background glows ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[55vw] h-[55vw] rounded-full bg-[#ffad13]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[45vw] h-[45vw] rounded-full bg-[#7c5cfc]/10 blur-[100px]" />
        <div className="absolute top-1/3 right-1/4 w-[30vw] h-[30vw] rounded-full bg-[#f47c20]/8 blur-[80px]" />
      </div>

      {/* ── Decorative Sanskrit / symbol watermarks ── */}
      <Deco className="text-[18vw] text-[#f47c20] top-[-4%] right-[-2%] leading-none" style={{ fontFamily: 'serif' }}>ॐ</Deco>
      <Deco className="text-[10vw] text-[#081847] bottom-[2%] left-[1%] leading-none" style={{ fontFamily: 'serif' }}>卐</Deco>

      {/* ── Subtle dot-grid overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle, #081847 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* ══ Section heading ══ */}
        <div className="mb-14 sm:mb-20">
          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-[#f47c20]/30 rounded-full px-5 py-2 shadow-sm mb-5"
          >
            <span className="text-lg">❓</span>
            <span className="text-xs font-bold tracking-widest text-[#f47c20] uppercase">Frequently Asked</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-[3.8rem] font-normal tracking-wide leading-tight text-[#081847]"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            EVERYTHING YOU NEED
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-[3.8rem] font-normal tracking-wide leading-tight bg-gradient-to-r from-[#ffad13] via-[#f47c20] to-[#e11d48] bg-clip-text text-transparent mt-1"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            BEFORE YOU BOOK.
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 max-w-xl text-sm sm:text-base text-[#60687a] leading-relaxed"
          >
            Answers to the questions every yatri asks before beginning their sacred journey.
          </motion.p>
        </div>

        {/* ══ 2-Column Grid ══ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* ── LEFT: FAQ Accordion ── */}
          <div className="lg:col-span-7 space-y-3">
            {faqData.map((faq, idx) => {
              const isOpen = openId === faq.id
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                >
                  <div
                    className={`group rounded-2xl border overflow-hidden transition-all duration-300 cursor-pointer
                      ${isOpen
                        ? `bg-gradient-to-br ${faq.bgAccent} ${faq.borderAccent} shadow-xl ${faq.glow}`
                        : 'bg-white/80 border-[#e8dcc8]/70 shadow-md hover:shadow-lg hover:border-[#f47c20]/30 backdrop-blur-md'
                      }`}
                    onClick={() => toggleFAQ(faq.id)}
                  >
                    {/* Question row */}
                    <div className="flex items-center gap-4 px-5 py-4 sm:py-5">
                      {/* Icon badge */}
                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl flex-shrink-0 shadow-md bg-gradient-to-br ${faq.gradient} transition-transform duration-300 group-hover:scale-110`}
                      >
                        {faq.icon}
                      </div>

                      {/* Question text */}
                      <h3 className="flex-1 text-sm sm:text-[0.95rem] font-bold text-[#081847] leading-snug pr-2">
                        {faq.question}
                      </h3>

                      {/* Chevron pill */}
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300
                          ${isOpen
                            ? `bg-gradient-to-br ${faq.gradient} text-white shadow-md rotate-180`
                            : 'bg-[#f1f5f9] text-[#60687a]'
                          }`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Answer panel */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                        >
                          <div className="px-5 pb-5 pt-1 pl-20 sm:pl-[4.5rem]">
                            {/* Thin accent bar */}
                            <div className={`w-10 h-[3px] rounded-full bg-gradient-to-r ${faq.gradient} mb-3 opacity-70`} />
                            <p className="text-[#4a5568] text-xs sm:text-sm leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )
            })}

            {/* Quick trust badges below FAQ */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 pt-4"
            >
              {[
                { icon: '🛡️', text: 'Zero Hidden Fees' },
                { icon: '📞', text: '24×7 Support' },
                { icon: '🌿', text: 'Satvik Meals' },
                { icon: '👴', text: 'Senior Friendly' },
              ].map(b => (
                <div key={b.text} className="flex items-center gap-2 bg-white/90 border border-[#e8dcc8]/80 rounded-full px-4 py-2 shadow-sm">
                  <span className="text-base">{b.icon}</span>
                  <span className="text-xs font-semibold text-[#081847]">{b.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: PLAN MY YATRA Card ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-[0_30px_80px_rgba(8,24,71,0.13)] border border-white/60">

              {/* Card gradient header strip */}
              <div className="relative bg-gradient-to-br from-[#081847] via-[#0d2260] to-[#1a1060] px-7 pt-8 pb-7">
                {/* Header glow blobs */}
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#ffad13]/20 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-[#7c5cfc]/20 blur-3xl pointer-events-none" />

                {/* WhatsApp icon */}
                <div className="relative w-12 h-12 rounded-2xl bg-[#25d366] flex items-center justify-center shadow-xl shadow-green-500/40 mb-5">
                  <svg width="22" height="22" fill="white" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>

                <h3
                  className="relative text-2xl sm:text-3xl font-bold tracking-wide text-white mb-1"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  PLAN MY YATRA
                </h3>
                <p className="relative text-xs sm:text-sm text-blue-200/80 leading-relaxed">
                  Fill below and your personalised message opens directly in WhatsApp — ready to send.
                </p>
              </div>

              {/* White form body */}
              <div className="bg-white/97 px-7 py-7 space-y-4">

                {/* Name */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base">👤</span>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl pl-10 pr-4 py-3.5 text-sm text-[#081847] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#f47c20] focus:ring-2 focus:ring-[#f47c20]/20 transition-all"
                  />
                </div>

                {/* Yatra Package */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base pointer-events-none z-10">🗺️</span>
                  <select
                    value={selectedYatra}
                    onChange={e => setSelectedYatra(e.target.value)}
                    className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl pl-10 pr-9 py-3.5 text-sm text-[#081847] font-semibold focus:outline-none focus:border-[#f47c20] focus:ring-2 focus:ring-[#f47c20]/20 transition-all appearance-none cursor-pointer"
                  >
                    {yatraOptions.map(title => (
                      <option key={title} value={title}>{title}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748b]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* Month + Travellers */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Month */}
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm pointer-events-none">📅</span>
                    <select
                      value={month}
                      onChange={e => setMonth(e.target.value)}
                      className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl pl-9 pr-7 py-3.5 text-xs sm:text-sm text-[#081847] font-medium focus:outline-none focus:border-[#f47c20] focus:ring-2 focus:ring-[#f47c20]/20 transition-all appearance-none cursor-pointer"
                    >
                      {monthsList.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b]">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Travellers */}
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm pointer-events-none">👥</span>
                    <select
                      value={travellers}
                      onChange={e => setTravellers(e.target.value)}
                      className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl pl-9 pr-7 py-3.5 text-xs sm:text-sm text-[#081847] font-medium focus:outline-none focus:border-[#f47c20] focus:ring-2 focus:ring-[#f47c20]/20 transition-all appearance-none cursor-pointer"
                    >
                      {travellerOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b]">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Senior citizens toggle */}
                <label className="flex items-center gap-3 bg-[#fffbeb] border border-[#f47c20]/25 rounded-xl p-3.5 cursor-pointer hover:bg-[#fff7e0] transition-colors select-none">
                  <div
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${hasSeniors ? 'bg-[#f47c20] border-[#f47c20]' : 'border-[#cbd5e1] bg-white'}`}
                    onClick={() => setHasSeniors(p => !p)}
                  >
                    {hasSeniors && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#081847]">
                    👴 Senior citizens in our group
                  </span>
                </label>

                {/* WhatsApp Send Button */}
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  disabled={!name.trim()}
                  className={`group w-full relative overflow-hidden rounded-xl py-4 px-6 font-bold text-sm sm:text-base shadow-lg transition-all duration-300 cursor-pointer
                    ${name.trim()
                      ? 'bg-gradient-to-r from-[#25d366] to-[#128c50] hover:from-[#20ba59] hover:to-[#0e7a44] text-white shadow-green-400/30 hover:shadow-green-400/50 hover:scale-[1.02] active:scale-[0.98]'
                      : 'bg-[#e2e8f0] text-[#94a3b8] cursor-not-allowed'
                    }`}
                >
                  <span className="relative flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    {sent ? '✅ Message Opened!' : 'Send on WhatsApp →'}
                  </span>
                  {/* shimmer sweep */}
                  {name.trim() && (
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none" />
                  )}
                </button>

                {!name.trim() && (
                  <p className="text-center text-[11px] text-[#94a3b8] -mt-1">Enter your name to enable</p>
                )}

                {/* Micro trust line */}
                <div className="flex items-center justify-center gap-4 pt-1">
                  <span className="text-[10px] text-[#94a3b8] flex items-center gap-1">🔒 100% Private</span>
                  <span className="text-[#e2e8f0]">|</span>
                  <span className="text-[10px] text-[#94a3b8] flex items-center gap-1">⚡ Instant Reply</span>
                  <span className="text-[#e2e8f0]">|</span>
                  <span className="text-[10px] text-[#94a3b8] flex items-center gap-1">🕐 10AM–9PM IST</span>
                </div>
              </div>
            </div>

            {/* Call-to-call alternative */}
            <motion.a
              href="tel:+918882027219"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-4 flex items-center justify-center gap-3 bg-white/80 backdrop-blur border border-[#e8dcc8]/80 rounded-2xl px-5 py-3.5 shadow-sm hover:shadow-md hover:border-[#f47c20]/40 transition-all group"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f47c20] to-[#ffad13] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <span className="text-base">📞</span>
              </div>
              <div>
                <div className="text-[11px] text-[#60687a] font-medium">Prefer a call?</div>
                <div className="text-sm font-bold text-[#081847]">+91 88820 27219</div>
              </div>
              <div className="ml-auto text-[#f47c20] text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Call Now <span>→</span>
              </div>
            </motion.a>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
