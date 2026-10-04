import { Link } from 'react-router-dom'
import { upcomingDepartures } from '../../data/departures'

/**
 * Scrolling marquee of upcoming departure dates.
 * Duplicates the list to create a seamless loop.
 */
export default function DepartureScroll() {
  const items = [...upcomingDepartures, ...upcomingDepartures] // duplicate for seamless loop

  return (
    <div className="overflow-hidden bg-[#081847]/80 backdrop-blur-sm border-t border-white/10 py-2.5">
      <div className="marquee-track">
        {items.map((dep, idx) => (
          <Link
            key={idx}
            to={dep.url}
            className="flex items-center gap-3 px-6 whitespace-nowrap group"
          >
            {/* Dot indicator */}
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                dep.active ? 'bg-[#ffad13] animate-pulse' : 'bg-white/30'
              }`}
            />
            {/* Date */}
            <span
              className={`text-xs font-semibold ${
                dep.active ? 'text-[#ffad13]' : 'text-white/40'
              }`}
            >
              {dep.date}
            </span>
            {/* Separator */}
            <span className="text-white/30 text-xs">·</span>
            {/* Tour name */}
            <span
              className={`text-xs group-hover:text-[#ffad13] transition-colors ${
                dep.active ? 'text-white/80' : 'text-white/40'
              }`}
            >
              {dep.tour}
            </span>
            {/* Spacer */}
            <span className="ml-4 text-white/20 text-sm">|</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
