import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { FileText, CheckCircle2, Circle, AlertTriangle, Download, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react'

export default function DocumentChecklist({ onBack }) {
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])
  const [selectedTripSlug, setSelectedTripSlug] = useState(allTrips[0]?.slug || '')
  const [checkedDocs, setCheckedDocs] = useState({})

  const currentTrip = useMemo(() => {
    return allTrips.find(t => t.slug === selectedTripSlug) || allTrips[0]
  }, [allTrips, selectedTripSlug])

  const docs = currentTrip?.documents || { essential: [], recommended: [] }
  const totalCount = docs.essential.length + docs.recommended.length
  const completedCount = Object.values(checkedDocs).filter(Boolean).length
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const toggleCheck = (id) => {
    setCheckedDocs(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handlePrint = () => {
    window.print()
  }

  const waUrl = useMemo(() => {
    if (!currentTrip) return ''
    return getWhatsAppInquiryUrl(
      currentTrip.title,
      `I am preparing documents for *${currentTrip.title}*. Please guide me on required permits and biometric registration.`
    )
  }, [currentTrip])

  if (!currentTrip) return null

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff7ed] border border-[#f47c20]/30 text-[#c4522a] text-xs font-bold uppercase tracking-wider mb-3">
          <FileText className="w-4 h-4 text-[#f47c20]" />
          Mandatory Yatra Documentation & ID Guide
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Document Checklist Generator
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Specific identity proofs, medical certificates, and yatra passes required for all {allTrips.length} circuits. Check off items as you gather them.
        </p>
      </div>

      {/* Select Trip Bar */}
      <div className="bg-white/95 border border-[#e8dcc8] rounded-3xl p-6 mb-8 shadow-xl backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7">
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide">
              Select Pilgrimage Circuit
            </label>
            <select
              value={selectedTripSlug}
              onChange={(e) => {
                setSelectedTripSlug(e.target.value)
                setCheckedDocs({})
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

          <div className="md:col-span-5 flex flex-col justify-center">
            <div className="flex items-center justify-between text-xs font-bold text-[#081847] mb-1.5">
              <span>Readiness Progress:</span>
              <span className={progressPercent === 100 ? 'text-emerald-700' : 'text-[#f47c20]'}>
                {completedCount} of {totalCount} Completed ({progressPercent}%)
              </span>
            </div>
            <div className="w-full bg-[#f3ede2] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#f47c20] to-emerald-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Trip Information Alert */}
      {currentTrip.circuitType === 'nepal' && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 mb-8 flex items-start gap-4">
          <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-rose-900 leading-relaxed">
            <strong className="block text-sm font-bold text-rose-800 mb-1">Important International Border Notice (Nepal):</strong>
            Indian Nationals traveling to Nepal by air or road <strong>must carry an Original Indian Passport OR Original Voter ID card</strong>.
            Aadhaar card is <strong>NOT</strong> accepted as an international travel document for Nepal border immigration.
          </div>
        </div>
      )}

      {currentTrip.circuitType === 'himalayan' && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8 flex items-start gap-4">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed">
            <strong className="block text-sm font-bold text-amber-800 mb-1">Uttarakhand Tourism Biometric e-Pass & Senior Health Notice:</strong>
            Uttarakhand state mandates biometric registration for Kedarnath, Badrinath, Gangotri & Yamunotri.
            Senior pilgrims aged 60+ must carry a signed doctor fitness certificate approving travel above 10,000 feet. Sonia Travels assists all registered passengers with biometric passes.
          </div>
        </div>
      )}

      {/* Checklists */}
      <div className="space-y-6 mb-8">
        {/* Essential Documents */}
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 sm:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-[#081847] mb-2 flex items-center gap-2" style={{ fontFamily: 'Cinzel, serif' }}>
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
            Mandatory & Essential Documents
          </h3>
          <p className="text-xs text-[#60687a] mb-5">
            You cannot board or check into hotels without these original proofs.
          </p>

          <div className="space-y-3">
            {docs.essential.map((item) => {
              const isChecked = !!checkedDocs[item.id]
              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                    isChecked
                      ? 'bg-emerald-50/60 border-emerald-300 ring-1 ring-emerald-300'
                      : 'bg-[#fffbf3] border-[#e8dcc8] hover:border-[#f47c20]/60'
                  }`}
                >
                  <div className="mt-0.5 text-emerald-600">
                    {isChecked ? (
                      <CheckCircle2 className="w-5 h-5 fill-emerald-600 text-white" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#9aa0b0]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-bold ${isChecked ? 'text-emerald-950 line-through opacity-80' : 'text-[#081847]'}`}>
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#60687a] mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recommended Documents */}
        <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 sm:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-[#081847] mb-2 flex items-center gap-2" style={{ fontFamily: 'Cinzel, serif' }}>
            <span className="w-2.5 h-2.5 rounded-full bg-[#f47c20] inline-block" />
            Recommended Safety & Health Records
          </h3>
          <p className="text-xs text-[#60687a] mb-5">
            Highly suggested for seamless travel comfort and emergencies.
          </p>

          <div className="space-y-3">
            {docs.recommended.map((item) => {
              const isChecked = !!checkedDocs[item.id]
              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                    isChecked
                      ? 'bg-emerald-50/60 border-emerald-300 ring-1 ring-emerald-300'
                      : 'bg-[#fffbf3] border-[#e8dcc8] hover:border-[#f47c20]/60'
                  }`}
                >
                  <div className="mt-0.5 text-emerald-600">
                    {isChecked ? (
                      <CheckCircle2 className="w-5 h-5 fill-emerald-600 text-white" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#9aa0b0]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-bold ${isChecked ? 'text-emerald-950 line-through opacity-80' : 'text-[#081847]'}`}>
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#60687a] mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-white border border-[#e8dcc8] rounded-3xl shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#081847] hover:bg-[#c4522a] text-white text-xs font-bold transition-colors"
          >
            <Download className="w-4 h-4" /> Print / Save Checklist
          </button>
          <button
            type="button"
            onClick={() => setCheckedDocs({})}
            className="px-4 py-2.5 rounded-xl border border-[#e8dcc8] text-xs font-bold text-[#60687a] hover:text-[#081847] transition-colors"
          >
            Reset Checks
          </button>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
        >
          <MessageCircle className="w-4 h-4" /> Ask Documentation Specialist
        </a>
      </div>
    </div>
  )
}
