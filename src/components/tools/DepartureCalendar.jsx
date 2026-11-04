import React, { useState, useMemo } from 'react'
import { getAllDepartures, getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { Calendar as CalendarIcon, Clock, Users, MapPin, Star, Filter, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react'

export default function DepartureCalendar({ onBack }) {
  const departures = useMemo(() => getAllDepartures(), [])
  const enrichedTrips = useMemo(() => getAllEnrichedTrips(), [])

  const [selectedMonth, setSelectedMonth] = useState('all')
  const [selectedTripSlug, setSelectedTripSlug] = useState('all')

  // Extract unique month strings present in departures
  const monthOptions = useMemo(() => {
    const set = new Set()
    departures.forEach(d => {
      // e.g. "24 Dec 2026" -> "Dec 2026"
      const parts = d.dateString.split(' ')
      if (parts.length >= 3) {
        set.add(`${parts[1]} ${parts[2]}`)
      }
    })
    return ['all', ...Array.from(set)]
  }, [departures])

  const filteredDepartures = useMemo(() => {
    return departures.filter(dep => {
      const matchesMonth = selectedMonth === 'all' || dep.dateString.includes(selectedMonth)
      const matchesTrip = selectedTripSlug === 'all' || dep.tripSlug === selectedTripSlug
      return matchesMonth && matchesTrip
    })
  }, [departures, selectedMonth, selectedTripSlug])

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eff6ff] border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
          <CalendarIcon className="w-4 h-4 text-blue-600" />
          Live Guaranteed Fixed Departures
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Yatra Departure Calendar
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Browse upcoming guaranteed departures from Delhi Karol Bagh. All {enrichedTrips.length} circuits feature regular group batches with verified hotels and dedicated coordinators.
        </p>
      </div>

      {/* Filter Strip */}
      <div className="bg-white/95 border border-[#e8dcc8] rounded-2xl p-4 sm:p-6 mb-8 shadow-sm backdrop-blur-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Month Filter */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-[#f47c20]" />
              Filter by Month
            </label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              <option value="all">All Available Months</option>
              {monthOptions.filter(m => m !== 'all').map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Trip Selector Filter */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#f47c20]" />
              Filter by Yatra Circuit
            </label>
            <select
              value={selectedTripSlug}
              onChange={(e) => setSelectedTripSlug(e.target.value)}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              <option value="all">All Circuits ({enrichedTrips.length} Packages)</option>
              {enrichedTrips.map(t => (
                <option key={t.slug} value={t.slug}>{t.title}</option>
              ))}
            </select>
          </div>

          {/* Result summary indicator */}
          <div className="flex items-end justify-between sm:col-span-2 lg:col-span-1 pb-1">
            <span className="text-xs font-medium text-[#60687a]">
              Showing <strong className="text-[#081847]">{filteredDepartures.length}</strong> upcoming departures
            </span>
            {(selectedMonth !== 'all' || selectedTripSlug !== 'all') && (
              <button
                type="button"
                onClick={() => { setSelectedMonth('all'); setSelectedTripSlug('all') }}
                className="text-xs font-bold text-[#c4522a] hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Departures Grid */}
      {filteredDepartures.length === 0 ? (
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-12 text-center">
          <CalendarIcon className="w-12 h-12 text-[#9aa0b0] mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#081847]">No Departures Matching Filter</h3>
          <p className="text-xs text-[#60687a] mt-1 max-w-md mx-auto">
            We operate custom private departures every week. Contact our team to book a customized date for your family.
          </p>
          <button
            onClick={() => { setSelectedMonth('all'); setSelectedTripSlug('all') }}
            className="mt-4 px-5 py-2 rounded-xl bg-[#081847] text-white text-xs font-bold"
          >
            Show All Departures
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepartures.map((dep) => {
            const waUrl = getWhatsAppInquiryUrl(
              dep.tripTitle,
              `I would like to reserve seats on the *${dep.tripTitle}* departing on *${dep.dateString}* from Delhi.`
            )

            const fillPercent = Math.round(((dep.seatsTotal - dep.seatsAvailable) / dep.seatsTotal) * 100)

            return (
              <div
                key={dep.id}
                className="bg-white border border-[#e8dcc8] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Header Banner */}
                  <div className="bg-gradient-to-r from-[#081847] to-[#142866] text-white p-5 flex items-center justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-[#ffad13] font-bold">Departure Date</div>
                      <div className="text-xl font-bold mt-0.5" style={{ fontFamily: 'Cinzel, serif' }}>
                        {dep.dateString}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-white border border-white/15">
                        Fixed Batch
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-bold text-[#081847] text-base group-hover:text-[#c4522a] transition-colors" style={{ fontFamily: 'Cinzel, serif' }}>
                        {dep.tripTitle}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-[#60687a] mb-4">
                      <span className="flex items-center gap-1 font-semibold text-[#081847]">
                        <Clock className="w-3.5 h-3.5 text-[#f47c20]" /> {dep.duration}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-emerald-700 font-bold">
                        {formatINR(dep.price)} / seat
                      </span>
                    </div>

                    {/* Seats Availability Bar */}
                    <div className="bg-[#fffbf3] border border-[#e8dcc8] rounded-xl p-3 mb-4">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-semibold text-[#081847] flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#c4522a]" /> Available Seats
                        </span>
                        <span className={`font-bold ${dep.seatsAvailable <= 5 ? 'text-amber-600' : 'text-emerald-700'}`}>
                          {dep.seatsAvailable} of {dep.seatsTotal} Left
                        </span>
                      </div>
                      <div className="w-full bg-[#e8dcc8]/60 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            dep.seatsAvailable <= 4 ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${fillPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Pickup Point */}
                    <div className="flex items-start gap-2 text-xs text-[#60687a] mb-4">
                      <MapPin className="w-3.5 h-3.5 text-[#f47c20] flex-shrink-0 mt-0.5" />
                      <span>Pickup: <strong className="text-[#081847]">Karol Bagh (New Delhi) / Airport T3</strong></span>
                    </div>

                    {/* Features Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {dep.features.slice(0, 3).map((feat, idx) => (
                        <span key={idx} className="text-[10px] font-semibold bg-[#fff8ef] text-[#c4522a] px-2 py-0.5 rounded border border-[#e8dcc8]">
                          ✓ {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer CTAs */}
                <div className="p-5 pt-3 border-t border-[#e8dcc8]/60 flex items-center gap-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Book Seat
                  </a>
                  <a
                    href={dep.detailUrl}
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-[#fffbf3] hover:bg-[#fff0db] text-[#081847] font-bold text-xs border border-[#e8dcc8] transition-colors"
                  >
                    Details <ArrowRight className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
