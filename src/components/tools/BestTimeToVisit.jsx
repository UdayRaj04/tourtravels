import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { Sun, Cloud, Snowflake, AlertCircle, CheckCircle2, Star, Calendar, ArrowRight, MessageCircle } from 'lucide-react'

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export default function BestTimeToVisit({ onBack }) {
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])
  const [selectedTripSlug, setSelectedTripSlug] = useState(allTrips[0]?.slug || '')
  const [activeMonth, setActiveMonth] = useState(null)

  const currentTrip = useMemo(() => {
    return allTrips.find(t => t.slug === selectedTripSlug) || allTrips[0]
  }, [allTrips, selectedTripSlug])

  const monthlyData = currentTrip?.monthlyWeather || {}

  // Identify peak / best recommended months (comfort >= 4 and not Closed)
  const bestMonths = useMemo(() => {
    const list = []
    monthNames.forEach((name, idx) => {
      const monthNum = idx + 1
      const data = monthlyData[monthNum]
      if (data && data.comfort >= 4 && data.crowd !== 'Closed') {
        list.push(name)
      }
    })
    return list
  }, [monthlyData])

  const getComfortBadge = (comfort, crowd) => {
    if (crowd === 'Closed') {
      return { bg: 'bg-slate-100 text-slate-600 border-slate-300', text: 'Temples Closed' }
    }
    if (comfort === 5) {
      return { bg: 'bg-emerald-100 text-emerald-800 border-emerald-300', text: '⭐ Outstanding' }
    }
    if (comfort === 4) {
      return { bg: 'bg-teal-100 text-teal-800 border-teal-300', text: 'Good Weather' }
    }
    if (comfort === 3) {
      return { bg: 'bg-amber-100 text-amber-800 border-amber-300', text: 'Moderate' }
    }
    return { bg: 'bg-rose-100 text-rose-800 border-rose-300', text: 'Advisory Alert' }
  }

  const waUrl = useMemo(() => {
    if (!currentTrip) return ''
    return getWhatsAppInquiryUrl(
      currentTrip.title,
      `I am checking best departure dates for ${currentTrip.title}. Recommended months are ${bestMonths.slice(0, 3).join(', ')}. Please share current slot availability.`
    )
  }, [currentTrip, bestMonths])

  if (!currentTrip) return null

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fef3c7] border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Sun className="w-4 h-4 text-amber-600" />
          Pilgrimage Seasonal Weather & Crowd Guide
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Best Time To Visit
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Compare month-by-month temperature, pilgrim crowd levels, portal openings, and comfort ratings for all {allTrips.length} circuits.
        </p>
      </div>

      {/* Select Trip & Overview */}
      <div className="bg-white/95 border border-[#e8dcc8] rounded-3xl p-6 sm:p-8 shadow-xl mb-8 backdrop-blur-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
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

          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="text-xs font-bold uppercase tracking-wider text-[#60687a] mb-2">
              Optimal Recommended Travel Window:
            </div>
            <div className="flex flex-wrap gap-2">
              {bestMonths.map((m) => (
                <span
                  key={m}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[#f47c20] to-[#c4522a] text-white shadow-sm"
                >
                  ✓ {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 12-Month Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {monthNames.map((monthName, idx) => {
          const monthNum = idx + 1
          const data = monthlyData[monthNum] || {
            temp: '15°C to 28°C',
            weather: 'Pleasant',
            comfort: 4,
            crowd: 'Medium',
            safety: 'Standard yatra conditions',
            recommendation: 'Good Window',
            clothing: 'Comfortable cottons or light woolens'
          }
          const badge = getComfortBadge(data.comfort, data.crowd)

          return (
            <div
              key={monthName}
              className={`bg-white border rounded-2xl p-5 shadow-sm transition-all duration-200 hover:shadow-md ${
                data.comfort >= 5 && data.crowd !== 'Closed'
                  ? 'border-emerald-200 bg-gradient-to-b from-white to-emerald-50/20 ring-1 ring-emerald-200/50'
                  : 'border-[#e8dcc8]'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-[#081847] text-base" style={{ fontFamily: 'Cinzel, serif' }}>
                    {monthName}
                  </h4>
                  <span className="text-xs text-[#60687a]">{data.temp}</span>
                </div>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badge.bg}`}>
                  {badge.text}
                </span>
              </div>

              <div className="space-y-2 text-xs text-[#60687a] mb-3">
                <div className="flex items-center justify-between">
                  <span>Conditions:</span>
                  <strong className="text-[#081847]">{data.weather}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Pilgrim Rush:</span>
                  <strong className="text-[#081847]">{data.crowd}</strong>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#fffbf3] border border-[#e8dcc8] text-xs text-[#081847] mb-2 leading-relaxed">
                <span className="font-bold text-[#c4522a] block mb-0.5">Advisory:</span>
                {data.safety}
              </div>

              <div className="text-[11px] text-[#60687a]">
                <strong>Attire:</strong> {data.clothing}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer Banner */}
      <div className="bg-gradient-to-r from-[#081847] to-[#142866] text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div>
          <h4 className="text-xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>
            Ready to plan your yatra during peak season?
          </h4>
          <p className="text-white/80 text-xs sm:text-sm mt-1 max-w-xl">
            Book well in advance for peak months like May-June and Oct-Nov to guarantee verified 3-star hotel rooms and smooth darshan passes.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> Check Available Dates
          </a>
          <a
            href={currentTrip.detailUrl || `/trips/${currentTrip.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors"
          >
            View Package Details <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
