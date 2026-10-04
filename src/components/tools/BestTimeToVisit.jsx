import { useState } from 'react'

const destinations = {
  'char-dham': {
    name: 'Char Dham (Uttarakhand)',
    months: {
      'January': { weather: 'Very Cold', crowd: 'Closed', comfort: 1, note: 'Temple doors closed due to heavy snowfall' },
      'February': { weather: 'Very Cold', crowd: 'Closed', comfort: 1, note: 'Temple doors closed due to heavy snowfall' },
      'March': { weather: 'Cold', crowd: 'Closed', comfort: 2, note: 'Roads may be blocked, temples preparing to open' },
      'April': { weather: 'Cool', crowd: 'Low', comfort: 3, note: 'Temple doors start opening, some roads still risky' },
      'May': { weather: 'Pleasant', crowd: 'High', comfort: 5, note: 'Peak season begins, all temples open, perfect weather' },
      'June': { weather: 'Pleasant', crowd: 'Very High', comfort: 5, note: 'Peak season, book accommodation early' },
      'July': { weather: 'Rainy', crowd: 'Medium', comfort: 2, note: 'Monsoon season, landslides risk, avoid travel' },
      'August': { weather: 'Rainy', crowd: 'Low', comfort: 2, note: 'Heavy monsoon, roads dangerous, temples may close' },
      'September': { weather: 'Pleasant', crowd: 'High', comfort: 4, note: 'Post-monsoon, good weather returns, ideal for travel' },
      'October': { weather: 'Cool', crowd: 'High', comfort: 4, note: 'Excellent weather, clear mountain views' },
      'November': { weather: 'Cold', crowd: 'Medium', comfort: 3, note: 'Temple doors start closing, some areas accessible' },
      'December': { weather: 'Very Cold', crowd: 'Closed', comfort: 1, note: 'Temple doors closed, heavy snowfall expected' }
    }
  },
  'nepal': {
    name: 'Nepal (Muktinath)',
    months: {
      'January': { weather: 'Cold', crowd: 'Low', comfort: 3, note: 'Clear mountain views but cold, good for hardy travelers' },
      'February': { weather: 'Cool', crowd: 'Low', comfort: 3, note: 'Dry season begins, rhododendrons start blooming' },
      'March': { weather: 'Pleasant', crowd: 'Medium', comfort: 4, note: 'Spring season, perfect for trekking and sightseeing' },
      'April': { weather: 'Pleasant', crowd: 'High', comfort: 5, note: 'Peak spring season, excellent weather for all activities' },
      'May': { weather: 'Warm', crowd: 'High', comfort: 4, note: 'Pre-monsoon, warm days but clear skies' },
      'June': { weather: 'Warm', crowd: 'Medium', comfort: 3, note: 'Monsoon approaching, some afternoon showers' },
      'July': { weather: 'Rainy', crowd: 'Low', comfort: 2, note: 'Monsoon season, flights may be delayed' },
      'August': { weather: 'Rainy', crowd: 'Low', comfort: 2, note: 'Peak monsoon, mountain views obscured' },
      'September': { weather: 'Pleasant', crowd: 'High', comfort: 5, note: 'Post-monsoon, crystal clear mountain views' },
      'October': { weather: 'Pleasant', crowd: 'Very High', comfort: 5, note: 'Peak tourist season, book early' },
      'November': { weather: 'Cool', crowd: 'High', comfort: 4, note: 'Dry season, excellent visibility' },
      'December': { weather: 'Cold', crowd: 'Medium', comfort: 3, note: 'Dry but cold, good for cultural tours' }
    }
  },
  'kashi': {
    name: 'Kashi-Ayodhya-Prayagraj',
    months: {
      'January': { weather: 'Cool', crowd: 'Medium', comfort: 4, note: 'Pleasant weather, ideal for temple visits' },
      'February': { weather: 'Cool', crowd: 'Medium', comfort: 4, note: 'Comfortable temperatures, less humid' },
      'March': { weather: 'Warm', crowd: 'High', comfort: 4, note: 'Holi season, vibrant celebrations' },
      'April': { weather: 'Hot', crowd: 'Medium', comfort: 3, note: 'Getting warmer, early morning visits recommended' },
      'May': { weather: 'Very Hot', crowd: 'Low', comfort: 2, note: 'Peak summer, very hot and humid' },
      'June': { weather: 'Very Hot', crowd: 'Low', comfort: 2, note: 'Extreme heat, monsoon approaching' },
      'July': { weather: 'Hot & Humid', crowd: 'Low', comfort: 2, note: 'Monsoon season, humidity very high' },
      'August': { weather: 'Hot & Humid', crowd: 'Low', comfort: 2, note: 'Monsoon continues, flooding possible' },
      'September': { weather: 'Warm', crowd: 'Medium', comfort: 3, note: 'Post-monsoon, weather improves gradually' },
      'October': { weather: 'Pleasant', crowd: 'High', comfort: 5, note: 'Festival season, perfect weather' },
      'November': { weather: 'Pleasant', crowd: 'Very High', comfort: 5, note: 'Peak season, Diwali celebrations' },
      'December': { weather: 'Cool', crowd: 'High', comfort: 4, note: 'Winter sets in, comfortable for sightseeing' }
    }
  },
  'gujarat': {
    name: 'Gujarat (Dwarka-Somnath)',
    months: {
      'January': { weather: 'Pleasant', crowd: 'High', comfort: 5, note: 'Peak tourist season, perfect weather' },
      'February': { weather: 'Pleasant', crowd: 'High', comfort: 5, note: 'Ideal weather continues, Maha Shivratri' },
      'March': { weather: 'Warm', crowd: 'Medium', comfort: 4, note: 'Weather getting warmer but still comfortable' },
      'April': { weather: 'Hot', crowd: 'Low', comfort: 3, note: 'Summer begins, early morning visits better' },
      'May': { weather: 'Very Hot', crowd: 'Very Low', comfort: 2, note: 'Peak summer, extremely hot' },
      'June': { weather: 'Very Hot', crowd: 'Very Low', comfort: 2, note: 'Pre-monsoon heat, avoid midday travel' },
      'July': { weather: 'Hot & Humid', crowd: 'Low', comfort: 2, note: 'Monsoon season, humidity increases' },
      'August': { weather: 'Hot & Humid', crowd: 'Low', comfort: 2, note: 'Monsoon continues, coastal areas pleasant' },
      'September': { weather: 'Warm', crowd: 'Low', comfort: 3, note: 'Post-monsoon, weather starts improving' },
      'October': { weather: 'Pleasant', crowd: 'Medium', comfort: 4, note: 'Weather improves, good for travel' },
      'November': { weather: 'Pleasant', crowd: 'High', comfort: 5, note: 'Excellent weather, festival season' },
      'December': { weather: 'Pleasant', crowd: 'Very High', comfort: 5, note: 'Peak season, book accommodations early' }
    }
  }
}

const getComfortColor = (comfort) => {
  if (comfort >= 4) return 'bg-green-100 text-green-800 border-green-200'
  if (comfort >= 3) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
  return 'bg-red-100 text-red-800 border-red-200'
}

const getCrowdColor = (crowd) => {
  switch (crowd) {
    case 'Very Low': case 'Low': return 'text-green-600'
    case 'Medium': return 'text-yellow-600'
    case 'High': case 'Very High': return 'text-red-600'
    case 'Closed': return 'text-gray-600'
    default: return 'text-gray-600'
  }
}

export default function BestTimeToVisit() {
  const [selectedDestination, setSelectedDestination] = useState('char-dham')
  const [selectedMonth, setSelectedMonth] = useState(null)

  const destination = destinations[selectedDestination]
  const monthNames = Object.keys(destination.months)

  const getBestMonths = () => {
    return Object.entries(destination.months)
      .filter(([_, data]) => data.comfort >= 4)
      .map(([month]) => month)
  }

  const getWorstMonths = () => {
    return Object.entries(destination.months)
      .filter(([_, data]) => data.comfort <= 2)
      .map(([month]) => month)
  }

  return (
    <div className="bg-white rounded-2xl border border-[#e8dcc8] shadow-sm p-6 sm:p-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#c4522a]">
          Travel Calendar
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847] mt-1" style={{ fontFamily: 'Cinzel, serif' }}>
          Best Time To Visit
        </h2>
        <p className="text-[#60687a] text-sm mt-2">
          Compare month-by-month comfort, crowd level, preferred windows, and practical weather notes.
        </p>
      </div>

      {/* Destination Selection */}
      <div className="mb-8">
        <label className="block text-xs font-bold uppercase text-[#081847] mb-3 tracking-wide">
          Select Pilgrimage Destination
        </label>
        <select
          value={selectedDestination}
          onChange={(e) => {
            setSelectedDestination(e.target.value)
            setSelectedMonth(null)
          }}
          className="w-full max-w-md bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-3 text-sm font-medium text-[#081847] focus:outline-none focus:border-[#f47c20]"
        >
          {Object.entries(destinations).map(([key, dest]) => (
            <option key={key} value={key}>{dest.name}</option>
          ))}
        </select>
      </div>

      {/* Quick Overview */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h3 className="font-bold text-green-800 mb-2">🌟 Best Months to Visit</h3>
          <div className="flex flex-wrap gap-2">
            {getBestMonths().map((month) => (
              <span key={month} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                {month}
              </span>
            ))}
          </div>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h3 className="font-bold text-red-800 mb-2">❌ Avoid These Months</h3>
          <div className="flex flex-wrap gap-2">
            {getWorstMonths().map((month) => (
              <span key={month} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                {month}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Calendar */}
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-[#081847]">Month-by-Month Analysis</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {monthNames.map((month) => {
            const data = destination.months[month]
            return (
              <button
                key={month}
                onClick={() => setSelectedMonth(month === selectedMonth ? null : month)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  selectedMonth === month
                    ? 'border-[#f47c20] bg-[#fff3ec] scale-105'
                    : 'border-[#e8dcc8] hover:border-[#f47c20]/50 hover:bg-[#fff9f5]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-[#081847]">{month}</h4>
                  <span className={`px-2 py-1 rounded border text-xs font-bold ${getComfortColor(data.comfort)}`}>
                    {data.comfort}/5
                  </span>
                </div>
                
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#60687a]">Weather:</span>
                    <span className="text-[#081847] font-medium">{data.weather}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#60687a]">Crowds:</span>
                    <span className={`font-medium ${getCrowdColor(data.crowd)}`}>
                      {data.crowd}
                    </span>
                  </div>
                </div>

                {selectedMonth === month && (
                  <div className="mt-3 pt-3 border-t border-[#e8dcc8]">
                    <p className="text-xs text-[#60687a] leading-relaxed">
                      {data.note}
                    </p>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 bg-[#fffbf3] border border-[#e8dcc8] rounded-xl p-4">
        <h4 className="font-bold text-[#081847] mb-3">Comfort Rating Guide</h4>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-200 rounded border border-red-300"></span>
            <span className="text-[#60687a]">1-2: Avoid</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-yellow-200 rounded border border-yellow-300"></span>
            <span className="text-[#60687a]">3: Okay</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-200 rounded border border-green-300"></span>
            <span className="text-[#60687a]">4-5: Ideal</span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-8 text-center">
        <a
          href={`https://wa.me/918884459994?text=I'd like to know more about the best time to visit ${destination.name}. Please share current departure options.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold transition-transform hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
        >
          Get Personalized Advice
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
          </svg>
        </a>
      </div>
    </div>
  )
}