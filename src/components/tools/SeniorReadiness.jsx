import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { Heart, AlertCircle, CheckCircle2, Shield, Phone, ArrowRight, RotateCcw, MessageCircle, Calendar, IndianRupee } from 'lucide-react'

const assessmentSteps = [
  {
    id: 'basic_info',
    title: 'Age & Physical Mobility Profile',
    subtitle: 'Evaluate everyday walking stamina and pace',
    questions: [
      {
        id: 'age',
        question: 'What is the age bracket of the senior traveler?',
        options: [
          { value: '55-64', label: '55 to 64 years', score: 3 },
          { value: '65-72', label: '65 to 72 years', score: 2 },
          { value: '73-79', label: '73 to 79 years', score: 1 },
          { value: '80+', label: '80+ years (requires companion & assisted pace)', score: 0 }
        ]
      },
      {
        id: 'mobility',
        question: 'How would you describe their daily walking capability?',
        options: [
          { value: 'active', label: 'Active — Can walk 3-4 km comfortably without strain', score: 3 },
          { value: 'moderate', label: 'Moderate — Can walk 1-2 km with short sitting pauses', score: 2 },
          { value: 'limited', label: 'Limited — Prefers e-rickshaws, lifts, or walking stick', score: 1 },
          { value: 'wheelchair', label: 'Wheelchair / companion assistance needed for long paths', score: 0 }
        ]
      }
    ]
  },
  {
    id: 'health',
    title: 'Health Profile & Altitude Tolerance',
    subtitle: 'Ensures proper medical and high-altitude arrangements',
    questions: [
      {
        id: 'conditions',
        question: 'Are there any chronic medical conditions currently managed?',
        options: [
          { value: 'none', label: 'None — Overall healthy & active', score: 3 },
          { value: 'mild_bp_sugar', label: 'Well-controlled Blood Pressure or Diabetes', score: 1 },
          { value: 'joint_arthritis', label: 'Knee arthritis / difficulty climbing steep stairs', score: 0 },
          { value: 'cardiac_asthma', label: 'Cardiac history or respiratory/asthma sensitivity', score: -2 }
        ]
      },
      {
        id: 'altitude_exp',
        question: 'Have they traveled to mountain altitudes above 7,000 ft before?',
        options: [
          { value: 'mountain_regular', label: 'Yes — Traveled to high altitudes comfortably', score: 3 },
          { value: 'mountain_once', label: 'Yes, but experienced mild breathlessness or headache', score: 1 },
          { value: 'plains_only', label: 'No — Primarily traveled to plains and coastal temples', score: 0 }
        ]
      }
    ]
  },
  {
    id: 'comfort_needs',
    title: 'Special Care, Meals & Room Preferences',
    subtitle: 'Helps us allocate ground-floor rooms and satvik menus',
    questions: [
      {
        id: 'diet',
        question: 'What are the dietary requirements during the yatra?',
        options: [
          { value: 'standard_veg', label: 'Standard pure vegetarian / North Indian satvik food', score: 2 },
          { value: 'special_diet', label: 'Diabetic / low-salt / South Indian food preference', score: 1 },
          { value: 'jain_strict', label: 'Strict Jain food (no onion/garlic, boiled water)', score: 2 }
        ]
      },
      {
        id: 'travel_mode',
        question: 'Who will accompany the senior citizen on the trip?',
        options: [
          { value: 'family_group', label: 'Traveling with adult family members / grandchildren', score: 3 },
          { value: 'senior_couple', label: 'Senior couple traveling together in group', score: 2 },
          { value: 'solo_elder', label: 'Traveling solo under tour manager guidance', score: 0 }
        ]
      }
    ]
  }
]

export default function SeniorReadiness({ onBack }) {
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  const handleSelect = (questionId, option) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }))
  }

  const isStepComplete = useMemo(() => {
    const currentQList = assessmentSteps[currentStep]?.questions || []
    return currentQList.every(q => answers[q.id] !== undefined)
  }, [currentStep, answers])

  // Total assessment score
  const totalScore = useMemo(() => {
    return Object.values(answers).reduce((sum, opt) => sum + (opt?.score || 0), 0)
  }, [answers])

  // Classification & advisory
  const assessmentResult = useMemo(() => {
    if (totalScore >= 11) {
      return {
        tier: 'High Stamina & Mountain Ready',
        status: 'excellent',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        title: 'Fit for All Mountain & Plains Yatras',
        desc: 'The senior traveler demonstrates strong mobility and health. They are well-suited for comprehensive circuits including Char Dham, Kashmir, and Nepal.',
        recommendFilter: 'all'
      }
    }
    if (totalScore >= 6) {
      return {
        tier: 'Moderate Fitness — Standard Circuits',
        status: 'good',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        title: 'Ideal for Balanced Pilgrimages with Rest Stops',
        desc: 'Comfortable with standard temple walking and mild stairs. For high-altitude shrines like Kedarnath, we recommend helicopter or pony booking.',
        recommendFilter: 'balanced'
      }
    }
    return {
      tier: 'Assisted Senior Care Recommended',
      status: 'assisted',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
      title: 'Best Suited for Gentle Flat Ground Circuits',
      desc: 'We recommend gentle plains circuits with minimal stairs, accessible vehicles right up to the ghats/gates, and ground-floor rooms with elevator access.',
      recommendFilter: 'gentle'
    }
  }, [totalScore])

  // Dynamically recommended trips from trips.js
  const recommendedTrips = useMemo(() => {
    if (assessmentResult.recommendFilter === 'gentle') {
      // Prioritize flat circuits: Gangetic plains, Gujarat, Puri
      return allTrips.filter(t => t.difficulty === 'Low' || t.seniorScore === 'High').slice(0, 4)
    }
    if (assessmentResult.recommendFilter === 'balanced') {
      return allTrips.filter(t => t.difficulty !== 'High').slice(0, 4)
    }
    // High fitness: feature all including Char Dham & Himalayan
    return allTrips.slice(0, 4)
  }, [allTrips, assessmentResult])

  const waUrl = useMemo(() => {
    return getWhatsAppInquiryUrl(
      'Senior Citizen Yatra Inquiry',
      `I completed the Senior Citizen Readiness Assessment with score ${totalScore}/17 (${assessmentResult.tier}). Please share senior-friendly package options with front seat and ground floor room guarantee.`
    )
  }, [totalScore, assessmentResult])

  const nextStep = () => {
    if (currentStep < assessmentSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setShowResults(true)
    }
  }

  const reset = () => {
    setAnswers({})
    setCurrentStep(0)
    setShowResults(false)
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fef2f2] border border-rose-200 text-rose-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Heart className="w-4 h-4 text-rose-600" />
          Senior Pilgrim Readiness & Care Assessment
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Senior Citizen Readiness Assessment
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Assess health, walking tolerance, and oxygen precautions to dynamically match your parents or elderly relatives with the safest yatra circuit.
        </p>
      </div>

      {!showResults ? (
        <div className="bg-white/95 border border-[#e8dcc8] rounded-3xl p-6 sm:p-10 shadow-xl backdrop-blur-md">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-semibold text-[#60687a] mb-2">
              <span>Section {currentStep + 1} of {assessmentSteps.length}</span>
              <span className="text-[#f47c20]">{Math.round(((currentStep + 1) / assessmentSteps.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-[#f3ede2] h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#f47c20] to-[#c4522a] h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / assessmentSteps.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#081847] mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
              {assessmentSteps[currentStep].title}
            </h3>
            <p className="text-xs sm:text-sm text-[#60687a]">
              {assessmentSteps[currentStep].subtitle}
            </p>
          </div>

          {/* Questions */}
          <div className="space-y-8 mb-8">
            {assessmentSteps[currentStep].questions.map((q) => (
              <div key={q.id}>
                <h4 className="text-sm font-bold text-[#081847] mb-3">
                  {q.question}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt) => {
                    const isSelected = answers[q.id]?.value === opt.value
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelect(q.id, opt)}
                        className={`p-4 rounded-2xl border text-left text-xs font-semibold transition-all duration-200 flex items-start justify-between ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#fff7ed] to-[#fff1e0] border-[#f47c20] text-[#081847] shadow-sm ring-2 ring-[#f47c20]/20'
                            : 'bg-white border-[#e8dcc8] hover:border-[#f47c20]/60 text-[#60687a] hover:text-[#081847]'
                        }`}
                      >
                        <span className="flex-1 pr-2">{opt.label}</span>
                        <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                          isSelected ? 'border-[#f47c20] bg-[#f47c20] text-white' : 'border-[#d0c4b2]'
                        }`}>
                          {isSelected ? '✓' : ''}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-[#e8dcc8]">
            <button
              type="button"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-4 py-2 text-xs font-semibold text-[#60687a] hover:text-[#081847] disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={nextStep}
              disabled={!isStepComplete}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#081847] hover:bg-[#c4522a] text-white text-xs font-bold transition-all shadow-md disabled:opacity-40 disabled:pointer-events-none"
            >
              {currentStep < assessmentSteps.length - 1 ? 'Next Section →' : 'View Safety Assessment →'}
            </button>
          </div>
        </div>
      ) : (
        /* ── Results Screen ── */
        <div className="space-y-8">
          {/* Assessment Score Ribbon */}
          <div className="bg-gradient-to-br from-[#081847] to-[#142866] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2">
              <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${assessmentResult.badgeColor}`}>
                {assessmentResult.tier}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mt-1" style={{ fontFamily: 'Cinzel, serif' }}>
                {assessmentResult.title}
              </h3>
              <p className="text-white/80 text-xs sm:text-sm max-w-xl leading-relaxed">
                {assessmentResult.desc}
              </p>
            </div>
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 backdrop-blur-md transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Retake
            </button>
          </div>

          {/* Sonia Travels Senior Care Commitments */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#fff4e5] text-[#f47c20] flex items-center justify-center font-bold mb-3">
                🛗
              </div>
              <h4 className="font-bold text-sm text-[#081847] mb-1">Ground Floor / Lift Rooms</h4>
              <p className="text-xs text-[#60687a]">
                Prioritized hotel rooms with elevators or ground-floor access to minimize stair climbing.
              </p>
            </div>

            <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#ecfdf5] text-emerald-600 flex items-center justify-center font-bold mb-3">
                🚐
              </div>
              <h4 className="font-bold text-sm text-[#081847] mb-1">Front Seat Priority in Coach</h4>
              <p className="text-xs text-[#60687a]">
                Reserved front seats in Tempo Travellers with ample leg space and smooth boarding access.
              </p>
            </div>

            <div className="bg-white border border-[#e8dcc8] rounded-2xl p-5 shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#eff6ff] text-blue-600 flex items-center justify-center font-bold mb-3">
                🫕
              </div>
              <h4 className="font-bold text-sm text-[#081847] mb-1">Digestible Satvik Meals</h4>
              <p className="text-xs text-[#60687a]">
                Freshly cooked, low-spice satvik food, hot ginger tea, and warm drinking water provided daily.
              </p>
            </div>
          </div>

          {/* Dynamic Recommended Packages */}
          <div>
            <h3 className="text-xl font-bold text-[#081847] mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
              Specially Recommended Yatras for this Profile
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recommendedTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-white border border-[#e8dcc8] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="h-36 w-full overflow-hidden bg-slate-100">
                      <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <span className="text-[10px] font-bold uppercase text-[#c4522a] bg-[#fff4e5] px-2 py-0.5 rounded border border-[#f47c20]/20 inline-block mb-1">
                        {trip.difficulty} Walking
                      </span>
                      <h4 className="font-bold text-[#081847] text-sm line-clamp-1 mb-1" style={{ fontFamily: 'Cinzel, serif' }}>
                        {trip.title}
                      </h4>
                      <p className="text-xs text-[#60687a] line-clamp-2 mb-3">
                        {trip.subtitle}
                      </p>
                      <div className="flex items-center justify-between text-xs font-bold text-[#081847] pt-2 border-t border-[#f3ede2]">
                        <span>{trip.duration}</span>
                        <span className="text-emerald-700">{formatINR(trip.cleanPrice)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <a
                      href={trip.detailUrl || `/trips/${trip.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-[#081847] hover:bg-[#c4522a] text-white text-xs font-bold transition-colors"
                    >
                      View Package <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-6 bg-white border border-[#e8dcc8] rounded-3xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
            <div>
              <h4 className="text-sm font-bold text-[#081847]">Speak to Sonia Travels Senior Concierge</h4>
              <p className="text-xs text-[#60687a]">
                Discuss wheelchair bookings, helicopter passes, medical clearance, or private vehicle quotes directly with our elders desk.
              </p>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Senior Concierge
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
