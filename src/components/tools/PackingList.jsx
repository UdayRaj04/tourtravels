import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, getTailoredPackingList, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { Luggage, CheckCircle2, Circle, Download, Sun, Snowflake, CloudRain, RotateCcw, MessageCircle, ArrowRight } from 'lucide-react'

export default function PackingList({ onBack }) {
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])
  const [selectedTripSlug, setSelectedTripSlug] = useState(allTrips[0]?.slug || '')
  const [selectedSeason, setSelectedSeason] = useState('winter')
  const [checkedItems, setCheckedItems] = useState({})

  const currentTrip = useMemo(() => {
    return allTrips.find(t => t.slug === selectedTripSlug) || allTrips[0]
  }, [allTrips, selectedTripSlug])

  const packingData = useMemo(() => {
    return getTailoredPackingList(currentTrip, selectedSeason)
  }, [currentTrip, selectedSeason])

  const allItems = useMemo(() => {
    return [
      ...packingData.clothing,
      ...packingData.footwear,
      ...packingData.healthMedical,
      ...packingData.spiritual,
      ...packingData.gear
    ]
  }, [packingData])

  const totalCount = allItems.length
  const completedCount = Object.values(checkedItems).filter(Boolean).length
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const toggleItem = (id) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handlePrint = () => {
    window.print()
  }

  const resetList = () => {
    setCheckedItems({})
  }

  const waUrl = useMemo(() => {
    if (!currentTrip) return ''
    return getWhatsAppInquiryUrl(
      currentTrip.title,
      `I am preparing luggage for *${currentTrip.title}* during the *${selectedSeason}* season. Please advise on luggage weight limit and bag drop policies.`
    )
  }, [currentTrip, selectedSeason])

  if (!currentTrip) return null

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fef3c7] border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Luggage className="w-4 h-4 text-amber-600" />
          Interactive Circuit Packing Assistant
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Yatra Packing Checklist
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Customized packing essentials tailored to altitude, climate, and temple dress codes across all {allTrips.length} circuits.
        </p>
      </div>

      {/* Selector & Controls */}
      <div className="bg-white/95 border border-[#e8dcc8] rounded-3xl p-6 sm:p-8 shadow-xl mb-8 backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Trip Selector */}
          <div className="md:col-span-6">
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide">
              Select Yatra Circuit
            </label>
            <select
              value={selectedTripSlug}
              onChange={(e) => {
                setSelectedTripSlug(e.target.value)
                setCheckedItems({})
              }}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-3 text-sm font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20]"
            >
              {allTrips.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.title} ({t.duration})
                </option>
              ))}
            </select>
          </div>

          {/* Season Selector */}
          <div className="md:col-span-6">
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide">
              Travel Season
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedSeason('winter')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  selectedSeason === 'winter'
                    ? 'bg-[#081847] text-white shadow-md'
                    : 'bg-[#fffbf3] border border-[#e8dcc8] text-[#60687a] hover:text-[#081847]'
                }`}
              >
                <Snowflake className="w-3.5 h-3.5" /> Winter (Oct-Feb)
              </button>
              <button
                type="button"
                onClick={() => setSelectedSeason('summer')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  selectedSeason === 'summer'
                    ? 'bg-[#f47c20] text-white shadow-md'
                    : 'bg-[#fffbf3] border border-[#e8dcc8] text-[#60687a] hover:text-[#081847]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" /> Summer (Mar-Jun)
              </button>
              <button
                type="button"
                onClick={() => setSelectedSeason('monsoon')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  selectedSeason === 'monsoon'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-[#fffbf3] border border-[#e8dcc8] text-[#60687a] hover:text-[#081847]'
                }`}
              >
                <CloudRain className="w-3.5 h-3.5" /> Monsoon (Jul-Sep)
              </button>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="pt-6 mt-6 border-t border-[#e8dcc8]">
          <div className="flex items-center justify-between text-xs font-bold text-[#081847] mb-2">
            <span>Packing Progress:</span>
            <span className={percent === 100 ? 'text-emerald-700' : 'text-[#f47c20]'}>
              {completedCount} of {totalCount} Items Packed ({percent}%)
            </span>
          </div>
          <div className="w-full bg-[#f3ede2] h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#f47c20] to-emerald-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2-Column Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Clothing & Attire */}
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-[#081847] text-base mb-4 flex items-center justify-between pb-3 border-b border-[#e8dcc8]" style={{ fontFamily: 'Cinzel, serif' }}>
            <span>Clothing & Sacred Temple Attire</span>
            <span className="text-xs text-[#c4522a] font-normal">{packingData.clothing.length} Items</span>
          </h3>
          <div className="space-y-2.5">
            {packingData.clothing.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                  checkedItems[item.id]
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 line-through opacity-70'
                    : 'bg-[#fffbf3] border-[#e8dcc8] hover:border-[#f47c20]/60 text-[#081847]'
                }`}
              >
                {checkedItems[item.id] ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#9aa0b0] flex-shrink-0" />
                )}
                <span className="text-xs font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footwear & Gear */}
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-[#081847] text-base mb-4 flex items-center justify-between pb-3 border-b border-[#e8dcc8]" style={{ fontFamily: 'Cinzel, serif' }}>
            <span>Footwear & Daily Travel Gear</span>
            <span className="text-xs text-[#c4522a] font-normal">{(packingData.footwear.length + packingData.gear.length)} Items</span>
          </h3>
          <div className="space-y-2.5">
            {[...packingData.footwear, ...packingData.gear].map((item) => (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                  checkedItems[item.id]
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 line-through opacity-70'
                    : 'bg-[#fffbf3] border-[#e8dcc8] hover:border-[#f47c20]/60 text-[#081847]'
                }`}
              >
                {checkedItems[item.id] ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#9aa0b0] flex-shrink-0" />
                )}
                <span className="text-xs font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Health & Medical */}
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-[#081847] text-base mb-4 flex items-center justify-between pb-3 border-b border-[#e8dcc8]" style={{ fontFamily: 'Cinzel, serif' }}>
            <span>Health, Medical & High Altitude Care</span>
            <span className="text-xs text-[#c4522a] font-normal">{packingData.healthMedical.length} Items</span>
          </h3>
          <div className="space-y-2.5">
            {packingData.healthMedical.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                  checkedItems[item.id]
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 line-through opacity-70'
                    : 'bg-[#fffbf3] border-[#e8dcc8] hover:border-[#f47c20]/60 text-[#081847]'
                }`}
              >
                {checkedItems[item.id] ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#9aa0b0] flex-shrink-0" />
                )}
                <span className="text-xs font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Spiritual & Puja Offerings */}
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-[#081847] text-base mb-4 flex items-center justify-between pb-3 border-b border-[#e8dcc8]" style={{ fontFamily: 'Cinzel, serif' }}>
            <span>Spiritual Offerings & Puja Accessories</span>
            <span className="text-xs text-[#c4522a] font-normal">{packingData.spiritual.length} Items</span>
          </h3>
          <div className="space-y-2.5">
            {packingData.spiritual.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                  checkedItems[item.id]
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 line-through opacity-70'
                    : 'bg-[#fffbf3] border-[#e8dcc8] hover:border-[#f47c20]/60 text-[#081847]'
                }`}
              >
                {checkedItems[item.id] ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-[#9aa0b0] flex-shrink-0" />
                )}
                <span className="text-xs font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-white border border-[#e8dcc8] rounded-3xl shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#081847] hover:bg-[#c4522a] text-white text-xs font-bold transition-colors"
          >
            <Download className="w-4 h-4" /> Print Checklist
          </button>
          <button
            type="button"
            onClick={resetList}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#e8dcc8] text-xs font-bold text-[#60687a] hover:text-[#081847] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
        >
          <MessageCircle className="w-4 h-4" /> Luggage Guidance on WhatsApp
        </a>
      </div>
    </div>
  )
}
