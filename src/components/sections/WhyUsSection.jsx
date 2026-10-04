const features = [
  {
    icon: '📅',
    title: 'Fixed Departures',
    desc: 'No waiting for a minimum group size. Our dates are fixed — plan your journey with confidence.',
  },
  {
    icon: '🧓',
    title: 'Senior-Friendly',
    desc: 'Comfortable pace, ground-floor rooms when available, and support staff attentive to elders.',
  },
  {
    icon: '✅',
    title: 'All-Inclusive',
    desc: 'Accommodation, meals, transport, temple visits and guiding — all bundled. No surprises.',
  },
  {
    icon: '🙏',
    title: 'Pilgrimage Experts',
    desc: 'Over 19 years of experience planning sacred circuits across India and Nepal.',
  },
  {
    icon: '📞',
    title: 'Full-Journey Support',
    desc: 'A dedicated contact reachable throughout your trip — not just before departure.',
  },
  {
    icon: '🏡',
    title: 'Bengaluru-Based',
    desc: 'We depart from Bengaluru. No extra travel to reach a different city for your tour start.',
  },
]

export default function WhyUsSection() {
  return (
    <section style={{ background: '#fffbf3' }} className="py-16 lg:py-24 border-t border-[#e8dcc8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#f47c20] text-xs font-semibold uppercase tracking-widest mb-2">
            Why Families Choose Us
          </p>
          <h2
            className="text-[#081847] text-3xl lg:text-4xl font-bold leading-tight"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            What makes Shubhayatra different
          </h2>
          <div className="w-14 h-0.5 mx-auto mt-4" style={{ background: 'linear-gradient(90deg, #ffad13, #f47c20)' }} />
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="group bg-white rounded-2xl p-6 border border-[#e8dcc8] hover:border-[#f47c20]/40 hover:shadow-lg transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ background: 'linear-gradient(135deg, #fff3e0, #ffe0b2)' }}
              >
                {icon}
              </div>
              <h3
                className="text-[#081847] font-bold text-lg mb-2"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {title}
              </h3>
              <p className="text-[#60687a] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
