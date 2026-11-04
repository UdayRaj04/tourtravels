import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { Cloud, Thermometer, Wind, Eye, AlertTriangle, Shield, Calendar, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react'

const months = [
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' }
]

export default function WeatherSafety({ onBack }) {
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])
  const [selectedTripSlug, setSelectedTripSlug] = useState(allTrips[0]?.slug || '')
  const [selectedMonth, setSelectedMonth] = useState(11) // Default to November

  const currentTrip = useMemo(() => {
    return allTrips.find(t => t.slug === selectedTripSlug) || allTrips[0]
  }, [allTrips, selectedTripSlug])

  const monthlyInfo = currentTrip?.monthlyWeather?.[selectedMonth] || {
    temp: '14°C to 28°C',
    weather: 'Pleasant & Mild',
    comfort: 4,
    crowd: 'High',
    risk: 'Low',
    safety: 'Optimal conditions for yatra travel',
    recommendation: 'Recommended Window',
    clothing: 'Comfortable light woolens / cottons'
  }

  const waUrl = useMemo(() => {
    if (!currentTrip) return ''
    const mName = months.find(m => m.value === selectedMonth)?.label || 'upcoming months'
    return getWhatsAppInquiryUrl(
      currentTrip.title,
      `I am requesting a Weather & Road Advisory for *${currentTrip.title}* during *${mName}*. Please share current road status and mountain advisory.`
    )
  }, [currentTrip, selectedMonth])

  if (!currentTrip) return null

  const getRiskBadge = (risk) => {
    if (risk === 'High') return 'bg-rose-100 text-rose-800 border-rose-300'
    if (risk === 'Medium' || risk === 'Low-Medium') return 'bg-amber-100 text-amber-800 border-amber-300'
    return 'bg-emerald-100 text-emerald-800 border-emerald-300'
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ecfeff] border border-cyan-300 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Shield className="w-4 h-4 text-cyan-600" />
          Pilgrimage Climate, Safety & Road Advisory
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Weather & Safety Advisory
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Real-time seasonal weather, highway conditions, elevation profiles, and safety guidelines across all {allTrips.length} circuits.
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
              Select Travel Month
            </label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-3 text-sm font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              {months.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60687a] mb-1">
            <Thermometer className="w-4 h-4 text-[#f47c20]" /> Temperature
          </div>
          <div className="text-xl font-bold text-[#081847] mt-1">
            {monthlyInfo.temp}
          </div>
          <div className="text-xs text-[#60687a] mt-0.5">{monthlyInfo.weather}</div>
        </div>

        <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60687a] mb-1">
            <Shield className="w-4 h-4 text-emerald-600" /> Travel Safety
          </div>
          <div className="mt-1">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getRiskBadge(monthlyInfo.risk)}`}>
              {monthlyInfo.risk} Risk Profile
            </span>
          </div>
          <div className="text-xs text-[#60687a] mt-1">{monthlyInfo.recommendation}</div>
        </div>

        <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60687a] mb-1">
            <Eye className="w-4 h-4 text-blue-600" /> Pilgrim Rush
          </div>
          <div className="text-xl font-bold text-[#081847] mt-1">
            {monthlyInfo.crowd}
          </div>
          <div className="text-xs text-[#60687a] mt-0.5">Temple darshan queues</div>
        </div>

        <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60687a] mb-1">
            <Wind className="w-4 h-4 text-purple-600" /> Elevation
          </div>
          <div className="text-lg font-bold text-[#081847] mt-1">
            {currentTrip.altitudeMax}
          </div>
          <div className="text-xs text-[#60687a] mt-0.5">Gateway: {currentTrip.gatewayCity.split('/')[0]}</div>
        </div>
      </div>

      {/* Advisory Content Block */}
      <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 sm:p-8 shadow-sm mb-8 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-[#081847] mb-2" style={{ fontFamily: 'Cinzel, serif' }}>
            Seasonal Safety Advisory for {currentTrip.title}
          </h3>
          <div className="p-4 rounded-2xl bg-[#fffbf3] border border-[#e8dcc8] text-xs text-[#081847] leading-relaxed">
            {monthlyInfo.safety}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-[#081847] uppercase tracking-wider">
              Recommended Clothing & Gear:
            </h4>
            <div className="flex items-start gap-2.5 text-[#60687a]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>{monthlyInfo.clothing}</span>
            </div>
            <div className="flex items-start gap-2.5 text-[#60687a]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Carry comfortable, broken-in walking shoes for temple complexes</span>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-[#081847] uppercase tracking-wider">
              Sonia Travels Highway & Transit Protocol:
            </h4>
            <div className="flex items-start gap-2.5 text-[#60687a]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Experienced commercial chauffeurs with hills-certified safety permits</span>
            </div>
            <div className="flex items-start gap-2.5 text-[#60687a]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>24x7 control room real-time weather monitoring & route detour support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="bg-gradient-to-r from-[#081847] to-[#142866] text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div>
          <h4 className="text-xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>
            Need real-time road conditions for {currentTrip.title}?
          </h4>
          <p className="text-white/80 text-xs sm:text-sm mt-1">
            Our Delhi control desk monitors live state police traffic updates and weather forecasts daily.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Weather Desk
          </a>
          <a
            href={currentTrip.detailUrl || `/trips/${currentTrip.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors"
          >
            View Package Itinerary <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
