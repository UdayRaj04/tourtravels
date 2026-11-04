import { trips } from '../data/trips.js'
import { tripDetails } from '../data/tripDetails.js'
import { upcomingDepartures } from '../data/departures.js'

// Format currency
export function formatINR(val) {
  if (typeof val !== 'number') return val
  return '₹' + val.toLocaleString('en-IN')
}

// Clean and extract numeric price
export function extractPrice(priceStr) {
  if (typeof priceStr === 'number') return priceStr
  if (!priceStr) return 25000
  const digits = String(priceStr).replace(/[^0-9]/g, '')
  if (!digits) return 25000
  const parsed = parseInt(digits, 10)
  return parsed > 0 ? parsed : 25000
}

// Extract days and nights from duration
export function extractDuration(durationStr) {
  let days = 6
  let nights = 5
  if (!durationStr) return { days, nights, label: '6 Days' }

  const daysMatch = durationStr.match(/(\d+)\s*(?:days?|d)/i)
  const nightsMatch = durationStr.match(/(\d+)\s*(?:nights?|n)/i)

  if (daysMatch) days = parseInt(daysMatch[1], 10)
  if (nightsMatch) nights = parseInt(nightsMatch[1], 10)
  else nights = Math.max(1, days - 1)

  return {
    days,
    nights,
    label: `${days} Days / ${nights} Nights`
  }
}

// Determine geographical & pilgrimage circuit archetype
export function detectCircuitType(trip) {
  if (trip.category === 'Himalayan Yatra') return 'himalayan'
  if (trip.category === 'International Yatra') return 'nepal'
  if (trip.category === 'Scenic Holiday') return 'hills_northeast'
  if (trip.category === 'Heritage Tour') return 'western_heritage'
  if (trip.category === 'Temple Circuit') {
    const text = `${trip.id || ''} ${trip.title || ''}`.toLowerCase()
    if (text.includes('puri') || text.includes('jagannath') || text.includes('bhubaneswar') || text.includes('south')) {
      return 'coastal_east_south'
    }
    return 'gangetic_plains'
  }

  const text = `${trip.id || ''} ${trip.title || ''} ${trip.subtitle || ''} ${trip.category || ''} ${trip.description || ''}`.toLowerCase()

  if (text.includes('nepal') || text.includes('muktinath') || text.includes('kathmandu') || text.includes('pokhara') || text.includes('pashupatinath')) {
    return 'nepal'
  }
  if (text.includes('chardham') || text.includes('char dham') || text.includes('kedarnath') || text.includes('badrinath') || text.includes('do dham') || text.includes('yamunotri') || text.includes('gangotri') || text.includes('amarnath') || text.includes('hemkund')) {
    return 'himalayan'
  }
  if (text.includes('kashmir') || text.includes('srinagar') || text.includes('gulmarg') || text.includes('pahalgam') || text.includes('sonamarg') || text.includes('meghalaya') || text.includes('shillong') || text.includes('kamakhya') || text.includes('assam') || text.includes('shimla') || text.includes('manali')) {
    return 'hills_northeast'
  }
  if (text.includes('gujarat') || text.includes('somnath') || text.includes('dwarka') || text.includes('ahmedabad') || text.includes('rajasthan') || text.includes('jaipur') || text.includes('statue of unity')) {
    return 'western_heritage'
  }
  if (text.includes('puri') || text.includes('konark') || text.includes('jagannath') || text.includes('bhubaneswar') || text.includes('chilika') || text.includes('south india') || text.includes('rameshwaram') || text.includes('madurai')) {
    return 'coastal_east_south'
  }
  // Default Gangetic / Temple plains
  return 'gangetic_plains'
}

// Generate month-by-month weather and comfort intelligence for circuit
export function getMonthlyWeatherIntelligence(circuitType) {
  switch (circuitType) {
    case 'himalayan':
      return {
        1: { temp: '-10°C to 2°C', weather: 'Heavy Snowfall', comfort: 1, crowd: 'Closed', risk: 'High', safety: 'Temples closed for winter, roads blocked', recommendation: 'Closed Season', clothing: 'Sub-zero thermal expedition gear' },
        2: { temp: '-8°C to 4°C', weather: 'Heavy Snowfall', comfort: 1, crowd: 'Closed', risk: 'High', safety: 'Temples closed, winter snow accumulation', recommendation: 'Closed Season', clothing: 'Sub-zero thermal expedition gear' },
        3: { temp: '-2°C to 8°C', weather: 'Melting Snow', comfort: 2, crowd: 'Closed', risk: 'Medium', safety: 'Border Roads Org clearing snow passes', recommendation: 'Preparation Window', clothing: 'Heavy warm layers & windcheaters' },
        4: { temp: '4°C to 15°C', weather: 'Chilly & Clear', comfort: 3, crowd: 'Low', risk: 'Low-Medium', safety: 'Temple portals open mid-late April (Akshaya Tritiya)', recommendation: 'Opening Season', clothing: 'Heavy woolen layers & windbreakers' },
        5: { temp: '8°C to 20°C', weather: 'Pleasant & Crisp', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Optimal pilgrim conditions, clear mountain trails', recommendation: 'Prime Peak Yatra Season', clothing: 'Layered woolens, light jacket, thermals for night' },
        6: { temp: '10°C to 22°C', weather: 'Pleasant Pre-Monsoon', comfort: 4, crowd: 'Very High', risk: 'Low-Medium', safety: 'High tourist footfall, occasional late June pre-monsoon showers', recommendation: 'Peak Summer Yatra', clothing: 'Light woolens with waterproof outer shell' },
        7: { temp: '12°C to 20°C', weather: 'Heavy Monsoon', comfort: 2, crowd: 'Medium', risk: 'High', safety: 'Landslide advisories on mountain highways, avoid if possible', recommendation: 'Monsoon Alert - Travel with Caution', clothing: 'Heavy waterproof rain poncho, quick-dry clothes' },
        8: { temp: '11°C to 19°C', weather: 'Monsoon Rain', comfort: 2, crowd: 'Low', risk: 'High', safety: 'Slippery trails and highway roadblocks, helicopter flights grounded', recommendation: 'Monsoon Alert - Buffers Needed', clothing: 'Waterproof trekking gear, sturdy anti-skid boots' },
        9: { temp: '7°C to 18°C', weather: 'Clear Post-Monsoon', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Lush green valleys, crystalline mountain vistas, crisp air', recommendation: 'Best Autumn Window', clothing: 'Warm sweaters, thermals, windcheaters' },
        10: { temp: '2°C to 14°C', weather: 'Chilly & Sunny', comfort: 5, crowd: 'Very High', risk: 'Low', safety: 'Sharp clear views, cold nights, ideal photography', recommendation: 'Golden Autumn Season', clothing: 'Heavy thermals, fleece jackets, wool caps & gloves' },
        11: { temp: '-4°C to 8°C', weather: 'Freezing / Snow', comfort: 2, crowd: 'Low', risk: 'Medium', safety: 'Portal closure ceremonies (Bhai Dooj), freezing conditions', recommendation: 'Closing Ceremonies', clothing: 'Down jacket, heavy woolens, insulated boots' },
        12: { temp: '-10°C to 2°C', weather: 'Sub-Zero Snow', comfort: 1, crowd: 'Closed', risk: 'High', safety: 'Deities shift to winter seats (Ukhimath, Joshimath)', recommendation: 'Winter Seat Darshan Only', clothing: 'Extreme winter gear' }
      }
    case 'nepal':
      return {
        1: { temp: '2°C to 18°C', weather: 'Crisp & Cold', comfort: 3, crowd: 'Low', risk: 'Low', safety: 'Clear mountain panoramas in Pokhara, chilly mornings', recommendation: 'Good for Cultural Tours', clothing: 'Warm jacket, woolen sweater, gloves' },
        2: { temp: '5°C to 22°C', weather: 'Pleasant Spring Bloom', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Dry season begins, rhododendrons begin to bloom', recommendation: 'Great Spring Window', clothing: 'Light jacket, comfortable walking clothes' },
        3: { temp: '9°C to 26°C', weather: 'Sunny & Ideal', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Prime season for Muktinath darshan & charter flights', recommendation: 'Peak Spring Yatra Season', clothing: 'Light cottons daytime, warm jacket for Muktinath' },
        4: { temp: '12°C to 29°C', weather: 'Clear & Vibrant', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Exceptional visibility, smooth highway & flight links', recommendation: 'Prime Yatra Season', clothing: 'Summer clothes + warm layers for high altitude' },
        5: { temp: '16°C to 30°C', weather: 'Warm Pre-Monsoon', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Warm afternoons, occasional thunderstorms', recommendation: 'Pleasant Travel Window', clothing: 'Breathable cottons, light sweater' },
        6: { temp: '18°C to 28°C', weather: 'Monsoon Arrives', comfort: 3, crowd: 'Low', risk: 'Medium', safety: 'Afternoon rains, occasional flight delays to Jomsom', recommendation: 'Rainy Season Approaching', clothing: 'Waterproof jacket, umbrella' },
        7: { temp: '19°C to 27°C', weather: 'Heavy Monsoon', comfort: 2, crowd: 'Low', risk: 'Medium-High', safety: 'Mountain roads prone to mud, flights frequently rescheduled', recommendation: 'Off-Peak Monsoon', clothing: 'Rain gear, non-slip footwear' },
        8: { temp: '18°C to 27°C', weather: 'Monsoon Continues', comfort: 2, crowd: 'Low', risk: 'Medium', safety: 'Teej festival celebrations, lush green Kathmandu valley', recommendation: 'Cultural Festival Travel', clothing: 'Rain gear, light clothes' },
        9: { temp: '15°C to 26°C', weather: 'Post-Monsoon Crystal', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Sky clears completely, Himalayan peaks visible from Pokhara', recommendation: 'Top Recommended Month', clothing: 'Light woolens, walking shoes' },
        10: { temp: '10°C to 24°C', weather: 'Spectacular & Sunny', comfort: 5, crowd: 'Very High', risk: 'Low', safety: 'Dashain & Tihar festival season, supreme clarity', recommendation: 'Peak Festive Season', clothing: 'Layered clothing, light jacket' },
        11: { temp: '5°C to 20°C', weather: 'Crisp & Dry', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Chilly nights, bright daytime sun, comfortable darshan', recommendation: 'Excellent Winter Window', clothing: 'Warm woolens, thermal inner for Muktinath' },
        12: { temp: '2°C to 17°C', weather: 'Cold & Clear', comfort: 3, crowd: 'Low', risk: 'Low', safety: 'Muktinath experiences sub-zero nights, Kathmandu pleasant', recommendation: 'Chilly Winter Yatra', clothing: 'Heavy warm jacket, wool socks' }
      }
    case 'gangetic_plains':
      return {
        1: { temp: '8°C to 21°C', weather: 'Chilly & Pleasant', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Makar Sankranti & Ganga snan period, ideal temple walks', recommendation: 'Prime Winter Season', clothing: 'Sweaters, light jacket, shawl' },
        2: { temp: '11°C to 26°C', weather: 'Mild & Sunny', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Pleasant morning aartis, comfortable temple parikrama', recommendation: 'Best Travel Window', clothing: 'Light sweaters for mornings/evenings' },
        3: { temp: '16°C to 33°C', weather: 'Warm Spring', comfort: 4, crowd: 'High', risk: 'Low', safety: 'Holi festival in Mathura/Ayodhya, vibrant cultural scene', recommendation: 'Vibrant Festive Season', clothing: 'Breathable cottons, sunglasses' },
        4: { temp: '22°C to 39°C', weather: 'Hot Summer', comfort: 3, crowd: 'Medium', risk: 'Medium', safety: 'Afternoon heat intensifies, early morning/evening darshan', recommendation: 'Early Morning Darshan Preferred', clothing: 'Light loose cottons, sunhat, hydration' },
        5: { temp: '26°C to 43°C', weather: 'Peak Heatwave (Loo)', comfort: 2, crowd: 'Low', risk: 'Medium-High', safety: 'High temperatures, AC transport mandatory, stay hydrated', recommendation: 'Low Season - Stay Hydrated', clothing: 'Ultra-light cottons, UV protection' },
        6: { temp: '28°C to 40°C', weather: 'Humid & Pre-Monsoon', comfort: 2, crowd: 'Low', risk: 'Medium', safety: 'Pre-monsoon humidity, Ganga water levels begin to rise', recommendation: 'Humid Summer Period', clothing: 'Light cottons, umbrella' },
        7: { temp: '26°C to 34°C', weather: 'Monsoon & Sawan', comfort: 3, crowd: 'Very High', risk: 'Low-Medium', safety: 'Shravan month in Kashi Vishwanath, heavy pilgrim rush', recommendation: 'Sawan Mahotsav Period', clothing: 'Rain gear, quick-drying temple wear' },
        8: { temp: '25°C to 33°C', weather: 'Monsoon Rains', comfort: 3, crowd: 'High', risk: 'Low', safety: 'Janmashtami in Mathura/Ayodhya, high river ghat currents', recommendation: 'Janmashtami Special', clothing: 'Rain protection, modest temple attire' },
        9: { temp: '23°C to 33°C', weather: 'Post-Monsoon Humid', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Ghats clean up after monsoon, pleasant evening aarti', recommendation: 'Good Visiting Window', clothing: 'Comfortable cotton wear' },
        10: { temp: '18°C to 31°C', weather: 'Delightful Autumn', comfort: 5, crowd: 'Very High', risk: 'Low', safety: 'Navratri & Dussehra celebrations, ideal weather', recommendation: 'Prime Festive Season', clothing: 'Light cottons with light shawl for evenings' },
        11: { temp: '13°C to 27°C', weather: 'Cool & Crisp', comfort: 5, crowd: 'Very High', risk: 'Low', safety: 'Dev Deepawali in Varanasi, Karthik Purnima snan', recommendation: 'Grand Festive Highlight', clothing: 'Light woolens, cozy wraps' },
        12: { temp: '9°C to 22°C', weather: 'Winter Chills & Fog', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Morning fog possible on expressways, pleasant daytime', recommendation: 'Classic Winter Pilgrimage', clothing: 'Sweaters, jackets, thermal socks' }
      }
    case 'western_heritage':
      return {
        1: { temp: '12°C to 27°C', weather: 'Pleasant & Cool', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Clear coastal breeze, Somnath evening sound & light show', recommendation: 'Prime Tourist Season', clothing: 'Light cottons + light evening jacket' },
        2: { temp: '14°C to 30°C', weather: 'Sunny & Mild', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Maha Shivratri at Somnath Jyotirlinga, pleasant travel', recommendation: 'Excellent Month', clothing: 'Light cotton clothes' },
        3: { temp: '18°C to 34°C', weather: 'Warm & Dry', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Moderate daytime warmth, coastal breeze in Dwarka/Somnath', recommendation: 'Good Travel Window', clothing: 'Comfortable light cottons, sun protection' },
        4: { temp: '22°C to 39°C', weather: 'Hot & Sunny', comfort: 3, crowd: 'Low', risk: 'Medium', safety: 'High daytime temperatures inland, early morning visits', recommendation: 'Moderate Comfort', clothing: 'Loose cottons, wide sun hat' },
        5: { temp: '26°C to 41°C', weather: 'Very Hot', comfort: 2, crowd: 'Low', risk: 'Medium-High', safety: 'Peak dry heat, air-conditioned vehicle recommended', recommendation: 'Summer Discount Season', clothing: 'Breathable cottons, hydration' },
        6: { temp: '27°C to 37°C', weather: 'Pre-Monsoon Coastal', comfort: 3, crowd: 'Low', risk: 'Low-Medium', safety: 'High humidity on Arabian Sea coast, rough seas', recommendation: 'Early Monsoon Shift', clothing: 'Light breathable clothes' },
        7: { temp: '25°C to 32°C', weather: 'Monsoon Showers', comfort: 3, crowd: 'Low', risk: 'Low', safety: 'Rain cools the plains, green countryside', recommendation: 'Pleasant Monsoon Touring', clothing: 'Rain umbrella, quick-dry clothes' },
        8: { temp: '24°C to 31°C', weather: 'Monsoon & Festive', comfort: 4, crowd: 'Very High', risk: 'Low', safety: 'Janmashtami celebration in Dwarkadhish temple is legendary', recommendation: 'Dwarka Janmashtami Special', clothing: 'Traditional cotton attire, rain gear' },
        9: { temp: '24°C to 33°C', weather: 'Pleasant Breeze', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Post-monsoon freshness, peaceful coastal walks', recommendation: 'Pleasant Shoulder Season', clothing: 'Light comfortable clothes' },
        10: { temp: '20°C to 34°C', weather: 'Sunny & Vibrant', comfort: 5, crowd: 'Very High', risk: 'Low', safety: 'Navratri Garba celebrations across Gujarat, festive energy', recommendation: 'World Famous Navratri Season', clothing: 'Festive cotton attire, light shawl' },
        11: { temp: '16°C to 31°C', weather: 'Delightful Weather', comfort: 5, crowd: 'Very High', risk: 'Low', safety: 'Rann Utsav opening, perfect temple climate', recommendation: 'Peak Travel Window', clothing: 'Cotton clothes, light jacket for evening' },
        12: { temp: '12°C to 28°C', weather: 'Cool & Balmy', comfort: 5, crowd: 'Peak', risk: 'Low', safety: 'Ideal holiday weather, book hotels in advance', recommendation: 'Best Time of the Year', clothing: 'Light warm layers for night' }
      }
    case 'coastal_east_south':
      return {
        1: { temp: '15°C to 28°C', weather: 'Pleasant Coastal', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Comfortable Puri sea breeze, Konark light & sound show', recommendation: 'Peak Coastal Season', clothing: 'Light cottons, light evening wrap' },
        2: { temp: '18°C to 30°C', weather: 'Warm & Breezy', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Migratory birds at Chilika Lake, clear blue skies', recommendation: 'Prime Touring Month', clothing: 'Light breathable cottons' },
        3: { temp: '22°C to 33°C', weather: 'Warm Coastal', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Humidity begins to rise, pleasant morning temple darshan', recommendation: 'Good Travel Window', clothing: 'Light cottons, sandals' },
        4: { temp: '25°C to 36°C', weather: 'Hot & Humid', comfort: 3, crowd: 'Low', risk: 'Medium', safety: 'Chandan Yatra festival in Puri, warm sea breeze', recommendation: 'Cultural Festival Period', clothing: 'Airy cottons, sunhat' },
        5: { temp: '27°C to 37°C', weather: 'Hot Coastal', comfort: 2, crowd: 'Low', risk: 'Medium', safety: 'Pre-monsoon humidity, cyclonic depressions possible', recommendation: 'Low Season', clothing: 'Light clothing, hydration' },
        6: { temp: '27°C to 34°C', weather: 'Monsoon & Rath Yatra', comfort: 4, crowd: 'Peak', risk: 'Medium', safety: 'World-famous Jagannath Puri Rath Yatra draws millions', recommendation: 'Rath Yatra Grand Event', clothing: 'Rain gear, modest temple clothes' },
        7: { temp: '26°C to 32°C', weather: 'Monsoon Showers', comfort: 3, crowd: 'Medium', risk: 'Low-Medium', safety: 'Lush greenery, high sea waves, seasonal rains', recommendation: 'Monsoon Travel', clothing: 'Umbrella, non-slip footwear' },
        8: { temp: '26°C to 32°C', weather: 'Rain & Festivities', comfort: 3, crowd: 'Medium', risk: 'Low', safety: 'Jhulan Yatra festival in Puri temples', recommendation: 'Cultural Travel', clothing: 'Light clothes with rain cover' },
        9: { temp: '25°C to 32°C', weather: 'Warm & Fresh', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Rains taper off, pleasant evenings by the beach', recommendation: 'Pleasant Autumn Window', clothing: 'Casual cottons' },
        10: { temp: '22°C to 31°C', weather: 'Sunny & Pleasant', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Durga Puja festivities across Odisha, festive temples', recommendation: 'Grand Festive Season', clothing: 'Cotton attire' },
        11: { temp: '18°C to 29°C', weather: 'Delightful Winter', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Bali Yatra maritime festival, perfect beach climate', recommendation: 'Peak Season Begins', clothing: 'Comfortable day wear, light wrap' },
        12: { temp: '15°C to 27°C', weather: 'Crisp & Sunny', comfort: 5, crowd: 'Peak', risk: 'Low', safety: 'Konark Dance Festival, supreme comfort for seniors', recommendation: 'Best Month for Sightseeing', clothing: 'Light woolens for morning/evening' }
      }
    case 'hills_northeast':
    default:
      return {
        1: { temp: '-2°C to 8°C', weather: 'Snow / Crisp Cold', comfort: 3, crowd: 'Medium', risk: 'Low-Medium', safety: 'Gulmarg / Shillong winter snow, heating required in hotels', recommendation: 'Snow & Winter Lovers', clothing: 'Heavy down jacket, thermals, snow boots' },
        2: { temp: '1°C to 12°C', weather: 'Cold & Clear', comfort: 3, crowd: 'Medium', risk: 'Low', safety: 'Snow activities, clear mountain vistas', recommendation: 'Winter Holiday Season', clothing: 'Heavy warm layers, wool caps' },
        3: { temp: '6°C to 17°C', weather: 'Crisp Spring', comfort: 4, crowd: 'High', risk: 'Low', safety: 'Tulip Garden blooming in Srinagar, pleasant cherry blossoms', recommendation: 'Tulip & Spring Festival', clothing: 'Light woolens & jackets' },
        4: { temp: '9°C to 21°C', weather: 'Delightful Spring', comfort: 5, crowd: 'Very High', risk: 'Low', safety: 'Green valleys, pleasant mountain streams, Kamakhya Bohag Bihu', recommendation: 'Prime Spring Window', clothing: 'Layered clothing, light sweaters' },
        5: { temp: '12°C to 25°C', weather: 'Pleasant Summer', comfort: 5, crowd: 'Very High', risk: 'Low', safety: 'Perfect escape from Delhi/plains summer heat, smooth roads', recommendation: 'Peak Summer Retreat', clothing: 'Light cottons with light jacket for night' },
        6: { temp: '15°C to 28°C', weather: 'Sunny & Warm', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Ambubachi Mela at Kamakhya, Kashmir Shikara rides', recommendation: 'Summer Vacation Window', clothing: 'Comfortable summer clothes, light wrap' },
        7: { temp: '17°C to 29°C', weather: 'Monsoon Showers', comfort: 3, crowd: 'Medium', risk: 'Medium', safety: 'Heavy rain in Meghalaya (Cherrapunji), lush waterfalls', recommendation: 'Waterfalls & Nature Season', clothing: 'Sturdy rain gear, umbrella' },
        8: { temp: '16°C to 28°C', weather: 'Monsoon Mist', comfort: 3, crowd: 'Medium', risk: 'Medium', safety: 'Green tea gardens of Assam, roaring waterfalls', recommendation: 'Lush Green Escapes', clothing: 'Rainwear, waterproof shoes' },
        9: { temp: '12°C to 25°C', weather: 'Clear & Crisp', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Clear mountain views, post-monsoon freshness', recommendation: 'Prime Autumn Season', clothing: 'Light woolens, jackets' },
        10: { temp: '6°C to 19°C', weather: 'Golden Autumn', comfort: 5, crowd: 'High', risk: 'Low', safety: 'Chinar leaves turn golden red in Kashmir, scenic photography', recommendation: 'Golden Chinar Season', clothing: 'Warm woolens, fleece, windcheaters' },
        11: { temp: '2°C to 14°C', weather: 'Chilly & Dry', comfort: 4, crowd: 'Medium', risk: 'Low', safety: 'Cold nights, early snow on peaks, peaceful sightseeing', recommendation: 'Peaceful Shoulder Season', clothing: 'Heavy warm layers, thermals' },
        12: { temp: '-1°C to 9°C', weather: 'Winter Snow', comfort: 3, crowd: 'High', risk: 'Low-Medium', safety: 'White winter wonderland, Christmas & New Year holidays', recommendation: 'White Winter Season', clothing: 'Heavy thermal parkas, insulated gloves' }
      }
  }
}

// Build an enriched trip object with all computed metadata
export function enrichTrip(trip) {
  if (!trip) return null

  const details = tripDetails[trip.slug] || tripDetails[trip.id] || {}
  const { days, nights, label: durationLabel } = extractDuration(trip.duration)
  const priceNum = extractPrice(trip.price)
  const circuitType = detectCircuitType(trip)
  const monthlyWeather = getMonthlyWeatherIntelligence(circuitType)

  // Determine physical difficulty
  let difficulty = 'Low'
  let walkingLoad = 'Light walking inside temple premises'
  let seniorScore = 'High'
  let altitudeMin = '200m'
  let altitudeMax = '300m'
  let gatewayCity = 'New Delhi (Karol Bagh)'
  let totalKm = '1,100 km'
  let drivingTime = '22-26 hours'
  let bufferDays = 1

  if (circuitType === 'himalayan') {
    difficulty = 'High'
    walkingLoad = 'Heavy walking (16 km mountain trek or pony/palki/heli required)'
    seniorScore = 'Assisted'
    altitudeMin = '314m (Haridwar)'
    altitudeMax = '3,583m (Kedarnath Shrine)'
    gatewayCity = 'Haridwar / Rishikesh / Dehradun'
    totalKm = '1,250 km'
    drivingTime = '42-48 hours'
    bufferDays = 2
  } else if (circuitType === 'nepal') {
    difficulty = 'Medium'
    walkingLoad = 'Moderate walking across temple courtyards & stairs'
    seniorScore = 'High'
    altitudeMin = '1,350m (Kathmandu)'
    altitudeMax = '3,710m (Muktinath)'
    gatewayCity = 'Kathmandu / Pokhara'
    totalKm = '950 km'
    drivingTime = '28-34 hours'
    bufferDays = 2
  } else if (circuitType === 'hills_northeast') {
    difficulty = 'Moderate'
    walkingLoad = 'Moderate walking, hilly steps, viewpoints'
    seniorScore = 'Medium'
    altitudeMin = '500m'
    altitudeMax = '2,730m (Gulmarg/Shillong)'
    gatewayCity = 'Guwahati / Srinagar / Delhi'
    totalKm = '1,350 km'
    drivingTime = '30-36 hours'
    bufferDays = 1
  } else if (circuitType === 'western_heritage') {
    difficulty = 'Low'
    walkingLoad = 'Light to moderate temple & monument walking'
    seniorScore = 'High'
    altitudeMin = 'Sea level'
    altitudeMax = '250m'
    gatewayCity = 'Ahmedabad / Jaipur / Delhi'
    totalKm = '1,450 km'
    drivingTime = '30-34 hours'
    bufferDays = 1
  } else if (circuitType === 'coastal_east_south') {
    difficulty = 'Low'
    walkingLoad = 'Flat walking in temple compounds & beaches'
    seniorScore = 'High'
    altitudeMin = 'Sea level'
    altitudeMax = '150m'
    gatewayCity = 'Bhubaneswar / Puri'
    totalKm = '650 km circuit'
    drivingTime = '16-20 hours'
    bufferDays = 1
  } else {
    // Gangetic plains
    difficulty = 'Low'
    walkingLoad = 'Light walking across river ghats & darshan queues'
    seniorScore = 'High'
    altitudeMin = '75m (Varanasi)'
    altitudeMax = '110m (Ayodhya)'
    gatewayCity = 'Ayodhya / Varanasi / Delhi'
    totalKm = '900 km'
    drivingTime = '18-22 hours'
    bufferDays = 1
  }

  // Cost breakdown percentages
  const baseCost = priceNum
  const breakdown = {
    transport: Math.round(baseCost * 0.35),
    accommodation: Math.round(baseCost * 0.30),
    meals: Math.round(baseCost * 0.18),
    registration: Math.round(baseCost * 0.05),
    guide: Math.round(baseCost * 0.07),
    insurance: Math.round(baseCost * 0.03),
    miscellaneous: Math.round(baseCost * 0.02)
  }

  // Documents
  const documents = {
    essential: [
      { id: 'aadhaar', name: 'Original Aadhaar Card + 2 Photocopies', description: 'Mandatory government photo identity for hotel check-ins & permits' },
      { id: 'booking_slip', name: 'Sonia Travels Yatra Confirmation Voucher', description: 'Includes driver contact, hotel vouchers, and 24x7 coordinator numbers' },
      { id: 'photos', name: '4 Recent Passport-Size Photographs', description: 'Required for temple darshan passes or regional transit permits' }
    ],
    recommended: [
      { id: 'meds_list', name: 'Personal Medication Prescriptions & First Aid', description: 'Doctor prescriptions for blood pressure, diabetes, travel sickness' },
      { id: 'emergency_contacts', name: 'Emergency Family & Physician Contact Card', description: 'Keep one physical copy in your handbag at all times' },
      { id: 'cash_cards', name: 'Cash Reserve & UPI / ATM Cards', description: 'Temple donation counters and remote highway stalls prefer physical cash' }
    ]
  }

  if (circuitType === 'nepal') {
    documents.essential.unshift({
      id: 'passport_voter',
      name: 'Original Indian Passport OR Original Voter ID (Mandatory)',
      description: 'Indian citizens entering Nepal by air/road must carry either a valid Passport or Voter ID. (Aadhaar is NOT valid for Nepal international transit).'
    })
  } else if (circuitType === 'himalayan') {
    documents.essential.push(
      {
        id: 'biometric_registration',
        name: 'Uttarakhand Char Dham Biometric e-Pass / Registration Slip',
        description: 'Compulsory QR code pass issued by Uttarakhand Tourism Department (managed by Sonia Travels team)'
      },
      {
        id: 'medical_certificate',
        name: 'Doctor Compulsory Fitness Clearance (for Age 60+)',
        description: 'Physical fitness certificate certifying cardiac and respiratory stability for altitudes above 3,000m'
      }
    )
  }

  // Extract highlights
  const rawHighlights = details.highlights || []
  const highlights = rawHighlights.length > 0 ? rawHighlights.slice(0, 5) : [
    trip.subtitle || `Comprehensive spiritual yatra package by Sonia Travels`,
    `Comfortable hotel stays and dedicated group transportation`,
    `Experienced tour manager and pilgrimage guidance throughout`,
    `Well-timed temple darshans and holy river aarti experiences`
  ]

  return {
    ...trip,
    cleanPrice: priceNum,
    days,
    nights,
    durationLabel,
    circuitType,
    difficulty,
    walkingLoad,
    seniorScore,
    altitudeMin,
    altitudeMax,
    gatewayCity,
    totalKm,
    drivingTime,
    bufferDays,
    breakdown,
    documents,
    highlights,
    monthlyWeather,
    details
  }
}

// Get all enriched trips
export function getAllEnrichedTrips() {
  return trips.map(t => enrichTrip(t)).filter(Boolean)
}

// Generate upcoming departures dynamically for all trips
export function getAllDepartures() {
  const enriched = getAllEnrichedTrips()
  const departureEvents = []

  // Incorporate explicit upcomingDepartures from departures.js
  upcomingDepartures.forEach((dep, idx) => {
    // Find matching trip
    const matched = enriched.find(t => 
      dep.url?.includes(t.slug) || 
      t.title.toLowerCase().includes(dep.tour.toLowerCase()) || 
      dep.tour.toLowerCase().includes(t.title.toLowerCase())
    ) || enriched[idx % enriched.length]

    departureEvents.push({
      id: `fixed-${idx + 1}`,
      dateString: dep.date,
      tripTitle: matched.title,
      tripSlug: matched.slug,
      detailUrl: matched.detailUrl || `/trips/${matched.slug}`,
      image: matched.image,
      duration: matched.duration,
      seatsTotal: 24,
      seatsAvailable: dep.active ? 8 : 0,
      price: matched.cleanPrice,
      rating: 4.9,
      pickup: 'Karol Bagh, New Delhi & Delhi Airport T3 / NDLS',
      features: ['Fixed Guaranteed Departure', 'Tempo Traveller AC', '3-Star Accommodations', '24x7 Assistance'],
      status: dep.active ? 'open' : 'waitlist'
    })
  })

  // Generate continuous rolling departures for all 13+ trips across current and next quarters
  const upcomingDates = [
    '15 Nov 2026', '22 Nov 2026', '29 Nov 2026',
    '05 Dec 2026', '12 Dec 2026', '19 Dec 2026', '26 Dec 2026',
    '03 Jan 2027', '10 Jan 2027', '17 Jan 2027', '24 Jan 2027',
    '07 Feb 2027', '14 Feb 2027', '21 Feb 2027', '28 Feb 2027',
    '07 Mar 2027', '14 Mar 2027', '21 Mar 2027', '28 Mar 2027'
  ]

  enriched.forEach((t, i) => {
    const date1 = upcomingDates[(i * 2) % upcomingDates.length]
    const date2 = upcomingDates[(i * 2 + 1) % upcomingDates.length]

    departureEvents.push({
      id: `roll-${t.id}-1`,
      dateString: date1,
      tripTitle: t.title,
      tripSlug: t.slug,
      detailUrl: t.detailUrl || `/trips/${t.slug}`,
      image: t.image,
      duration: t.duration,
      seatsTotal: 20,
      seatsAvailable: 12 - (i % 6),
      price: t.cleanPrice,
      rating: 4.8,
      pickup: 'Karol Bagh, New Delhi & Delhi Airport T3 / NDLS',
      features: ['AC Push-back Seats', 'Verified 3-Star Hotels', 'Tour Manager Included', 'Temple Darshan Support'],
      status: 'open'
    })

    departureEvents.push({
      id: `roll-${t.id}-2`,
      dateString: date2,
      tripTitle: t.title,
      tripSlug: t.slug,
      detailUrl: t.detailUrl || `/trips/${t.slug}`,
      image: t.image,
      duration: t.duration,
      seatsTotal: 20,
      seatsAvailable: 6,
      price: t.cleanPrice,
      rating: 4.9,
      pickup: 'Karol Bagh, New Delhi & Delhi Airport T3 / NDLS',
      features: ['Small Group Comfort', 'Vegetarian Meals Included', 'Special Aarti Assistance'],
      status: 'open'
    })
  })

  return departureEvents
}

// Generate tailored packing list for any trip & season
export function getTailoredPackingList(trip, season = 'winter') {
  const isMountain = trip.circuitType === 'himalayan' || trip.circuitType === 'hills_northeast'
  const isNepal = trip.circuitType === 'nepal'

  const clothing = []
  if (season === 'winter' || isMountain) {
    clothing.push(
      { id: 'thermals', name: 'Thermal inner wear tops & bottoms (2-3 pairs)', essential: true },
      { id: 'fleece', name: 'Heavy woolen fleece jacket or down parka', essential: true },
      { id: 'woolen_socks', name: 'Pure woolen socks (4 pairs)', essential: true },
      { id: 'beanie', name: 'Woolen beanie cap & neck muffler', essential: true },
      { id: 'gloves', name: 'Windproof warm gloves', essential: true },
      { id: 'temple_attire', name: 'Modest traditional temple clothing (Kurta/Dhoti/Saree/Salwar)', essential: true }
    )
  } else {
    clothing.push(
      { id: 'light_cottons', name: 'Breathable light cotton kurta / shirts (4-5 sets)', essential: true },
      { id: 'light_jacket', name: 'Light evening shawl or cardigan for AC travel & mornings', essential: true },
      { id: 'cotton_socks', name: 'Cotton socks for hot temple marble floors', essential: true },
      { id: 'sun_hat', name: 'Wide brim sun hat or cap', essential: true },
      { id: 'sunglasses', name: 'UV protection sunglasses', essential: true }
    )
  }

  if (season === 'monsoon' || isMountain) {
    clothing.push(
      { id: 'rain_poncho', name: 'Heavy waterproof rain poncho with hood', essential: true },
      { id: 'quick_dry', name: 'Quick-dry lightweight trousers', essential: false }
    )
  }

  const footwear = [
    { id: 'walking_shoes', name: 'Comfortable broken-in walking / trekking shoes with grip', essential: true },
    { id: 'slip_ons', name: 'Slip-on sandals / crocs for frequent temple shoe-stands', essential: true }
  ]

  const healthMedical = [
    { id: 'daily_prescriptions', name: '15-day supply of personal chronic medicines with doctor script', essential: true },
    { id: 'travel_kit', name: 'Motion sickness tablets (Avomine), Paracetamol & ORS sachets', essential: true },
    { id: 'pain_relief', name: 'Pain relief gel / Volini spray for walking fatigue', essential: true },
    { id: 'hand_sanitizer', name: 'Hand sanitizers and disinfectant wipes', essential: true }
  ]

  if (isMountain) {
    healthMedical.push(
      { id: 'diamox', name: 'Acetazolamide (Diamox) for altitude acclimatization (consult MD)', essential: true },
      { id: 'portable_oxygen', name: 'Small portable oxygen spray can for emergency high altitude', essential: false }
    )
  }

  const spiritual = [
    { id: 'gangajali', name: 'Brass / copper gangajali bottle for holy river water collection', essential: false },
    { id: 'rudraksha_mala', name: 'Japa mala / prayer books / pocket Hanuman Chalisa', essential: false },
    { id: 'small_cloth', name: 'Clean cotton asana / sitting cloth for temple rituals', essential: false }
  ]

  const gear = [
    { id: 'power_bank', name: '20,000mAh Power bank with charging cables', essential: true },
    { id: 'led_torch', name: 'LED mini torch for early morning Ghat aartis', essential: true },
    { id: 'water_bottle', name: 'Insulated stainless steel hot water flask', essential: true },
    { id: 'handy_backpack', name: 'Light 20L daypack for darshan queues', essential: true }
  ]

  if (isNepal) {
    gear.push(
      { id: 'currency_pouch', name: 'Separate secure zipper pouch for Passport & INR currency notes', essential: true }
    )
  }

  return { clothing, footwear, healthMedical, spiritual, gear }
}

// Generate WhatsApp Inquiry Link
export function getWhatsAppInquiryUrl(tripTitle, customDetails = '') {
  const phone = '918882027219'
  const message = encodeURIComponent(
    `Jai Shri Krishna! I am inquiring via Sonia Travels Planning Tools regarding *${tripTitle}*.\n${customDetails ? customDetails + '\n' : ''}Please provide available dates, group package pricing, and detailed itinerary.`
  )
  return `https://wa.me/${phone}?text=${message}`
}
