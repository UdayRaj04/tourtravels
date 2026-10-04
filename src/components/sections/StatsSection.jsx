import StatCounter from '../ui/StatCounter'

const stats = [
  { value: '500+',  label: 'Families Served'     },
  { value: '19+',   label: 'Years of Experience'  },
  { value: '10+',   label: 'Sacred Circuits'      },
  { value: '4.9★',  label: 'Google Rating'        },
]

export default function StatsSection() {
  return (
    <section style={{ background: '#060f2a' }} className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tagline */}
        <div className="text-center mb-12">
          <p className="text-[#ffad13] text-xs font-semibold uppercase tracking-widest mb-3">
            Trusted since 2012
          </p>
          <h2
            className="text-white text-3xl lg:text-4xl font-bold"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Numbers that speak for themselves
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map(({ value, label }) => (
            <StatCounter key={label} value={value} label={label} />
          ))}
        </div>
      </div>
    </section>
  )
}
