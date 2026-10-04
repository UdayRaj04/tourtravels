import React, { useState } from 'react';
import { Clock, MapPin, Star, Calendar, Users, Plane } from 'lucide-react';

const ItineraryDuration = () => {
  const [preferences, setPreferences] = useState({
    destination: 'chardham',
    travelStyle: 'moderate',
    groupType: 'family',
    budget: 'standard',
    timeAvailable: '7-10'
  });

  const [recommendations, setRecommendations] = useState([]);

  const destinationOptions = [
    { value: 'chardham', label: 'Char Dham Yatra' },
    { value: 'gujarat', label: 'Gujarat Pilgrimage' },
    { value: 'nepal', label: 'Nepal Yatra' },
    { value: 'south_india', label: 'South India Temples' },
    { value: 'rajasthan', label: 'Rajasthan Pilgrimage' }
  ];

  const travelStyleOptions = [
    { value: 'relaxed', label: 'Relaxed - Plenty of rest time' },
    { value: 'moderate', label: 'Moderate - Balanced pace' },
    { value: 'active', label: 'Active - Full itinerary' }
  ];

  const groupTypeOptions = [
    { value: 'solo', label: 'Solo Traveler' },
    { value: 'couple', label: 'Couple' },
    { value: 'family', label: 'Family with Kids' },
    { value: 'senior', label: 'Senior Citizens Group' },
    { value: 'friends', label: 'Friends Group' }
  ];

  const budgetOptions = [
    { value: 'budget', label: 'Budget - Basic comfort' },
    { value: 'standard', label: 'Standard - Good comfort' },
    { value: 'premium', label: 'Premium - Luxury experience' }
  ];

  const timeOptions = [
    { value: '3-5', label: '3-5 Days' },
    { value: '6-8', label: '6-8 Days' },
    { value: '7-10', label: '7-10 Days' },
    { value: '10-14', label: '10-14 Days' },
    { value: '15+', label: '15+ Days' }
  ];

  const itineraryDatabase = {
    chardham: {
      '3-5': [],
      '6-8': [
        {
          title: 'Express Char Dham - 6 Days',
          duration: '6 Days / 5 Nights',
          suitability: ['active'],
          highlights: ['All 4 Dhams', 'Helicopter service for 2 dhams', 'Quick temple visits'],
          price: { budget: 35000, standard: 45000, premium: 65000 },
          rating: 4.2,
          difficulty: 'High',
          bestFor: 'Time-constrained but physically fit travelers'
        }
      ],
      '7-10': [
        {
          title: 'Classic Char Dham Yatra - 10 Days',
          duration: '10 Days / 9 Nights',
          suitability: ['moderate', 'active'],
          highlights: ['All 4 Dhams by road', 'Comfortable pace', 'Sightseeing included'],
          price: { budget: 38000, standard: 48000, premium: 68000 },
          rating: 4.7,
          difficulty: 'Medium',
          bestFor: 'Most pilgrims seeking balanced experience'
        },
        {
          title: 'Comfortable Char Dham - 9 Days',
          duration: '9 Days / 8 Nights',
          suitability: ['relaxed', 'moderate'],
          highlights: ['Senior citizen friendly', 'Medical support', 'Rest days included'],
          price: { budget: 42000, standard: 52000, premium: 75000 },
          rating: 4.8,
          difficulty: 'Low-Medium',
          bestFor: 'Senior citizens and families'
        }
      ],
      '10-14': [
        {
          title: 'Complete Char Dham with Rishikesh - 12 Days',
          duration: '12 Days / 11 Nights',
          suitability: ['moderate', 'active', 'relaxed'],
          highlights: ['All 4 Dhams', 'Rishikesh exploration', 'Ganga Aarti', 'Adventure activities'],
          price: { budget: 45000, standard: 58000, premium: 85000 },
          rating: 4.9,
          difficulty: 'Medium',
          bestFor: 'Complete spiritual and cultural experience'
        },
        {
          title: 'Luxury Char Dham Experience - 14 Days',
          duration: '14 Days / 13 Nights',
          suitability: ['relaxed'],
          highlights: ['Luxury accommodations', 'Helicopter services', 'Private guides', 'Spa treatments'],
          price: { budget: 0, standard: 75000, premium: 120000 },
          rating: 4.9,
          difficulty: 'Low',
          bestFor: 'Luxury seekers and VIP experience'
        }
      ],
      '15+': [
        {
          title: 'Extended Uttarakhand Pilgrimage - 18 Days',
          duration: '18 Days / 17 Nights',
          suitability: ['relaxed', 'moderate'],
          highlights: ['Char Dham + Hemkund Sahib', 'Valley of Flowers', 'Extended Rishikesh stay'],
          price: { budget: 55000, standard: 72000, premium: 110000 },
          rating: 4.8,
          difficulty: 'Medium-High',
          bestFor: 'Adventure and nature lovers'
        }
      ]
    },
    gujarat: {
      '3-5': [
        {
          title: 'Gujarat Highlights - 4 Days',
          duration: '4 Days / 3 Nights',
          suitability: ['active'],
          highlights: ['Dwarka', 'Somnath', 'Quick temple visits'],
          price: { budget: 18000, standard: 25000, premium: 38000 },
          rating: 4.3,
          difficulty: 'Medium',
          bestFor: 'Quick weekend pilgrimage'
        }
      ],
      '6-8': [
        {
          title: 'Classic Gujarat Pilgrimage - 7 Days',
          duration: '7 Days / 6 Nights',
          suitability: ['moderate', 'active'],
          highlights: ['Dwarka', 'Somnath', 'Bet Dwarka', 'Nageshwar', 'Cultural shows'],
          price: { budget: 25000, standard: 35000, premium: 52000 },
          rating: 4.6,
          difficulty: 'Medium',
          bestFor: 'Most Gujarat pilgrims'
        }
      ],
      '7-10': [
        {
          title: 'Complete Gujarat & Rajasthan - 9 Days',
          duration: '9 Days / 8 Nights',
          suitability: ['moderate', 'relaxed'],
          highlights: ['All major Gujarat temples', 'Rajasthan temples', 'Cultural experiences'],
          price: { budget: 32000, standard: 42000, premium: 65000 },
          rating: 4.7,
          difficulty: 'Medium',
          bestFor: 'Comprehensive western India pilgrimage'
        }
      ]
    },
    nepal: {
      '3-5': [
        {
          title: 'Nepal Express - 4 Days',
          duration: '4 Days / 3 Nights',
          suitability: ['active'],
          highlights: ['Pashupatinath', 'Muktinath by helicopter', 'Quick temple visits'],
          price: { budget: 35000, standard: 45000, premium: 65000 },
          rating: 4.4,
          difficulty: 'Medium',
          bestFor: 'Time-constrained travelers'
        }
      ],
      '6-8': [
        {
          title: 'Nepal Pilgrimage Classic - 6 Days',
          duration: '6 Days / 5 Nights',
          suitability: ['moderate', 'active'],
          highlights: ['Pashupatinath', 'Muktinath', 'Janakpur', 'Cultural sightseeing'],
          price: { budget: 42000, standard: 55000, premium: 78000 },
          rating: 4.6,
          difficulty: 'Medium',
          bestFor: 'Complete Nepal pilgrimage experience'
        }
      ]
    }
  };

  const generateRecommendations = () => {
    const { destination, travelStyle, groupType, budget, timeAvailable } = preferences;
    const availableItineraries = itineraryDatabase[destination]?.[timeAvailable] || [];
    
    const filtered = availableItineraries.filter(itinerary => {
      return itinerary.suitability.includes(travelStyle) && 
             itinerary.price[budget] > 0;
    });

    setRecommendations(filtered);
  };

  React.useEffect(() => {
    generateRecommendations();
  }, [preferences]);

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Low': return 'text-green-600 bg-green-100';
      case 'Low-Medium': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Medium-High': return 'text-orange-600 bg-orange-100';
      case 'High': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8 text-center">
        <Clock className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Itinerary Duration Planner</h2>
        <p className="text-gray-600">Find the perfect trip duration based on your preferences</p>
      </div>

      {/* Preference Form */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3 flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            Destination:
          </label>
          <select
            value={preferences.destination}
            onChange={(e) => handlePreferenceChange('destination', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {destinationOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Available Time:
          </label>
          <select
            value={preferences.timeAvailable}
            onChange={(e) => handlePreferenceChange('timeAvailable', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {timeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3 flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Travel Style:
          </label>
          <select
            value={preferences.travelStyle}
            onChange={(e) => handlePreferenceChange('travelStyle', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {travelStyleOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3 flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Group Type:
          </label>
          <select
            value={preferences.groupType}
            onChange={(e) => handlePreferenceChange('groupType', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {groupTypeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Budget Level:
          </label>
          <select
            value={preferences.budget}
            onChange={(e) => handlePreferenceChange('budget', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {budgetOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Recommended Itineraries ({recommendations.length} found)
        </h3>

        {recommendations.length > 0 ? (
          <div className="grid lg:grid-cols-2 gap-6">
            {recommendations.map((itinerary, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{itinerary.title}</h4>
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {itinerary.duration}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm font-semibold">{itinerary.rating}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(itinerary.difficulty)}`}>
                      {itinerary.difficulty} Difficulty
                    </div>
                  </div>

                  <div className="mb-4">
                    <h5 className="font-semibold text-gray-700 mb-2">Highlights:</h5>
                    <ul className="text-gray-600 text-sm space-y-1">
                      {itinerary.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">Price per person:</span>
                      <span className="text-2xl font-bold text-indigo-600">
                        ₹{itinerary.price[preferences.budget].toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 italic">
                      <span className="font-semibold">Best for:</span> {itinerary.bestFor}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-indigo-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-600 transition-colors">
                      View Detailed Itinerary
                    </button>
                    <button className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors">
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-600 mb-2">No matching itineraries found</h4>
            <p className="text-gray-500 mb-4">Try adjusting your preferences or contact our travel experts for custom options</p>
            <button className="bg-indigo-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-600 transition-colors">
              Contact Travel Expert
            </button>
          </div>
        )}
      </div>

      {/* Planning Tips */}
      <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
        <h4 className="text-lg font-semibold text-blue-800 mb-3">Duration Planning Tips:</h4>
        <div className="grid md:grid-cols-2 gap-4 text-blue-700 text-sm">
          <ul className="space-y-2">
            <li>• <span className="font-semibold">3-5 Days:</span> Perfect for weekend getaways and express visits</li>
            <li>• <span className="font-semibold">6-8 Days:</span> Ideal for covering main destinations comfortably</li>
            <li>• <span className="font-semibold">9-12 Days:</span> Best for comprehensive pilgrimage experience</li>
          </ul>
          <ul className="space-y-2">
            <li>• <span className="font-semibold">13+ Days:</span> Allows for extended exploration and rest</li>
            <li>• <span className="font-semibold">Senior Citizens:</span> Add 2-3 extra days for comfortable pace</li>
            <li>• <span className="font-semibold">First-time visitors:</span> Choose longer durations for better experience</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ItineraryDuration;