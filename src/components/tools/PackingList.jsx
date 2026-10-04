import React, { useState } from 'react';
import { Luggage, CheckCircle2, Circle, Download, AlertTriangle, Thermometer, MapPin } from 'lucide-react';

const PackingList = () => {
  const [selectedTrip, setSelectedTrip] = useState('chardham');
  const [selectedSeason, setSelectedSeason] = useState('winter');
  const [checkedItems, setCheckedItems] = useState({});

  const packingLists = {
    chardham: {
      title: "Char Dham Yatra Packing List",
      seasons: {
        winter: {
          name: "Winter (Oct-Dec)",
          temp: "5°C to 15°C",
          clothing: [
            { id: 'thermal_inner', name: 'Thermal Inner Wear (2-3 sets)', essential: true },
            { id: 'warm_jackets', name: 'Heavy Warm Jackets/Sweaters', essential: true },
            { id: 'woolen_socks', name: 'Woolen Socks (4-5 pairs)', essential: true },
            { id: 'warm_caps', name: 'Warm Caps/Beanies', essential: true },
            { id: 'gloves', name: 'Warm Gloves', essential: true },
            { id: 'scarf', name: 'Muffler/Scarf', essential: true },
            { id: 'warm_pants', name: 'Warm Pants/Thermals', essential: true },
            { id: 'rain_jacket', name: 'Waterproof Rain Jacket', essential: false }
          ]
        },
        summer: {
          name: "Summer (Apr-Jun)",
          temp: "15°C to 25°C",
          clothing: [
            { id: 'light_cotton', name: 'Light Cotton Clothes', essential: true },
            { id: 'light_jacket', name: 'Light Jacket for evenings', essential: true },
            { id: 'cotton_socks', name: 'Cotton Socks (4-5 pairs)', essential: true },
            { id: 'cap_hat', name: 'Sun Cap/Hat', essential: true },
            { id: 'sunglasses', name: 'Sunglasses', essential: true },
            { id: 'light_shawl', name: 'Light Shawl', essential: false },
            { id: 'comfortable_pants', name: 'Comfortable Pants', essential: true },
            { id: 'rain_protection', name: 'Light Rain Protection', essential: false }
          ]
        }
      },
      essentials: [
        { id: 'walking_shoes', name: 'Comfortable Walking Shoes', essential: true },
        { id: 'slippers', name: 'Bathroom Slippers', essential: true },
        { id: 'medicines', name: 'Personal Medicines', essential: true },
        { id: 'first_aid', name: 'Basic First Aid Kit', essential: true },
        { id: 'torch', name: 'Torch/Flashlight with extra batteries', essential: true },
        { id: 'water_bottle', name: 'Water Bottle', essential: true },
        { id: 'umbrella', name: 'Compact Umbrella', essential: false },
        { id: 'power_bank', name: 'Power Bank for Phone', essential: false }
      ],
      spiritual: [
        { id: 'prayer_book', name: 'Prayer Books/Mantras', essential: false },
        { id: 'rudraksha', name: 'Rudraksha/Religious Items', essential: false },
        { id: 'coconut', name: 'Coconut for Offering', essential: false },
        { id: 'flowers', name: 'Flowers/Garlands', essential: false },
        { id: 'incense', name: 'Incense Sticks', essential: false }
      ]
    },
    gujarat: {
      title: "Gujarat Pilgrimage Packing List",
      seasons: {
        winter: {
          name: "Winter (Nov-Feb)",
          temp: "10°C to 25°C",
          clothing: [
            { id: 'light_woolen', name: 'Light Woolen Clothes', essential: true },
            { id: 'cotton_clothes', name: 'Cotton Clothes for day', essential: true },
            { id: 'light_jacket_guj', name: 'Light Jacket for evenings', essential: true },
            { id: 'comfortable_footwear', name: 'Comfortable Walking Shoes', essential: true },
            { id: 'cotton_socks_guj', name: 'Cotton Socks', essential: true },
            { id: 'sun_hat', name: 'Sun Hat/Cap', essential: true }
          ]
        },
        summer: {
          name: "Summer (Mar-Jun)",
          temp: "25°C to 40°C",
          clothing: [
            { id: 'light_cotton_guj', name: 'Light Cotton Clothes', essential: true },
            { id: 'breathable_fabric', name: 'Breathable Fabrics', essential: true },
            { id: 'sun_protection', name: 'Sun Protection Clothing', essential: true },
            { id: 'sandals', name: 'Comfortable Sandals', essential: true },
            { id: 'cotton_socks_summer', name: 'Thin Cotton Socks', essential: true },
            { id: 'wide_hat', name: 'Wide-brimmed Hat', essential: true }
          ]
        }
      },
      essentials: [
        { id: 'sunscreen', name: 'Strong Sunscreen SPF 50+', essential: true },
        { id: 'water_bottle_guj', name: 'Large Water Bottle', essential: true },
        { id: 'comfortable_shoes_guj', name: 'Very Comfortable Walking Shoes', essential: true },
        { id: 'medicines_guj', name: 'Personal Medicines + Stomach tablets', essential: true },
        { id: 'cash', name: 'Sufficient Cash for local purchases', essential: true },
        { id: 'phone_charger', name: 'Phone Charger/Power Bank', essential: false }
      ],
      spiritual: [
        { id: 'prayer_items_guj', name: 'Prayer Items', essential: false },
        { id: 'offerings', name: 'Temple Offerings', essential: false },
        { id: 'religious_books_guj', name: 'Religious Books', essential: false }
      ]
    },
    nepal: {
      title: "Nepal Yatra Packing List",
      seasons: {
        winter: {
          name: "Winter (Oct-Mar)",
          temp: "5°C to 20°C",
          clothing: [
            { id: 'warm_clothes_nepal', name: 'Warm Clothes (layered)', essential: true },
            { id: 'down_jacket', name: 'Down Jacket', essential: true },
            { id: 'thermal_nepal', name: 'Thermal Underwear', essential: true },
            { id: 'warm_socks_nepal', name: 'Warm Socks (multiple pairs)', essential: true },
            { id: 'woolen_cap_nepal', name: 'Woolen Cap', essential: true },
            { id: 'gloves_nepal', name: 'Waterproof Gloves', essential: true }
          ]
        },
        summer: {
          name: "Summer (Apr-Sep)",
          temp: "15°C to 30°C",
          clothing: [
            { id: 'light_layers', name: 'Light Layered Clothing', essential: true },
            { id: 'rain_gear', name: 'Rain Gear (monsoon)', essential: true },
            { id: 'quick_dry', name: 'Quick-dry Clothes', essential: true },
            { id: 'waterproof_shoes', name: 'Waterproof Shoes', essential: true },
            { id: 'light_jacket_nepal', name: 'Light Jacket', essential: true }
          ]
        }
      },
      essentials: [
        { id: 'passport_nepal', name: 'Passport with Nepal Visa', essential: true },
        { id: 'altitude_medicine', name: 'Altitude Sickness Medicine', essential: true },
        { id: 'trekking_shoes', name: 'Good Trekking Shoes', essential: true },
        { id: 'water_purification', name: 'Water Purification Tablets', essential: true },
        { id: 'first_aid_nepal', name: 'Comprehensive First Aid Kit', essential: true },
        { id: 'torch_nepal', name: 'Headlamp/Torch', essential: true },
        { id: 'currency_nepal', name: 'Nepali Currency/USD', essential: true }
      ],
      spiritual: [
        { id: 'prayer_items_nepal', name: 'Prayer Items for Temples', essential: false },
        { id: 'offerings_nepal', name: 'Offerings for Pashupatinath', essential: false },
        { id: 'religious_texts', name: 'Religious Texts', essential: false }
      ]
    }
  };

  const toggleItem = (itemId) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const getCompletionRate = () => {
    const currentPacking = packingLists[selectedTrip];
    const seasonClothing = currentPacking.seasons[selectedSeason].clothing;
    const allItems = [...seasonClothing, ...currentPacking.essentials, ...currentPacking.spiritual];
    const totalItems = allItems.length;
    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    return Math.round((checkedCount / totalItems) * 100);
  };

  const renderItemList = (items, title, icon) => (
    <div className="mb-6">
      <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
        {icon}
        {title}
      </h4>
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className={`p-3 border rounded-lg cursor-pointer transition-all ${
              checkedItems[item.id]
                ? 'bg-green-50 border-green-200'
                : item.essential
                ? 'bg-red-50 border-red-200'
                : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => toggleItem(item.id)}
          >
            <div className="flex items-center">
              {checkedItems[item.id] ? (
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
              )}
              <div className="flex-1">
                <span className={`font-medium ${
                  checkedItems[item.id] ? 'text-green-700' : 'text-gray-800'
                }`}>
                  {item.name}
                </span>
                {item.essential && (
                  <span className="ml-2 px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                    Essential
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const currentPacking = packingLists[selectedTrip];
  const currentSeason = currentPacking.seasons[selectedSeason];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8 text-center">
        <Luggage className="w-16 h-16 text-purple-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Packing List Generator</h2>
        <p className="text-gray-600">Get a customized packing list for your pilgrimage</p>
      </div>

      {/* Trip and Season Selection */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Select Trip:
          </label>
          <select
            value={selectedTrip}
            onChange={(e) => setSelectedTrip(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {Object.entries(packingLists).map(([key, trip]) => (
              <option key={key} value={key}>
                {trip.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Travel Season:
          </label>
          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {Object.entries(currentPacking.seasons).map(([key, season]) => (
              <option key={key} value={key}>
                {season.name} ({season.temp})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 bg-gray-100 p-4 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-gray-700">Packing Progress</span>
          <span className="text-2xl font-bold text-purple-500">{getCompletionRate()}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-purple-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${getCompletionRate()}%` }}
          ></div>
        </div>
      </div>

      {/* Season Info */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{currentPacking.title}</h3>
        <div className="flex items-center text-blue-700 mb-2">
          <Thermometer className="w-5 h-5 mr-2" />
          <span className="font-semibold">{currentSeason.name}</span>
          <span className="ml-2">Temperature: {currentSeason.temp}</span>
        </div>
      </div>

      {/* Clothing Items */}
      {renderItemList(
        currentSeason.clothing,
        `Clothing for ${currentSeason.name}`,
        <MapPin className="w-5 h-5 mr-2 text-blue-500" />
      )}

      {/* Essential Items */}
      {renderItemList(
        currentPacking.essentials,
        "Essential Items",
        <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
      )}

      {/* Spiritual Items */}
      {renderItemList(
        currentPacking.spiritual,
        "Spiritual & Religious Items",
        <Circle className="w-5 h-5 mr-2 text-yellow-500" />
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <button
          onClick={() => alert('Packing list PDF will be downloaded!')}
          className="flex-1 bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors flex items-center justify-center"
        >
          <Download className="w-5 h-5 mr-2" />
          Download Packing List
        </button>
        <button
          onClick={() => setCheckedItems({})}
          className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
        >
          Reset List
        </button>
      </div>

      {/* Packing Tips */}
      <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
        <h5 className="font-semibold text-green-800 mb-2">Packing Tips:</h5>
        <ul className="text-green-700 text-sm space-y-1">
          <li>• Pack layers for varying temperatures</li>
          <li>• Keep essential medicines in hand luggage</li>
          <li>• Use packing cubes to organize items</li>
          <li>• Pack one complete outfit in carry-on</li>
          <li>• Leave space for souvenirs and prasad</li>
          <li>• Pack comfortable broken-in shoes only</li>
        </ul>
      </div>
    </div>
  );
};

export default PackingList;