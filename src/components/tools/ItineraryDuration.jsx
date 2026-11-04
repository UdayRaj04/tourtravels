import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { PREDEFINED_CATEGORIES } from '../../data/trips'
import { Clock, MapPin, Star, Calendar, Users, IndianRupee, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react'

export default function ItineraryDuration({ onBack }) {
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])

  const [selectedDuration, setSelectedDuration] = useState('all')
  const [selectedCircuit, setSelectedCircuit] = useState('all')
  const [selectedBudget, setSelectedBudget] = useState('all')

  const filteredTrips = useMemo(() => {
    return allTrips.filter((trip) => {
      // Duration filter
      if (selectedDuration === '3-5' && (trip.days < 3 || trip.days > 5)) return false
      if (selectedDuration === '6-8' && (trip.days < 6 || trip.days > 8)) return false
      if (selectedDuration === '9-12' && (trip.days < 9 || trip.days > 12)) return false
      if (selectedDuration === '13+' && trip.days < 13) return false

      // Category filter
      if (selectedCircuit !== 'all' && trip.category !== selectedCircuit) return false

      // Budget filter
      if (selectedBudget === 'under25' && trip.cleanPrice > 25000) return false
      if (selectedBudget === '25to40' && (trip.cleanPrice < 25000 || trip.cleanPrice > 40000)) return false
      if (selectedBudget === 'above40' && trip.cleanPrice < 40000) return false

      return true
    })
  }, [allTrips, selectedDuration, selectedCircuit, selectedBudget])

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f3e8ff] border border-purple-200 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Clock className="w-4 h-4 text-purple-600" />
          Vacation Leave & Duration Finder
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Itinerary vs. Duration Finder
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Find which pilgrimage circuit fits your available vacation leave (weekend 3-5 days, standard 6-8 days, or complete 9-12 days).
        </p>
      </div>

      {/* Filter Strip */}
      <div className="bg-white/95 border border-[#e8dcc8] rounded-3xl p-6 mb-8 shadow-xl backdrop-blur-md">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* Duration Selector */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#f47c20]" />
              Available Vacation Days
            </label>
            <select
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              <option value="all">Any Duration ({allTrips.length} Yatras)</option>
              <option value="3-5">3 to 5 Days (Quick Weekend / Short)</option>
              <option value="6-8">6 to 8 Days (Standard 1-Week Circuit)</option>
              <option value="9-12">9 to 12 Days (Grand Pilgrimage)</option>
              <option value="13+">13+ Days (Complete Comprehensive)</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#f47c20]" />
              Yatra Category
            </label>
            <select
              value={selectedCircuit}
              onChange={(e) => setSelectedCircuit(e.target.value)}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              <option value="all">All Categories ({allTrips.length} Packages)</option>
              {PREDEFINED_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Budget Range */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-[#f47c20]" />
              Price Range Per Person
            </label>
            <select
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              <option value="all">All Price Ranges</option>
              <option value="under25">Under ₹25,000</option>
              <option value="25to40">₹25,000 to ₹40,000</option>
              <option value="above40">Above ₹40,000</option>
            </select>
          </div>
        </div>

        {/* Counter & Reset */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#e8dcc8] text-xs">
          <span className="font-medium text-[#60687a]">
            Matching Yatras: <strong className="text-[#081847]">{filteredTrips.length} packages</strong>
          </span>
          {(selectedDuration !== 'all' || selectedCircuit !== 'all' || selectedBudget !== 'all') && (
            <button
              type="button"
              onClick={() => { setSelectedDuration('all'); setSelectedCircuit('all'); setSelectedBudget('all') }}
              className="font-bold text-[#c4522a] hover:underline"
            >
              Reset All Filters
            </button>
          )}
        </div>
      </div>

      {/* Trips Grid */}
      {filteredTrips.length === 0 ? (
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-12 text-center">
          <Clock className="w-12 h-12 text-[#9aa0b0] mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#081847]">No Packages Matching Your Duration</h3>
          <p className="text-xs text-[#60687a] mt-1 max-w-md mx-auto">
            Try adjusting your vacation day filters or contact our itinerary planners to craft a personalized schedule matching your exact leave dates.
          </p>
          <button
            onClick={() => { setSelectedDuration('all'); setSelectedCircuit('all'); setSelectedBudget('all') }}
            className="mt-4 px-5 py-2 rounded-xl bg-[#081847] text-white text-xs font-bold"
          >
            Show All Yatras
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip) => {
            const waUrl = getWhatsAppInquiryUrl(
              trip.title,
              `I am interested in booking *${trip.title}* (${trip.duration}, ${formatINR(trip.cleanPrice)}). Please check seat availability for my leave dates.`
            )

            return (
              <div
                key={trip.id}
                className="bg-white border border-[#e8dcc8] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image banner */}
                  <div className="h-48 w-full overflow-hidden relative bg-slate-100">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#081847]/85 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full">
                      {trip.duration}
                    </div>
                    <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                      {formatINR(trip.cleanPrice)}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#c4522a] bg-[#fff4e5] px-2.5 py-0.5 rounded-full border border-[#f47c20]/20 inline-block mb-2">
                      {trip.category}
                    </span>

                    <h4 className="text-lg font-bold text-[#081847] group-hover:text-[#c4522a] transition-colors mb-2" style={{ fontFamily: 'Cinzel, serif' }}>
                      {trip.title}
                    </h4>

                    <p className="text-xs text-[#60687a] line-clamp-2 mb-4">
                      {trip.subtitle || trip.description}
                    </p>

                    {/* Highlights list */}
                    <div className="space-y-1.5 mb-4">
                      {trip.highlights.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#081847]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Quick Specs */}
                    <div className="pt-3 border-t border-[#e8dcc8]/60 flex items-center justify-between text-xs text-[#60687a]">
                      <span>Effort: <strong className="text-[#081847]">{trip.difficulty}</strong></span>
                      <span>Gateway: <strong className="text-[#081847]">{trip.gatewayCity.split('/')[0]}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Footer CTAs */}
                <div className="p-6 pt-0 flex items-center gap-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Inquire on WhatsApp
                  </a>
                  <a
                    href={trip.detailUrl || `/trips/${trip.slug}`}
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl bg-[#fffbf3] hover:bg-[#fff0db] text-[#081847] font-bold text-xs border border-[#e8dcc8] transition-colors"
                  >
                    Itinerary <ArrowRight className="w-3 h-3 ml-1" />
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
