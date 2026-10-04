import React, { useState } from 'react';
import { Calculator, IndianRupee, PieChart, Download, Plus, Minus } from 'lucide-react';

const BudgetPlanner = () => {
  const [selectedTrip, setSelectedTrip] = useState('chardham');
  const [groupSize, setGroupSize] = useState(2);
  const [comfort, setComfort] = useState('standard');
  const [duration, setDuration] = useState(12);
  const [customExpenses, setCustomExpenses] = useState([]);

  const baseCosts = {
    chardham: {
      title: "Char Dham Yatra Budget",
      transport: { economy: 15000, standard: 25000, premium: 40000 },
      accommodation: { economy: 8000, standard: 15000, premium: 30000 },
      meals: { economy: 6000, standard: 10000, premium: 18000 },
      registration: { economy: 500, standard: 500, premium: 500 },
      guide: { economy: 0, standard: 3000, premium: 5000 },
      insurance: { economy: 1000, standard: 1500, premium: 2500 },
      miscellaneous: { economy: 3000, standard: 5000, premium: 8000 }
    },
    gujarat: {
      title: "Gujarat Pilgrimage Budget",
      transport: { economy: 12000, standard: 20000, premium: 35000 },
      accommodation: { economy: 6000, standard: 12000, premium: 25000 },
      meals: { economy: 5000, standard: 8000, premium: 15000 },
      registration: { economy: 200, standard: 200, premium: 200 },
      guide: { economy: 0, standard: 2500, premium: 4000 },
      insurance: { economy: 800, standard: 1200, premium: 2000 },
      miscellaneous: { economy: 2500, standard: 4000, premium: 7000 }
    },
    nepal: {
      title: "Nepal Yatra Budget",
      transport: { economy: 20000, standard: 35000, premium: 60000 },
      accommodation: { economy: 10000, standard: 18000, premium: 35000 },
      meals: { economy: 7000, standard: 12000, premium: 20000 },
      registration: { economy: 2000, standard: 2000, premium: 2000 },
      guide: { economy: 0, standard: 4000, premium: 7000 },
      insurance: { economy: 1500, standard: 2500, premium: 4000 },
      miscellaneous: { economy: 4000, standard: 6000, premium: 10000 }
    }
  };

  const addCustomExpense = () => {
    setCustomExpenses([...customExpenses, { name: '', amount: 0 }]);
  };

  const removeCustomExpense = (index) => {
    setCustomExpenses(customExpenses.filter((_, i) => i !== index));
  };

  const updateCustomExpense = (index, field, value) => {
    const updated = [...customExpenses];
    updated[index] = { ...updated[index], [field]: value };
    setCustomExpenses(updated);
  };

  const calculateTotal = () => {
    const costs = baseCosts[selectedTrip];
    let total = 0;
    
    Object.keys(costs).forEach(category => {
      if (category !== 'title') {
        total += costs[category][comfort] * groupSize;
      }
    });

    const customTotal = customExpenses.reduce((sum, expense) => sum + (expense.amount || 0), 0);
    return total + customTotal;
  };

  const getCategoryTotal = (category) => {
    const costs = baseCosts[selectedTrip];
    return costs[category][comfort] * groupSize;
  };

  const getPerPersonCost = () => {
    return Math.round(calculateTotal() / groupSize);
  };

  const currentTrip = baseCosts[selectedTrip];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8 text-center">
        <Calculator className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Budget Planner</h2>
        <p className="text-gray-600">Plan your pilgrimage budget with detailed cost breakdown</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Trip Selection */}
        <div className="space-y-4">
          <label className="block text-lg font-semibold text-gray-700">
            Select Trip:
          </label>
          <select
            value={selectedTrip}
            onChange={(e) => setSelectedTrip(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            {Object.entries(baseCosts).map(([key, trip]) => (
              <option key={key} value={key}>
                {trip.title}
              </option>
            ))}
          </select>
        </div>

        {/* Group Size */}
        <div className="space-y-4">
          <label className="block text-lg font-semibold text-gray-700">
            Group Size:
          </label>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setGroupSize(Math.max(1, groupSize - 1))}
              className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-2xl font-bold text-gray-800 min-w-[60px] text-center">
              {groupSize}
            </span>
            <button
              onClick={() => setGroupSize(groupSize + 1)}
              className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Comfort Level */}
        <div className="space-y-4">
          <label className="block text-lg font-semibold text-gray-700">
            Comfort Level:
          </label>
          <select
            value={comfort}
            onChange={(e) => setComfort(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="economy">Economy</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Cost Breakdown */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">{currentTrip.title}</h3>
          
          <div className="space-y-4">
            {Object.entries(currentTrip).map(([category, costs]) => {
              if (category === 'title') return null;
              
              const categoryTotal = getCategoryTotal(category);
              const categoryName = category.charAt(0).toUpperCase() + category.slice(1).replace(/([A-Z])/g, ' $1');
              
              return (
                <div key={category} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <span className="font-semibold text-gray-800">{categoryName}</span>
                    <p className="text-sm text-gray-600">
                      ₹{costs[comfort].toLocaleString()} × {groupSize} person{groupSize > 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-green-600">
                      ₹{categoryTotal.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Custom Expenses */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-lg font-semibold text-gray-800">Custom Expenses</h4>
              <button
                onClick={addCustomExpense}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center text-sm"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add
              </button>
            </div>
            
            {customExpenses.map((expense, index) => (
              <div key={index} className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Expense name"
                  value={expense.name}
                  onChange={(e) => updateCustomExpense(index, 'name', e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded-lg"
                />
                <div className="relative">
                  <IndianRupee className="w-4 h-4 absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="number"
                    placeholder="Amount"
                    value={expense.amount || ''}
                    onChange={(e) => updateCustomExpense(index, 'amount', parseInt(e.target.value) || 0)}
                    className="w-28 pl-8 p-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <button
                  onClick={() => removeCustomExpense(index)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
            <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <PieChart className="w-6 h-6 mr-2 text-green-500" />
              Budget Summary
            </h4>
            
            <div className="space-y-3">
              <div className="flex justify-between text-lg">
                <span className="text-gray-700">Total Budget:</span>
                <span className="font-bold text-2xl text-green-600">
                  ₹{calculateTotal().toLocaleString()}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-700">Per Person:</span>
                <span className="font-semibold text-xl text-blue-600">
                  ₹{getPerPersonCost().toLocaleString()}
                </span>
              </div>
              
              <div className="flex justify-between text-sm text-gray-600">
                <span>Group Size:</span>
                <span>{groupSize} person{groupSize > 1 ? 's' : ''}</span>
              </div>
              
              <div className="flex justify-between text-sm text-gray-600">
                <span>Comfort Level:</span>
                <span className="capitalize">{comfort}</span>
              </div>
            </div>
          </div>

          {/* Budget Tips */}
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <h5 className="font-semibold text-yellow-800 mb-2">Budget Tips:</h5>
            <ul className="text-yellow-700 text-sm space-y-1">
              <li>• Book early for better accommodation rates</li>
              <li>• Keep 10-15% extra for emergencies</li>
              <li>• Group bookings often get discounts</li>
              <li>• Off-season travel can reduce costs by 20-30%</li>
              <li>• Compare multiple transport options</li>
            </ul>
          </div>

          {/* Payment Timeline */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h5 className="font-semibold text-blue-800 mb-2">Payment Timeline:</h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-700">Advance (30%):</span>
                <span className="font-semibold">₹{Math.round(calculateTotal() * 0.3).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Pre-departure (50%):</span>
                <span className="font-semibold">₹{Math.round(calculateTotal() * 0.5).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Final (20%):</span>
                <span className="font-semibold">₹{Math.round(calculateTotal() * 0.2).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => alert('Budget report will be downloaded!')}
            className="w-full bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Budget Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetPlanner;