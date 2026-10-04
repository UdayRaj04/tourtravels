import { Link } from 'react-router-dom'
import TripCard from '../ui/TripCard'
import { featuredTrips } from '../../data/trips'

export default function TripsSection() {
  return (
    <section style={{ background: '#fffbf3' }} className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[#f47c20] text-xs font-semibold uppercase tracking-widest mb-2">
              Upcoming Yatras
            </p>
            <h2
              className="text-[#081847] text-3xl lg:text-4xl font-bold leading-tight gold-underline"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Yatras planned
              <br className="hidden sm:block" /> for every family.
            </h2>
          </div>
          <Link
            to="/trips"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#e8dcc8] text-[#081847] text-sm font-semibold hover:border-[#f47c20] hover:text-[#f47c20] transition-colors"
          >
            View all 21 tours
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTrips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </div>
    </section>
  )
}
