import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { MapPin, Navigation, Clock, Plane, ShieldAlert, CheckCircle2, ArrowRight, MessageCircle, Mountain } from 'lucide-react'

const startingCities = [
  { value: 'delhi', label: 'Delhi NCR (Karol Bagh)', flight: 'Direct departure hub', rail: 'Direct train / vehicle departure' },
  { value: 'mumbai', label: 'Mumbai', flight: '2.0 - 2.5 hrs flight to Delhi', rail: 'Rajdhani / Express (16-18 hrs)' },
  { value: 'bengaluru', label: 'Bengaluru', flight: '2.5 - 3.0 hrs flight to Delhi', rail: 'Express Train (32-34 hrs)' },
  { value: 'hyderabad', label: 'Hyderabad', flight: '2.0 - 2.5 hrs flight to Delhi', rail: 'Express Train (22-24 hrs)' },
  { value: 'chennai', label: 'Chennai', flight: '2.5 - 3.0 hrs flight to Delhi', rail: 'Express Train (28-30 hrs)' },
  { value: 'kolkata', label: 'Kolkata', flight: '2.0 hrs flight to Delhi / Varanasi', rail: 'Rajdhani / Express (17-19 hrs)' }
]

export default function DistanceRoutePlanner({ onBack }) {
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])
  const [selectedTripSlug, setSelectedTripSlug] = useState(allTrips[0]?.slug || '')
  const [startingCity, setStartingCity] = useState('delhi')

  const currentTrip = useMemo(() => {
    return allTrips.find(t => t.slug === selectedTripSlug) || allTrips[0]
  }, [allTrips, selectedTripSlug])

  const selectedCityObj = useMemo(() => {
    return startingCities.find(c => c.value === startingCity) || startingCities[0]
  }, [startingCity])

  const waUrl = useMemo(() => {
    if (!currentTrip) return ''
    return getWhatsAppInquiryUrl(
      currentTrip.title,
      `I am planning the route for *${currentTrip.title}* starting from *${selectedCityObj.label}*. Total circuit distance is ~${currentTrip.totalKm}. Please share road route schedule & pickup timings.`
    )
  }, [currentTrip, selectedCityObj])

  if (!currentTrip) return null

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fef2f2] border border-rose-200 text-rose-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Navigation className="w-4 h-4 text-rose-600" />
          Pilgrim Route & Gateway Planning Engine
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Distance & Route Planner
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Calculate driving hours, gateway airports, elevation profiles, and transit legs for all {allTrips.length} circuits from major Indian cities.
        </p>
      </div>

      {/* Selectors Bar */}
      <div className="bg-white/95 border border-[#e8dcc8] rounded-3xl p-6 sm:p-8 shadow-xl mb-8 backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide">
              Select Yatra Circuit
            </label>
            <select
              value={selectedTripSlug}
              onChange={(e) => setSelectedTripSlug(e.target.value)}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-3 text-sm font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              {allTrips.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.title} ({t.duration})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide">
              Your Starting City / Origin
            </label>
            <select
              value={startingCity}
              onChange={(e) => setStartingCity(e.target.value)}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-3 text-sm font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              {startingCities.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Top 3 KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-[#60687a] mb-1">
            Gateway Hub & Transit
          </div>
          <div className="text-lg font-bold text-[#081847] mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
            {currentTrip.gatewayCity}
          </div>
          <p className="text-xs text-[#f47c20] font-semibold">
            {selectedCityObj.flight}
          </p>
        </div>

        <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-[#60687a] mb-1">
            Circuit Road Distance
          </div>
          <div className="text-2xl font-bold text-emerald-700 mb-1">
            {currentTrip.totalKm}
          </div>
          <p className="text-xs text-[#60687a]">
            Approx. {currentTrip.drivingTime} road driving time
          </p>
        </div>

        <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-[#60687a] mb-1">
            Physical Route Load
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              currentTrip.difficulty === 'High'
                ? 'bg-rose-100 text-rose-800 border border-rose-300'
                : currentTrip.difficulty === 'Moderate' || currentTrip.difficulty === 'Medium'
                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
            }`}>
              {currentTrip.difficulty} Effort
            </span>
            <span className="text-xs text-[#60687a]">
              Senior: <strong className="text-[#081847]">{currentTrip.seniorScore}</strong>
            </span>
          </div>
          <p className="text-xs text-[#60687a]">
            Recommended buffer days: <strong>{currentTrip.bufferDays} Day{currentTrip.bufferDays > 1 ? 's' : ''}</strong>
          </p>
        </div>
      </div>

      {/* Detailed Two-Column Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Left: Road & Terrain Specs */}
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-[#081847] text-lg pb-3 border-b border-[#e8dcc8]" style={{ fontFamily: 'Cinzel, serif' }}>
            Route & Terrain Specifications
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center py-2 border-b border-[#f3ede2]">
              <span className="text-[#60687a]">Altitude Elevation Range</span>
              <strong className="text-[#081847]">{currentTrip.altitudeMin} to {currentTrip.altitudeMax}</strong>
            </div>

            <div className="flex justify-between items-start py-2 border-b border-[#f3ede2]">
              <span className="text-[#60687a]">Walking / Trek Requirements</span>
              <span className="text-right max-w-xs font-medium text-[#081847]">{currentTrip.walkingLoad}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-[#f3ede2]">
              <span className="text-[#60687a]">Transit Vehicle Deployed</span>
              <strong className="text-[#081847]">AC Tempo Traveller / Push-back Coach</strong>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-[#f3ede2]">
              <span className="text-[#60687a]">Boarding Point in Delhi</span>
              <strong className="text-[#081847]">Karol Bagh Office / Delhi Airport T3</strong>
            </div>

            <div className="flex justify-between items-center py-2">
              <span className="text-[#60687a]">Standard Package Price</span>
              <strong className="text-emerald-700 text-sm font-bold">{formatINR(currentTrip.cleanPrice)} / person</strong>
            </div>
          </div>
        </div>

        {/* Right: Key Highlights & Route Guidance */}
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-[#081847] text-lg pb-3 border-b border-[#e8dcc8]" style={{ fontFamily: 'Cinzel, serif' }}>
            Major Route Highlights & Darshans
          </h3>

          <div className="space-y-2.5">
            {currentTrip.highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-[#081847]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#e8dcc8]">
            <div className="p-3.5 rounded-xl bg-[#fffbf3] border border-[#e8dcc8] text-xs text-[#60687a] leading-relaxed">
              <span className="font-bold text-[#c4522a] block mb-1">Sonia Travels Logistics Note:</span>
              All long driving legs include pre-vetted rest stops with clean washrooms and hygienic satvik vegetarian eateries. Senior travelers receive front seat priority in Tempo Travellers.
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="bg-gradient-to-r from-[#081847] to-[#142866] text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div>
          <h4 className="text-xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>
            Want a tailored departure schedule from {selectedCityObj.label}?
          </h4>
          <p className="text-white/80 text-xs sm:text-sm mt-1">
            Our route planners coordinate connecting flights, airport transfers, and buffer day hotel arrangements.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> Plan Route via WhatsApp
          </a>
          <a
            href={currentTrip.detailUrl || `/trips/${currentTrip.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors"
          >
            View Full Itinerary <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
