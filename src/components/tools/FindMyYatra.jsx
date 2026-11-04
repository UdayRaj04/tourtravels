import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { Target, ArrowRight, RotateCcw, CheckCircle2, Calendar, IndianRupee, Sparkles, MessageCircle } from 'lucide-react'

const questions = [
  {
    id: 'duration',
    title: 'How many days do you have available for your yatra?',
    subtitle: 'Choose your preferred vacation window from Delhi',
    options: [
      { value: 'short', label: '3 to 5 Days', desc: 'Weekend or quick darshan circuit' },
      { value: 'medium', label: '6 to 8 Days', desc: 'Balanced 1-week family pilgrimage' },
      { value: 'long', label: '9 to 12 Days', desc: 'Complete pilgrimage & scenic circuit' },
      { value: 'extended', label: '13+ Days', desc: 'Extended Himalayan or multi-state yatra' }
    ]
  },
  {
    id: 'budget',
    title: 'What is your approximate budget per person?',
    subtitle: 'Includes 3-star hotels, transport & meals',
    options: [
      { value: 'economy', label: 'Under ₹20,000', desc: 'Best value spiritual yatras' },
      { value: 'mid', label: '₹20,000 - ₹35,000', desc: 'Most popular standard family packages' },
      { value: 'premium', label: '₹35,000 - ₹55,000', desc: 'Comprehensive circuits & hill retreats' },
      { value: 'luxury', label: 'Above ₹55,000', desc: 'VIP darshan, private vehicles & extended tours' }
    ]
  },
  {
    id: 'circuit',
    title: 'Which yatra category or experience calls to you most?',
    subtitle: 'Filter by our 5 signature pilgrimage circuits',
    options: [
      { value: 'Himalayan Yatra', label: 'Himalayan Yatra', desc: 'Kedarnath, Badrinath, Amarnath, Yamunotri' },
      { value: 'Temple Circuit', label: 'Temple Circuit', desc: 'Ayodhya, Kashi, Prayagraj, Mathura, Gaya, Puri' },
      { value: 'Heritage Tour', label: 'Heritage Tour', desc: 'Somnath, Dwarka, Statue of Unity, Rajasthan' },
      { value: 'International Yatra', label: 'International Yatra', desc: 'Pashupatinath, Pokhara, Phewa Lake, Muktinath' },
      { value: 'Scenic Holiday', label: 'Scenic Holiday', desc: 'Kashmir Valley, Gulmarg, Pahalgam, Meghalaya' }
    ]
  },
  {
    id: 'mobility',
    title: 'How would you describe your group\'s walking ability?',
    subtitle: 'Helps us recommend senior-friendly or active routes',
    options: [
      { value: 'easy', label: 'Senior Friendly & Minimal Walking', desc: 'Vehicle accessible, flat grounds, e-rickshaw support' },
      { value: 'moderate', label: 'Moderate Walking & Temple Stairs', desc: 'Can handle stairs and temple courtyards easily' },
      { value: 'active', label: 'Comfortable with Trekking & Altitude', desc: 'Fit for mountain walks, 10+ km trails or pony tracks' }
    ]
  },
  {
    id: 'travelWindow',
    title: 'Which time of the year do you prefer to travel?',
    subtitle: 'We match according to optimal weather and temple portals',
    options: [
      { value: 'winter', label: 'October - February (Winter)', desc: 'Pleasant plains, Kashi Dev Deepawali, Gujarat festival' },
      { value: 'spring', label: 'March - May (Spring & Opening)', desc: 'Nepal, Char Dham portals opening, Kashmir blooms' },
      { value: 'summer', label: 'June - August (Summer / Monsoon)', desc: 'Summer holiday getaways, Amarnath, Sawan festival' },
      { value: 'autumn', label: 'September - October (Autumn Clarity)', desc: 'Post-monsoon crystal skies, Char Dham peak clarity' }
    ]
  }
]

export default function FindMyYatra({ onBack }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  // Dynamically load all enriched trips
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])

  const handleSelectOption = (questionId, optionValue) => {
    const updated = { ...answers, [questionId]: optionValue }
    setAnswers(updated)

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setShowResults(true)
    }
  }

  // Calculate dynamic ranking across all trips
  const scoredTrips = useMemo(() => {
    if (!showResults) return []

    return allTrips.map((trip) => {
      let score = 0
      let maxScore = 50

      // 1. Duration match (up to 15 pts)
      const days = trip.days
      const prefDur = answers.duration
      if (prefDur === 'short' && days <= 5) score += 15
      else if (prefDur === 'medium' && days >= 5 && days <= 8) score += 15
      else if (prefDur === 'long' && days >= 9 && days <= 12) score += 15
      else if (prefDur === 'extended' && days >= 12) score += 15
      else if (Math.abs(days - (prefDur === 'short' ? 4 : prefDur === 'medium' ? 7 : prefDur === 'long' ? 10 : 13)) <= 2) score += 9
      else score += 4

      // 2. Budget match (up to 12 pts)
      const p = trip.cleanPrice
      const prefBudget = answers.budget
      if (prefBudget === 'economy' && p <= 22000) score += 12
      else if (prefBudget === 'mid' && p >= 18000 && p <= 36000) score += 12
      else if (prefBudget === 'premium' && p >= 32000 && p <= 55000) score += 12
      else if (prefBudget === 'luxury' && p >= 50000) score += 12
      else score += 5

      // 3. Category match (up to 15 pts)
      if (answers.circuit && trip.category === answers.circuit) {
        score += 15
      } else {
        score += 3
      }

      // 4. Mobility / Difficulty match (up to 8 pts)
      if (answers.mobility === 'easy') {
        if (trip.difficulty === 'Low') score += 8
        else if (trip.difficulty === 'Moderate' || trip.difficulty === 'Medium') score += 4
        else score += 1
      } else if (answers.mobility === 'moderate') {
        score += 7
      } else {
        if (trip.difficulty === 'High' || trip.circuitType === 'himalayan') score += 8
        else score += 5
      }

      const matchPercentage = Math.min(99, Math.max(55, Math.round((score / maxScore) * 100)))

      return {
        trip,
        score,
        matchPercentage
      }
    }).sort((a, b) => b.matchPercentage - a.matchPercentage || b.score - a.score)
  }, [allTrips, answers, showResults])

  const restartQuiz = () => {
    setAnswers({})
    setCurrentStep(0)
    setShowResults(false)
  }

  const currentQ = questions[currentStep]

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff4e5] border border-[#f47c20]/30 text-[#c4522a] text-xs font-bold uppercase tracking-wider mb-3">
          <Target className="w-4 h-4 text-[#f47c20]" />
          Smart Pilgrimage Matching Engine
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Find My Perfect Yatra
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Answer 5 quick travel questions. Our algorithm dynamically searches all {allTrips.length} active Sonia Travels circuits to find the best match for your family.
        </p>
      </div>

      {!showResults ? (
        <div className="bg-white/95 border border-[#e8dcc8] rounded-3xl p-6 sm:p-10 shadow-xl backdrop-blur-md">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-semibold text-[#60687a] mb-2">
              <span>Question {currentStep + 1} of {questions.length}</span>
              <span className="text-[#f47c20]">{Math.round(((currentStep + 1) / questions.length) * 100)}% Completed</span>
            </div>
            <div className="w-full bg-[#f3ede2] h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#f47c20] to-[#c4522a] h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Box */}
          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#081847] mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
              {currentQ.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#60687a]">
              {currentQ.subtitle}
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {currentQ.options.map((opt) => {
              const isSelected = answers[currentQ.id] === opt.value
              return (
                <button
                  key={opt.value}
                  onClick={() => handleSelectOption(currentQ.id, opt.value)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-200 group relative ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#fff7ed] to-[#fff1e0] border-[#f47c20] shadow-md ring-2 ring-[#f47c20]/20'
                      : 'bg-white border-[#e8dcc8] hover:border-[#f47c20]/60 hover:bg-[#fffbf6] hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1.5">
                    <span className="font-bold text-[#081847] group-hover:text-[#c4522a] text-base transition-colors">
                      {opt.label}
                    </span>
                    <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs ${
                      isSelected ? 'border-[#f47c20] bg-[#f47c20] text-white' : 'border-[#d0c4b2]'
                    }`}>
                      {isSelected ? '✓' : ''}
                    </span>
                  </div>
                  <p className="text-xs text-[#60687a] leading-relaxed">
                    {opt.desc}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-[#e8dcc8]">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-4 py-2 text-xs font-semibold text-[#60687a] hover:text-[#081847] disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              ← Previous Question
            </button>
            <span className="text-xs text-[#9aa0b0]">
              Click any option above to proceed
            </span>
          </div>
        </div>
      ) : (
        /* ── Results View ── */
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-[#081847] to-[#142866] text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[#ffad13] text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                Algorithm Recommendation
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'Cinzel, serif' }}>
                Top Matched Pilgrimages
              </h3>
              <p className="text-white/80 text-sm mt-1 max-w-xl">
                We scored all {allTrips.length} active Sonia Travels packages based on your duration, budget, circuit preference, and comfort level.
              </p>
            </div>
            <button
              onClick={restartQuiz}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 backdrop-blur-md transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Quiz
            </button>
          </div>

          {/* Top 4 Ranked Cards */}
          <div className="space-y-5">
            {scoredTrips.slice(0, 4).map(({ trip, matchPercentage }, index) => {
              const waUrl = getWhatsAppInquiryUrl(
                trip.title,
                `I completed the Find My Yatra Quiz with a ${matchPercentage}% match for ${trip.title} (${trip.durationLabel}, ${formatINR(trip.cleanPrice)}).`
              )

              return (
                <div
                  key={trip.id}
                  className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6 items-center"
                >
                  {/* Trip Thumbnail */}
                  <div className="w-full md:w-56 h-44 rounded-2xl overflow-hidden relative flex-shrink-0 bg-slate-100">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-[#081847]/85 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">
                      Rank #{index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 w-full">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#c4522a] bg-[#fff4e5] px-3 py-1 rounded-full border border-[#f47c20]/20">
                        {trip.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                          matchPercentage >= 85
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}>
                          ⭐ {matchPercentage}% Match
                        </span>
                      </div>
                    </div>

                    <h4 className="text-xl font-bold text-[#081847] mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
                      {trip.title}
                    </h4>
                    <p className="text-xs text-[#60687a] line-clamp-2 mb-3">
                      {trip.subtitle || trip.description}
                    </p>

                    {/* Quick Metrics */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#081847] mb-4">
                      <span className="flex items-center gap-1.5 bg-[#fffbf3] px-3 py-1.5 rounded-lg border border-[#e8dcc8]">
                        <Calendar className="w-3.5 h-3.5 text-[#f47c20]" />
                        {trip.duration}
                      </span>
                      <span className="flex items-center gap-1.5 bg-[#fffbf3] px-3 py-1.5 rounded-lg border border-[#e8dcc8]">
                        <IndianRupee className="w-3.5 h-3.5 text-emerald-600" />
                        {formatINR(trip.cleanPrice)} / person
                      </span>
                      <span className="bg-[#fffbf3] px-3 py-1.5 rounded-lg border border-[#e8dcc8] text-[#60687a]">
                        Gateway: <strong className="text-[#081847]">{trip.gatewayCity}</strong>
                      </span>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#e8dcc8]/60">
                      <a
                        href={trip.detailUrl || `/trips/${trip.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#081847] hover:bg-[#c4522a] text-white text-xs font-bold transition-colors shadow-sm"
                      >
                        Explore Itinerary <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> Book via WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Fallback button */}
          <div className="text-center pt-4">
            <button
              onClick={onBack}
              className="text-xs font-bold text-[#c4522a] hover:underline"
            >
              ← Back to Tools Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
