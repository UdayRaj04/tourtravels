import React, { useState } from 'react';
import { Cloud, Thermometer, Wind, Eye, AlertTriangle, Shield, Calendar } from 'lucide-react';

const WeatherSafety = () => {
  const [selectedDestination, setSelectedDestination] = useState('chardham');
  const [selectedMonth, setSelectedMonth] = useState('10');
  const [showDetails, setShowDetails] = useState(null);

  const weatherData = {
    chardham: {
      name: "Char Dham Region (Uttarakhand)",
      altitude: "1000m - 3600m",
      months: {
        '4': { // April
          temp: { min: 10, max: 20 },
          conditions: 'Pleasant, Clear',
          rainfall: 'Low (20mm)',
          risk: 'Low',
          safety: 'Excellent for travel',
          clothing: 'Light warm clothes',
          precautions: ['Carry light jacket for evenings', 'Good time for senior citizens'],
          roadStatus: 'Most roads open, some may have occasional landslides',
          visibility: 'Excellent',
          crowdLevel: 'Moderate',
          recommendation: 'Highly Recommended'
        },
        '5': { // May
          temp: { min: 15, max: 25 },
          conditions: 'Warm, Generally Clear',
          rainfall: 'Low (30mm)',
          risk: 'Low',
          safety: 'Good for travel',
          clothing: 'Light summer clothes with warm layer',
          precautions: ['Carry sun protection', 'Stay hydrated'],
          roadStatus: 'All roads open and in good condition',
          visibility: 'Good',
          crowdLevel: 'High',
          recommendation: 'Recommended'
        },
        '6': { // June
          temp: { min: 18, max: 28 },
          conditions: 'Pre-monsoon, Occasional rain',
          rainfall: 'Moderate (80mm)',
          risk: 'Medium',
          safety: 'Moderate - Watch weather updates',
          clothing: 'Light clothes with rain gear',
          precautions: ['Monitor weather forecasts', 'Avoid if heavy rain predicted'],
          roadStatus: 'Good but can get slippery during rain',
          visibility: 'Moderate',
          crowdLevel: 'Low',
          recommendation: 'Cautiously Recommended'
        },
        '9': { // September
          temp: { min: 12, max: 22 },
          conditions: 'Post-monsoon, Pleasant',
          rainfall: 'Moderate (60mm)',
          risk: 'Medium',
          safety: 'Good with precautions',
          clothing: 'Layered clothing, rain protection',
          precautions: ['Roads may still be affected by monsoon damage', 'Check road conditions'],
          roadStatus: 'Most roads open, some repair work ongoing',
          visibility: 'Good',
          crowdLevel: 'Low',
          recommendation: 'Recommended with caution'
        },
        '10': { // October
          temp: { min: 8, max: 18 },
          conditions: 'Clear, Crisp, Excellent visibility',
          rainfall: 'Very Low (10mm)',
          risk: 'Very Low',
          safety: 'Excellent for all age groups',
          clothing: 'Warm clothes, layers recommended',
          precautions: ['Perfect weather but can be cold at night', 'Ideal for photography'],
          roadStatus: 'Excellent condition',
          visibility: 'Excellent - Clear mountain views',
          crowdLevel: 'Very High',
          recommendation: 'Peak Season - Book Early'
        },
        '11': { // November
          temp: { min: 5, max: 15 },
          conditions: 'Cold but clear',
          rainfall: 'Very Low (5mm)',
          risk: 'Low-Medium',
          safety: 'Good but cold weather precautions needed',
          clothing: 'Heavy warm clothes, thermals',
          precautions: ['Very cold mornings and nights', 'Risk of altitude sickness'],
          roadStatus: 'Good but may have frost in early morning',
          visibility: 'Excellent',
          crowdLevel: 'High',
          recommendation: 'Good for experienced travelers'
        }
      }
    },
    gujarat: {
      name: "Gujarat (Dwarka, Somnath region)",
      altitude: "Sea level - 500m",
      months: {
        '10': {
          temp: { min: 18, max: 32 },
          conditions: 'Pleasant, Post-monsoon freshness',
          rainfall: 'Very Low (5mm)',
          risk: 'Very Low',
          safety: 'Excellent for all travelers',
          clothing: 'Light cotton clothes',
          precautions: ['Perfect weather for sightseeing', 'Carry light jacket for evenings'],
          roadStatus: 'Excellent condition',
          visibility: 'Excellent',
          crowdLevel: 'High',
          recommendation: 'Peak Season - Highly Recommended'
        },
        '11': {
          temp: { min: 15, max: 30 },
          conditions: 'Ideal weather, Clear skies',
          rainfall: 'None (0mm)',
          risk: 'Very Low',
          safety: 'Perfect for all age groups',
          clothing: 'Light clothes with warm layer for evening',
          precautions: ['Best time to visit', 'Excellent for senior citizens'],
          roadStatus: 'Excellent',
          visibility: 'Perfect',
          crowdLevel: 'Very High',
          recommendation: 'Best Time - Book Well in Advance'
        },
        '12': {
          temp: { min: 12, max: 28 },
          conditions: 'Cool and pleasant',
          rainfall: 'None (0mm)',
          risk: 'Very Low',
          safety: 'Excellent',
          clothing: 'Light woolen clothes',
          precautions: ['Cool mornings and evenings', 'Perfect for temple visits'],
          roadStatus: 'Excellent',
          visibility: 'Perfect',
          crowdLevel: 'Very High',
          recommendation: 'Peak Tourist Season'
        },
        '1': {
          temp: { min: 10, max: 25 },
          conditions: 'Cool, Dry, Pleasant',
          rainfall: 'None (0mm)',
          risk: 'Very Low',
          safety: 'Excellent for all',
          clothing: 'Light woolen clothes',
          precautions: ['Chilly mornings', 'Perfect weather overall'],
          roadStatus: 'Excellent',
          visibility: 'Perfect',
          crowdLevel: 'Peak',
          recommendation: 'Prime Season'
        },
        '3': {
          temp: { min: 18, max: 35 },
          conditions: 'Warm, Getting hot',
          rainfall: 'Very Low (2mm)',
          risk: 'Low',
          safety: 'Good but getting warm',
          clothing: 'Light summer clothes, sun protection',
          precautions: ['Carry sun protection', 'Avoid midday sun exposure'],
          roadStatus: 'Excellent',
          visibility: 'Good',
          crowdLevel: 'Moderate',
          recommendation: 'Good but prepare for heat'
        },
        '4': {
          temp: { min: 23, max: 40 },
          conditions: 'Hot, Dry',
          rainfall: 'None (0mm)',
          risk: 'Medium',
          safety: 'Requires heat precautions',
          clothing: 'Light breathable clothes, wide hat',
          precautions: ['Very hot midday', 'Plan temple visits for early morning/evening'],
          roadStatus: 'Excellent but hot',
          visibility: 'Good but hazy due to heat',
          crowdLevel: 'Low',
          recommendation: 'Not ideal but manageable'
        }
      }
    },
    nepal: {
      name: "Nepal (Kathmandu, Muktinath region)",
      altitude: "1300m - 3800m",
      months: {
        '10': {
          temp: { min: 10, max: 22 },
          conditions: 'Clear skies, Excellent visibility',
          rainfall: 'Low (20mm)',
          risk: 'Very Low',
          safety: 'Perfect for all travelers',
          clothing: 'Layered clothing',
          precautions: ['Mountain views are spectacular', 'Book accommodations early'],
          roadStatus: 'Good, post-monsoon repairs completed',
          visibility: 'Outstanding - Perfect for Himalayan views',
          crowdLevel: 'Very High',
          recommendation: 'Peak Season - Outstanding'
        },
        '11': {
          temp: { min: 6, max: 20 },
          conditions: 'Cold but crystal clear',
          rainfall: 'Very Low (8mm)',
          risk: 'Low',
          safety: 'Good with warm clothing',
          clothing: 'Warm clothes, thermal layer',
          precautions: ['Cold mornings and nights', 'Altitude acclimatization needed'],
          roadStatus: 'Good',
          visibility: 'Exceptional',
          crowdLevel: 'High',
          recommendation: 'Excellent for experienced travelers'
        },
        '3': {
          temp: { min: 8, max: 23 },
          conditions: 'Spring season, Pleasant',
          rainfall: 'Low (25mm)',
          risk: 'Low',
          safety: 'Good for travel',
          clothing: 'Spring clothes with warm layer',
          precautions: ['Occasional spring showers', 'Rhododendrons in bloom'],
          roadStatus: 'Good',
          visibility: 'Good',
          crowdLevel: 'Moderate',
          recommendation: 'Good alternative to peak season'
        }
      }
    }
  };

  const destinations = [
    { value: 'chardham', label: 'Char Dham (Uttarakhand)' },
    { value: 'gujarat', label: 'Gujarat Pilgrimage' },
    { value: 'nepal', label: 'Nepal Yatra' }
  ];

  const months = [
    { value: '1', label: 'January' },
    { value: '2', label: 'February' },
    { value: '3', label: 'March' },
    { value: '4', label: 'April' },
    { value: '5', label: 'May' },
    { value: '6', label: 'June' },
    { value: '9', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' }
  ];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Very Low': return 'text-green-700 bg-green-100 border-green-300';
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
      case 'Low-Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Medium': return 'text-yellow-700 bg-yellow-100 border-yellow-300';
      case 'High': return 'text-red-600 bg-red-100 border-red-300';
      default: return 'text-gray-600 bg-gray-100 border-gray-300';
    }
  };

  const getRecommendationColor = (recommendation) => {
    if (recommendation.includes('Highly Recommended') || recommendation.includes('Outstanding') || recommendation.includes('Peak Season')) {
      return 'text-green-700 bg-green-100';
    }
    if (recommendation.includes('Recommended')) {
      return 'text-blue-700 bg-blue-100';
    }
    if (recommendation.includes('Cautiously') || recommendation.includes('caution')) {
      return 'text-yellow-700 bg-yellow-100';
    }
    return 'text-gray-700 bg-gray-100';
  };

  const currentDestination = weatherData[selectedDestination];
  const currentWeather = currentDestination?.months[selectedMonth];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8 text-center">
        <Cloud className="w-16 h-16 text-blue-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Weather & Safety Guide</h2>
        <p className="text-gray-600">Get detailed weather information and safety recommendations for your pilgrimage</p>
      </div>

      {/* Selection Controls */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Select Destination:
          </label>
          <select
            value={selectedDestination}
            onChange={(e) => setSelectedDestination(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {destinations.map(dest => (
              <option key={dest.value} value={dest.value}>
                {dest.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Select Month:
          </label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {months.filter(month => currentDestination?.months[month.value]).map(month => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {currentWeather && (
        <div className="space-y-6">
          {/* Header Info */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-2">{currentDestination.name}</h3>
            <div className="flex items-center text-blue-100">
              <Calendar className="w-5 h-5 mr-2" />
              <span className="text-lg">{months.find(m => m.value === selectedMonth)?.label} Weather Forecast</span>
            </div>
            <p className="text-blue-100 text-sm mt-2">Altitude: {currentDestination.altitude}</p>
          </div>

          {/* Weather Overview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <div className="flex items-center mb-2">
                <Thermometer className="w-6 h-6 text-red-500 mr-2" />
                <span className="font-semibold text-red-700">Temperature</span>
              </div>
              <div className="text-2xl font-bold text-red-600">
                {currentWeather.temp.min}°C - {currentWeather.temp.max}°C
              </div>
              <p className="text-red-600 text-sm">{currentWeather.conditions}</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center mb-2">
                <Cloud className="w-6 h-6 text-blue-500 mr-2" />
                <span className="font-semibold text-blue-700">Rainfall</span>
              </div>
              <div className="text-xl font-bold text-blue-600">
                {currentWeather.rainfall}
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center mb-2">
                <Eye className="w-6 h-6 text-green-500 mr-2" />
                <span className="font-semibold text-green-700">Visibility</span>
              </div>
              <div className="text-xl font-bold text-green-600">
                {currentWeather.visibility}
              </div>
            </div>

            <div className={`p-4 rounded-lg border ${getRiskColor(currentWeather.risk)}`}>
              <div className="flex items-center mb-2">
                <Shield className="w-6 h-6 mr-2" />
                <span className="font-semibold">Risk Level</span>
              </div>
              <div className="text-xl font-bold">
                {currentWeather.risk}
              </div>
            </div>
          </div>

          {/* Safety Assessment */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Shield className="w-6 h-6 text-blue-500 mr-2" />
              Safety Assessment
            </h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className={`p-4 rounded-lg border mb-4 ${getRecommendationColor(currentWeather.recommendation)}`}>
                  <h5 className="font-semibold mb-2">Travel Recommendation:</h5>
                  <p className="text-lg font-bold">{currentWeather.recommendation}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="font-semibold text-gray-700">Overall Safety:</span>
                    <p className="text-gray-600">{currentWeather.safety}</p>
                  </div>
                  
                  <div>
                    <span className="font-semibold text-gray-700">Road Conditions:</span>
                    <p className="text-gray-600">{currentWeather.roadStatus}</p>
                  </div>
                  
                  <div>
                    <span className="font-semibold text-gray-700">Crowd Level:</span>
                    <p className="text-gray-600">{currentWeather.crowdLevel}</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <h5 className="font-semibold text-gray-700 mb-2">Recommended Clothing:</h5>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{currentWeather.clothing}</p>
                </div>

                <div>
                  <h5 className="font-semibold text-gray-700 mb-2">Safety Precautions:</h5>
                  <ul className="space-y-1">
                    {currentWeather.precautions.map((precaution, index) => (
                      <li key={index} className="flex items-start text-gray-600 text-sm">
                        <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                        {precaution}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Comparison */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h4 className="text-xl font-bold text-gray-800 mb-4">Other Available Months</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(currentDestination.months).map(([monthKey, data]) => (
                <div
                  key={monthKey}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    monthKey === selectedMonth
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedMonth(monthKey)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-800">
                      {months.find(m => m.value === monthKey)?.label}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs ${getRiskColor(data.risk).replace('border-', 'border ')}`}>
                      {data.risk}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>{data.temp.min}°C - {data.temp.max}°C</p>
                    <p className="truncate">{data.recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Information */}
          <div className="bg-red-50 p-6 rounded-xl border border-red-200">
            <h4 className="text-xl font-bold text-red-800 mb-3 flex items-center">
              <AlertTriangle className="w-6 h-6 mr-2" />
              Emergency Weather Guidelines
            </h4>
            <div className="grid md:grid-cols-2 gap-4 text-red-700 text-sm">
              <ul className="space-y-2">
                <li>• Always check latest weather forecast before departure</li>
                <li>• Carry emergency contact numbers of local authorities</li>
                <li>• Have alternative accommodation bookings ready</li>
                <li>• Keep extra food and water supplies</li>
              </ul>
              <ul className="space-y-2">
                <li>• Follow local authority advisories strictly</li>
                <li>• Avoid travel during severe weather warnings</li>
                <li>• Inform family about your exact itinerary</li>
                <li>• Carry basic first aid and emergency medicines</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherSafety;