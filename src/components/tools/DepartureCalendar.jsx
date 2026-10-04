import React, { useState } from 'react';
import { Calendar, Clock, Users, MapPin, Star, Filter } from 'lucide-react';

const DepartureCalendar = () => {
  const [selectedMonth, setSelectedMonth] = useState('2026-10');
  const [selectedTrip, setSelectedTrip] = useState('all');
  const [selectedDate, setSelectedDate] = useState(null);

  const departures = [
    {
      id: 1,
      date: '2026-10-05',
      trip: 'Char Dham Yatra',
      duration: '12 Days',
      seats: 24,
      available: 18,
      price: 45000,
      pickup: 'Mumbai, Pune, Nashik',
      rating: 4.8,
      features: ['Helicopter Service', 'Luxury Hotels', 'Medical Support']
    },
    {
      id: 2,
      date: '2026-10-12',
      trip: 'Char Dham Yatra',
      duration: '10 Days',
      seats: 30,
      available: 8,
      price: 38000,
      pickup: 'Mumbai, Pune',
      rating: 4.7,
      features: ['AC Transport', 'Deluxe Hotels', 'Group Leader']
    },
    {
      id: 3,
      date: '2026-10-18',
      trip: 'Gujarat Pilgrimage',
      duration: '8 Days',
      seats: 35,
      available: 22,
      price: 28000,
      pickup: 'Mumbai, Surat, Vadodara',
      rating: 4.9,
      features: ['Temple Guide', 'Traditional Meals', 'Cultural Shows']
    },
    {
      id: 4,
      date: '2026-10-25',
      trip: 'Nepal Yatra',
      duration: '7 Days',
      seats: 20,
      available: 5,
      price: 55000,
      pickup: 'Mumbai, Delhi',
      rating: 4.6,
      features: ['Flight Included', 'Pashupatinath VIP', 'Muktinath Helicopter']
    },
    {
      id: 5,
      date: '2026-11-02',
      trip: 'Char Dham Yatra',
      duration: '12 Days',
      seats: 28,
      available: 15,
      price: 42000,
      pickup: 'Mumbai, Pune, Aurangabad',
      rating: 4.8,
      features: ['Premium Hotels', 'Medical Team', 'Oxygen Support']
    },
    {
      id: 6,
      date: '2026-11-09',
      trip: 'Gujarat Pilgrimage',
      duration: '9 Days',
      seats: 32,
      available: 28,
      price: 32000,
      pickup: 'Mumbai, Ahmedabad, Rajkot',
      rating: 4.7,
      features: ['Dwarka Bet Dwarka', 'Somnath Aarti', 'Gujarati Cuisine']
    },
    {
      id: 7,
      date: '2026-11-16',
      trip: 'Nepal Yatra',
      duration: '6 Days',
      seats: 18,
      available: 12,
      price: 48000,
      pickup: 'Mumbai',
      rating: 4.5,
      features: ['Budget Friendly', 'Group Travel', 'Temple Tours']
    },
    {
      id: 8,
      date: '2026-11-23',
      trip: 'Char Dham Yatra',
      duration: '14 Days',
      seats: 25,
      available: 7,
      price: 52000,
      pickup: 'Mumbai, Pune, Nashik, Kolhapur',
      rating: 4.9,
      features: ['Extended Tour', 'Luxury Experience', 'Helicopter Rides']
    }
  ];

  const months = [
    { value: '2026-10', label: 'October 2026' },
    { value: '2026-11', label: 'November 2026' },
    { value: '2026-12', label: 'December 2026' },
    { value: '2027-01', label: 'January 2027' },
    { value: '2027-02', label: 'February 2027' },
    { value: '2027-03', label: 'March 2027' }
  ];

  const tripTypes = [
    { value: 'all', label: 'All Trips' },
    { value: 'Char Dham Yatra', label: 'Char Dham Yatra' },
    { value: 'Gujarat Pilgrimage', label: 'Gujarat Pilgrimage' },
    { value: 'Nepal Yatra', label: 'Nepal Yatra' }
  ];

  const filteredDepartures = departures.filter(departure => {
    const departureMonth = departure.date.substring(0, 7);
    const monthMatch = selectedMonth === 'all' || departureMonth === selectedMonth;
    const tripMatch = selectedTrip === 'all' || departure.trip === selectedTrip;
    return monthMatch && tripMatch;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' }),
      weekday: date.toLocaleDateString('en-US', { weekday: 'short' })
    };
  };

  const getAvailabilityColor = (available, total) => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return 'text-green-500 bg-green-50';
    if (percentage > 20) return 'text-yellow-500 bg-yellow-50';
    return 'text-red-500 bg-red-50';
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8 text-center">
        <Calendar className="w-16 h-16 text-blue-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Departure Calendar</h2>
        <p className="text-gray-600">Find and book your preferred departure dates</p>
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3 flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Select Month:
          </label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {months.map(month => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3 flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Trip Type:
          </label>
          <select
            value={selectedTrip}
            onChange={(e) => setSelectedTrip(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {tripTypes.map(trip => (
              <option key={trip.value} value={trip.value}>
                {trip.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Departures Grid */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDepartures.map((departure) => {
          const dateInfo = formatDate(departure.date);
          const availabilityColor = getAvailabilityColor(departure.available, departure.seats);
          
          return (
            <div
              key={departure.id}
              className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Date Header */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{dateInfo.day}</div>
                    <div className="text-sm">{dateInfo.month}</div>
                    <div className="text-xs opacity-90">{dateInfo.weekday}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold">{departure.trip}</div>
                    <div className="text-sm opacity-90 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {departure.duration}
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                {/* Rating and Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-semibold">{departure.rating}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">₹{departure.price.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">per person</div>
                  </div>
                </div>

                {/* Availability */}
                <div className={`p-3 rounded-lg ${availabilityColor}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      <span className="font-semibold">Available Seats</span>
                    </div>
                    <span className="text-lg font-bold">
                      {departure.available}/{departure.seats}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-current h-2 rounded-full transition-all"
                      style={{ width: `${(departure.available / departure.seats) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Pickup Points */}
                <div className="space-y-2">
                  <div className="flex items-center text-gray-700">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="font-semibold">Pickup Points:</span>
                  </div>
                  <div className="text-sm text-gray-600 ml-6">
                    {departure.pickup}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <div className="font-semibold text-gray-700">Key Features:</div>
                  <div className="flex flex-wrap gap-1">
                    {departure.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setSelectedDate(departure)}
                    className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-sm"
                  >
                    View Details
                  </button>
                  <button
                    className={`flex-1 px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                      departure.available > 0
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={departure.available === 0}
                  >
                    {departure.available > 0 ? 'Book Now' : 'Sold Out'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* No Results */}
      {filteredDepartures.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-500 mb-2">No departures found</h3>
          <p className="text-gray-400">Try adjusting your filters to see more options</p>
        </div>
      )}

      {/* Selected Date Modal Placeholder */}
      {selectedDate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">{selectedDate.trip}</h3>
            <p className="text-gray-600 mb-4">
              Departure: {formatDate(selectedDate.date).day} {formatDate(selectedDate.date).month}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedDate(null)}
                className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
              >
                Close
              </button>
              <button className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                Book This Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepartureCalendar;