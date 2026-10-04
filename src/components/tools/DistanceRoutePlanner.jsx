import { useState } from 'react'

const routeData = {
  'char-dham-yatra': {
    name: 'Char Dham Yatra',
    gateway: 'Haridwar',
    totalDistance: '1,200 km',
    drivingTime: '45-50 hours',
    flightTime: '2.5 hours to Delhi + 6 hours by road',
    altitude: {
      min: '314m (Haridwar)',
      max: '3,583m (Kedarnath)'
    },
    roadCondition: 'Mountain roads, narrow sections, weather dependent',
    walkingRequired: 'Heavy (16 km trek to Kedarnath)',
    bufferDays: 3,
    difficulty: 'High',
    bestMonths: ['May', 'June', 'September', 'October'],
    weatherRisk: 'High (monsoon, snowfall)',
    seniorFriendly: 'Low',
    highlights: [
      'Four sacred temples in Himalayas',
      'Scenic mountain landscapes',
      'Helicopter option for Kedarnath',
      'Spiritual significance high'
    ],
    challenges: [
      'High altitude effects',
      'Long mountain drives',
      'Weather dependency',
      'Physical trekking required'
    ]
  },
  'nepal-muktinath': {
    name: 'Nepal Muktinath Yatra',
    gateway: 'Kathmandu',
    totalDistance: '800 km',
    drivingTime: '35-40 hours',
    flightTime: '2.5 hours direct flight',
    altitude: {
      min: '1,350m (Kathmandu)',
      max: '3,800m (Muktinath)'
    },
    roadCondition: 'Mix of highways and mountain roads',
    walkingRequired: 'Moderate (temple visits only)',
    bufferDays: 2,
    difficulty: 'Medium',
    bestMonths: ['March', 'April', 'May', 'September', 'October', 'November'],
    weatherRisk: 'Medium',
    seniorFriendly: 'High',
    highlights: [
      'International pilgrimage',
      'Multiple sacred sites',
      'Cultural diversity',
      'Charter flights available'
    ],
    challenges: [
      'Border crossing procedures',
      'Altitude acclimatization',
      'Currency exchange',
      'Language barriers'
    ]
  },
  'kashi-ayodhya': {
    name: 'Kashi Ayodhya Prayagraj',
    gateway: 'Varanasi',
    totalDistance: '400 km',
    drivingTime: '12-15 hours',
    flightTime: '1.5 hours direct',
    altitude: {
      min: '75m (Varanasi)',
      max: '98m (Ayodhya)'
    },
    roadCondition: 'Good highways, city traffic',
    walkingRequired: 'Light (temple complexes)',
    bufferDays: 1,
    difficulty: 'Low',
    bestMonths: ['October', 'November', 'December', 'January', 'February', 'March'],
    weatherRisk: 'Low',
    seniorFriendly: 'High',
    highlights: [
      'Historical and spiritual significance',
      'Easy accessibility',
      'Comfortable travel',
      'Multiple darshan options'
    ],
    challenges: [
      'Crowd management',
      'Hot summers',
      'Temple queues',
      'City traffic'
    ]
  },
  'gujarat-tour': {
    name: 'Gujarat Pilgrimage',
    gateway: 'Ahmedabad',
    totalDistance: '900 km',
    drivingTime: '28-32 hours',
    flightTime: '2 hours direct',
    altitude: {
      min: '0m (Dwarka coast)',
      max: '150m (Pavagadh)'
    },
    roadCondition: 'Excellent highways',
    walkingRequired: 'Light to Moderate',
    bufferDays: 2,
    difficulty: 'Low',
    bestMonths: ['November', 'December', 'January', 'February', 'March'],
    weatherRisk: 'Low',
    seniorFriendly: 'High',
    highlights: [
      'Coastal and heritage temples',
      'Excellent road infrastructure',
      'Wildlife opportunities',
      'Cultural richness'
    ],
    challenges: [
      'Hot climate in summer',
      'Long distances between sites',
      'Limited monsoon travel',
      'Vegetarian food preference'
    ]
  }
}

export default function DistanceRoutePlanner() {
  const [selectedRoute, setSelectedRoute] = useState('char-dham-yatra')
  const [startingCity, setStartingCity] = useState('bengaluru')

  const route = routeData[selectedRoute]

  const startingCities = [
    { value: 'bengaluru', label: 'Bengaluru', distance: '2,100 km', flight: '2-3 hours' },
    { value: 'chennai', label: 'Chennai', distance: '2,200 km', flight: '2-3 hours' },
    { value: 'hyderabad', label: 'Hyderabad', distance: '1,500 km', flight: '2-2.5 hours' },
    { value: 'mumbai', label: 'Mumbai', distance: '1,400 km', flight: '2-2.5 hours' },
    { value: 'delhi', label: 'Delhi', distance: '300 km', flight: '1.5 hours' }
  ]

  const selectedCity = startingCities.find(city => city.value === startingCity)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Low': return 'text-green-700 bg-green-50 border-green-200'
      case 'Medium': return 'text-yellow-700 bg-yellow-50 border-yellow-200'
      case 'High': return 'text-red-700 bg-red-50 border-red-200'
      default: return 'text-gray-700 bg-gray-50 border-gray-200'
    }
  }

  const getSeniorFriendlyColor = (level) => {
    switch (level) {
      case 'High': return 'text-green-700 bg-green-50'
      case 'Medium': return 'text-yellow-700 bg-yellow-50'
      case 'Low': return 'text-red-700 bg-red-50'
      default: return 'text-gray-700 bg-gray-50'
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-[#e8dcc8] shadow-sm p-6 sm:p-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#c4522a]">
          Route Planner
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847] mt-1" style={{ fontFamily: 'Cinzel, serif' }}>
          Distance and Route Planner
        </h2>
        <p className="text-[#60687a] text-sm mt-2">
          Compare route effort, starting city, gateway, buffer days, walking load, and major travel legs.
        </p>
      </div>

      {/* Route Selection */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-xs font-bold uppercase text-[#081847] mb-3 tracking-wide">
            Select Pilgrimage Route
          </label>
          <select
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-3 text-sm font-medium text-[#081847] focus:outline-none focus:border-[#f47c20]"
          >
            {Object.entries(routeData).map(([key, route]) => (
              <option key={key} value={key}>{route.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-[#081847] mb-3 tracking-wide">
            Starting City
          </label>
          <select
            value={startingCity}
            onChange={(e) => setStartingCity(e.target.value)}
            className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-3 text-sm font-medium text-[#081847] focus:outline-none focus:border-[#f47c20]"
          >
            {startingCities.map((city) => (
              <option key={city.value} value={city.value}>
                {city.label} ({city.distance} by road)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Route Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-[#fffbf3] border border-[#e8dcc8] rounded-xl p-4">
          <h3 className="font-bold text-[#081847] text-sm mb-2">Gateway City</h3>
          <p className="text-[#60687a] text-xs">{route.gateway}</p>
          <p className="text-[#f47c20] font-bold text-lg mt-1">{selectedCity?.flight}</p>
          <p className="text-[#60687a] text-xs">flight from {selectedCity?.label}</p>
        </div>

        <div className="bg-[#fffbf3] border border-[#e8dcc8] rounded-xl p-4">
          <h3 className="font-bold text-[#081847] text-sm mb-2">Total Circuit</h3>
          <p className="text-[#f47c20] font-bold text-lg">{route.totalDistance}</p>
          <p className="text-[#60687a] text-xs">{route.drivingTime} driving</p>
        </div>

        <div className="bg-[#fffbf3] border border-[#e8dcc8] rounded-xl p-4">
          <h3 className="font-bold text-[#081847] text-sm mb-2">Difficulty Level</h3>
          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${getDifficultyColor(route.difficulty)}`}>
            {route.difficulty}
          </span>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Left Column - Route Details */}
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-[#081847] mb-3">Route Characteristics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-[#e8dcc8]">
                <span className="text-[#60687a] text-sm">Altitude Range</span>
                <span className="text-[#081847] font-medium text-sm">{route.altitude.min} - {route.altitude.max}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#e8dcc8]">
                <span className="text-[#60687a] text-sm">Road Condition</span>
                <span className="text-[#081847] font-medium text-sm">{route.roadCondition}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#e8dcc8]">
                <span className="text-[#60687a] text-sm">Walking Required</span>
                <span className="text-[#081847] font-medium text-sm">{route.walkingRequired}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#e8dcc8]">
                <span className="text-[#60687a] text-sm">Buffer Days</span>
                <span className="text-[#081847] font-medium text-sm">{route.bufferDays} days</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-[#60687a] text-sm">Senior Friendly</span>
                <span className={`px-2 py-1 rounded text-xs font-bold ${getSeniorFriendlyColor(route.seniorFriendly)}`}>
                  {route.seniorFriendly}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#081847] mb-3">Best Travel Months</h3>
            <div className="flex flex-wrap gap-2">
              {route.bestMonths.map((month) => (
                <span key={month} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                  {month}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Pros & Cons */}
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-[#081847] mb-3">Route Highlights</h3>
            <ul className="space-y-2">
              {route.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="text-[#60687a] text-sm">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-[#081847] mb-3">Challenges to Consider</h3>
            <ul className="space-y-2">
              {route.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">!</span>
                  <span className="text-[#60687a] text-sm">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#e8dcc8]">
        <a
          href={`https://wa.me/918884459994?text=I'd like route details for ${route.name} starting from ${selectedCity?.label}. Please share travel options and current availability.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-3 px-6 rounded-full text-white font-semibold"
          style={{ background: 'linear-gradient(135deg, #f47c20, #c4522a)' }}
        >
          Get Detailed Route Plan
        </a>
        <button
          onClick={() => {
            setSelectedRoute('char-dham-yatra')
            setStartingCity('bengaluru')
          }}
          className="flex-1 text-center py-3 px-6 rounded-full border border-[#e8dcc8] text-[#081847] font-semibold hover:border-[#f47c20] transition-colors"
        >
          Reset Selection
        </button>
      </div>

      <div className="mt-6 bg-[#fff3ec] border border-[#f47c20]/30 rounded-xl p-4">
        <p className="text-[#c4522a] text-sm font-medium mb-2">💡 Planning Tip</p>
        <p className="text-[#60687a] text-xs leading-relaxed">
          Route comfort depends on your travel group's fitness level, weather conditions, and available time. 
          Consider booking helicopter services for high-altitude temples if you have mobility concerns.
        </p>
      </div>
    </div>
  )
}