import { Link } from 'react-router-dom'
import { trips } from '../../data/trips'

export default function AllYatraPackagesSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#fffbf3]/85 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* ── Section Header matching uploaded design ── */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.45em] text-[#c4522a] mb-2">
              All Yatra Packages
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-normal uppercase text-[#081847]"
              style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.02em' }}
            >
              Every Sacred Circuit We Offer.
            </h2>
          </div>
          <Link
            to="/trips"
            className="text-sm font-bold text-[#c4522a] hover:text-[#f47c20] transition-colors flex items-center gap-1 shrink-0"
          >
            View all →
          </Link>
        </div>

        {/* ── Main List Container matching uploaded screenshot ── */}
        <div className="bg-white rounded-3xl border border-[#e8dcc8] shadow-[0_16px_60px_rgba(196,82,42,0.08)] overflow-hidden">
          {trips.map((trip) => {
            const isOpen = trip.status === 'open'
            const detailPath = trip.detailUrl || `/trips/${trip.slug}`

            return (
              <Link
                key={trip.id}
                to={detailPath}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-[#e8dcc8]/60 last:border-b-0 hover:bg-[#fffbf3] transition-colors duration-200"
              >
                {/* Left: Thumbnail & Details */}
                <div className="flex items-center gap-4 sm:gap-6 min-w-0 flex-1">
                  <div className="w-24 sm:w-32 h-18 sm:h-22 rounded-2xl overflow-hidden shrink-0 shadow-sm relative">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-[0.58rem] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#c4522a]">
                      {trip.category}
                    </p>
                    <h3
                      className="text-base sm:text-xl font-medium uppercase text-[#081847] group-hover:text-[#c4522a] transition-colors truncate"
                      style={{ fontFamily: 'Cinzel, serif' }}
                    >
                      {trip.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#60687a] truncate">
                      {trip.subtitle} · {trip.duration}
                    </p>
                  </div>
                </div>

                {/* Right: Price & Status Badge */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="text-right">
                    <span className="text-lg sm:text-2xl font-bold text-[#081847]">
                      {trip.price}
                    </span>
                    <span className="text-xs text-[#60687a] font-medium ml-1">/pp</span>
                  </div>

                  <div>
                    {isOpen ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase bg-[#ffad13] text-[#081847] shadow-sm">
                        Open
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-slate-200 text-slate-600">
                        Past Dates
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

      </div>
    </section>
  )
}
