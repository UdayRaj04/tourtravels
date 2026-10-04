import { useState } from 'react'
import { trips } from '../../data/trips'

const questions = [
  {
    id: 'duration',
    question: 'How many days are you available for travel?',
    options: [
      { value: '3-5', label: '3-5 days', weight: { short: 3, medium: 1, long: 0 } },
      { value: '6-8', label: '6-8 days', weight: { short: 2, medium: 3, long: 1 } },
      { value: '9-12', label: '9-12 days', weight: { short: 0, medium: 2, long: 3 } },
      { value: '13+', label: '13+ days', weight: { short: 0, medium: 1, long: 3 } },
    ]
  },
  {
    id: 'budget',
    question: 'What is your approximate budget per person?',
    options: [
      { value: 'budget', label: 'Under ₹25,000', weight: { budget: 3, mid: 1, premium: 0 } },
      { value: 'mid', label: '₹25,000 - ₹40,000', weight: { budget: 2, mid: 3, premium: 1 } },
      { value: 'premium', label: '₹40,000 - ₹60,000', weight: { budget: 0, mid: 2, premium: 3 } },
      { value: 'luxury', label: 'Above ₹60,000', weight: { budget: 0, mid: 0, premium: 3 } },
    ]
  },
  {
    id: 'interests',
    question: 'What type of experience interests you most?',
    options: [
      { value: 'pilgrimage', label: 'Pilgrimage & Spiritual', weight: { pilgrimage: 3, cultural: 1, adventure: 0, leisure: 0 } },
      { value: 'cultural', label: 'Cultural & Heritage', weight: { pilgrimage: 1, cultural: 3, adventure: 1, leisure: 1 } },
      { value: 'adventure', label: 'Adventure & Nature', weight: { pilgrimage: 0, cultural: 1, adventure: 3, leisure: 1 } },
      { value: 'leisure', label: 'Leisure & Relaxation', weight: { pilgrimage: 0, cultural: 1, adventure: 0, leisure: 3 } },
    ]
  },
  {
    id: 'difficulty',
    question: 'How comfortable are you with physical activities?',
    options: [
      { value: 'easy', label: 'Minimal walking, senior-friendly', weight: { easy: 3, moderate: 1, challenging: 0 } },
      { value: 'moderate', label: 'Some walking and stairs', weight: { easy: 2, moderate: 3, challenging: 1 } },
      { value: 'challenging', label: 'Long walks, trekking, high altitude', weight: { easy: 0, moderate: 1, challenging: 3 } },
    ]
  },
  {
    id: 'season',
    question: 'When are you planning to travel?',
    options: [
      { value: 'spring', label: 'March - May', weight: { spring: 3, summer: 1, monsoon: 0, winter: 1 } },
      { value: 'summer', label: 'June - August', weight: { spring: 1, summer: 3, monsoon: 1, winter: 0 } },
      { value: 'autumn', label: 'September - November', weight: { spring: 2, summer: 1, monsoon: 0, winter: 2 } },
      { value: 'winter', label: 'December - February', weight: { spring: 1, summer: 0, monsoon: 0, winter: 3 } },
    ]
  }
]

// Trip scoring logic based on characteristics
const tripCharacteristics = {
  'char-dham-yatra': { duration: 'long', budget: 'mid', type: 'pilgrimage', difficulty: 'challenging', season: 'summer' },
  'nepal-muktinath-premium-charter': { duration: 'medium', budget: 'premium', type: 'pilgrimage', difficulty: 'moderate', season: 'spring' },
  'nepal-spiritual-circuit': { duration: 'medium', budget: 'mid', type: 'pilgrimage', difficulty: 'moderate', season: 'spring' },
  'kashi-ayodhya-prayagraj-yatra': { duration: 'short', budget: 'budget', type: 'pilgrimage', difficulty: 'easy', season: 'winter' },
  'maa-vaishno-devi-darshan': { duration: 'short', budget: 'mid', type: 'pilgrimage', difficulty: 'moderate', season: 'spring' },
  'kedarnath-badrinath-do-dham-yatra': { duration: 'medium', budget: 'mid', type: 'pilgrimage', difficulty: 'challenging', season: 'summer' },
  'gujarat-group-tour': { duration: 'medium', budget: 'mid', type: 'cultural', difficulty: 'easy', season: 'winter' },
  'kashmir-special': { duration: 'medium', budget: 'premium', type: 'leisure', difficulty: 'easy', season: 'summer' },
  'exclusive-royal-rajasthan': { duration: 'medium', budget: 'premium', type: 'cultural', difficulty: 'easy', season: 'winter' },
  'assam-meghalaya-tour': { duration: 'medium', budget: 'premium', type: 'adventure', difficulty: 'moderate', season: 'autumn' },
}

export default function FindMyYatra() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState([])

  const handleAnswer = (questionId, option) => {
    const newAnswers = { ...answers, [questionId]: option }
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calculate results
      calculateResults(newAnswers)
    }
  }

  const calculateResults = (userAnswers) => {
    const scores = {}
    
    // Initialize scores for all trips
    trips.forEach(trip => {
      scores[trip.id] = 0
    })

    // Calculate scores based on answers
    Object.entries(userAnswers).forEach(([questionId, selectedOption]) => {
      const question = questions.find(q => q.id === questionId)
      if (question) {
        Object.entries(selectedOption.weight || {}).forEach(([characteristic, weight]) => {
          // Find trips matching this characteristic and add weight
          Object.entries(tripCharacteristics).forEach(([tripId, tripChar]) => {
            if (tripChar[questionId] === characteristic || 
                (questionId === 'interests' && tripChar.type === characteristic)) {
              scores[tripId] = (scores[tripId] || 0) + weight
            }
          })
        })
      }
    })

    // Sort trips by score and get top matches
    const sortedTrips = Object.entries(scores)
      .map(([tripId, score]) => ({
        trip: trips.find(t => t.id === tripId),
        score,
        matchPercentage: Math.round((score / 15) * 100) // Max possible score is ~15
      }))
      .filter(result => result.trip && result.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)

    setResults(sortedTrips)
    setShowResults(true)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
    setResults([])
  }

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  if (showResults) {
    return (
      <div className="bg-white rounded-2xl border border-[#e8dcc8] shadow-sm p-6 sm:p-10">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c4522a]">
            Your Results
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#081847] mt-1" style={{ fontFamily: 'Cinzel, serif' }}>
            Your Perfect Yatra Matches
          </h2>
          <p className="text-[#60687a] text-sm mt-2">
            Based on your preferences, here are the tours that best match your needs:
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {results.map((result, index) => (
            <div key={result.trip.id} className="bg-[#fffbf3] border border-[#e8dcc8] rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                    index === 0 ? 'bg-[#f47c20]' : index === 1 ? 'bg-[#c4522a]' : 'bg-[#60687a]'
                  }`}>
                    {index + 1}
                  </span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-[#081847] text-lg">{result.trip.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      result.matchPercentage >= 80 ? 'bg-green-100 text-green-700' :
                      result.matchPercentage >= 60 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {result.matchPercentage}% Match
                    </span>
                  </div>
                  
                  <p className="text-[#60687a] text-sm mb-3">{result.trip.subtitle}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">
                      {result.trip.duration}
                    </span>
                    <span className="bg-orange-50 text-orange-700 px-2 py-1 rounded text-xs">
                      {result.trip.price}
                    </span>
                    <span className="bg-purple-50 text-purple-700 px-2 py-1 rounded text-xs">
                      {result.trip.category}
                    </span>
                  </div>
                  
                  <div className="flex gap-3">
                    <a
                      href={result.trip.detailUrl}
                      className="text-[#f47c20] text-sm font-semibold hover:underline"
                    >
                      View Details →
                    </a>
                    <a
                      href={`https://wa.me/918884459994?text=I'm interested in ${result.trip.title} based on my yatra quiz results.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 text-sm font-semibold hover:underline"
                    >
                      Book Now →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={resetQuiz}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#e8dcc8] text-[#081847] font-semibold hover:border-[#f47c20] hover:text-[#f47c20] transition-colors"
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
            </svg>
            Take Quiz Again
          </button>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="bg-white rounded-2xl border border-[#e8dcc8] shadow-sm p-6 sm:p-10">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c4522a]">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          {currentQuestion > 0 && (
            <button
              onClick={goBack}
              className="text-[#60687a] hover:text-[#081847] text-sm font-medium"
            >
              ← Go Back
            </button>
          )}
        </div>
        
        <div className="w-full bg-[#e8dcc8] rounded-full h-2 mb-6">
          <div 
            className="bg-gradient-to-r from-[#f47c20] to-[#c4522a] h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#081847] mb-2">
          {question.question}
        </h2>
        <p className="text-[#60687a] text-sm">
          Select the option that best describes your preference:
        </p>
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(question.id, option)}
            className="w-full text-left p-4 rounded-xl border border-[#e8dcc8] hover:border-[#f47c20] hover:bg-[#fff3ec] transition-all duration-200 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[#081847] font-medium group-hover:text-[#f47c20]">
                {option.label}
              </span>
              <svg width="16" height="16" className="text-[#60687a] group-hover:text-[#f47c20]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-[#60687a]">
          This quiz helps us recommend the most suitable yatra packages based on your preferences.
        </p>
      </div>
    </div>
  )
}