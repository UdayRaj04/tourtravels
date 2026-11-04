import SEO from '../components/SEO'
import { useState, useMemo } from 'react'
import { trips } from '../data/trips'
import FindMyYatra from '../components/tools/FindMyYatra'
import DistanceRoutePlanner from '../components/tools/DistanceRoutePlanner'
import BestTimeToVisit from '../components/tools/BestTimeToVisit'
import DocumentChecklist from '../components/tools/DocumentChecklist'
import BudgetPlanner from '../components/tools/BudgetPlanner'
import DepartureCalendar from '../components/tools/DepartureCalendar'
import PackingList from '../components/tools/PackingList'
import SeniorReadiness from '../components/tools/SeniorReadiness'
import ItineraryDuration from '../components/tools/ItineraryDuration'
import WeatherSafety from '../components/tools/WeatherSafety'

const HERO_IMG = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80'

const planningTools = [
  { id: 'find-my-yatra', title: 'Find My Yatra Quiz', description: 'Answer family travel questions around days, budget, comfort, walking level, and interest to get a ranked yatra match.', category: 'Decision & Match', icon: '🎯', badge: 'Popular' },
  { id: 'distance-route-planner', title: 'Distance & Route Planner', description: 'Compare route effort, starting city, gateway, buffer days, walking load, and major travel legs before planning leave days.', category: 'Route & Distance', icon: '🗺️', badge: 'Essential' },
  { id: 'best-time-to-visit', title: 'Best Time To Visit', description: 'Compare month-by-month comfort, crowd level, preferred windows, and practical weather notes for popular pilgrimage circuits.', category: 'Season & Dates', icon: '🌤️', badge: 'Guide' },
  { id: 'document-checklist', title: 'Document Checklist Generator', description: 'Prepare essential documents, identity proofs, medical certificates, and registration slips for your yatra.', category: 'Safety & Senior Care', icon: '📋', badge: 'Checklist' },
  { id: 'budget-planner', title: 'Yatra Budget Planner', description: 'Estimate route-wise package cost using traveler count, room preference, and transport style.', category: 'Budget & Duration', icon: '💰', badge: 'Calculator' },
  { id: 'departure-calendar', title: 'Yatra Departure Calendar', description: 'Browse upcoming yatra months, dates, seats, and route links in one calendar-style tool.', category: 'Season & Dates', icon: '📅', badge: 'Calendar' },
  { id: 'packing-list', title: 'Yatra Packing List', description: 'Interactive packing checklist tailored for high-altitude mountain yatras or plains circuits.', category: 'Safety & Senior Care', icon: '🎒', badge: 'Interactive' },
  { id: 'senior-readiness', title: 'Senior Citizen Readiness Assessment', description: 'Assess walking readiness, medical precautions, oxygen assistance, and physical preparation before booking.', category: 'Safety & Senior Care', icon: '🤲', badge: 'Senior Care' },
  { id: 'itinerary-duration', title: 'Itinerary vs. Duration Finder', description: 'Find which circuit fits best into your available vacation days (5 days, 8 days, or 12 days).', category: 'Budget & Duration', icon: '⏱️', badge: 'Duration' },
  { id: 'weather-safety', title: 'Weather & Safety Advisory', description: 'Current weather tips, clothing recommendations, and mountain safety advisories for Himalayan routes.', category: 'Safety & Senior Care', icon: '🏔️', badge: 'Safety' }
]

const categories = ['All Utilities', 'Decision & Match', 'Route & Distance', 'Season & Dates', 'Budget & Duration', 'Safety & Senior Care']

export default function ToolsPage() {
  const [activeTool, setActiveTool] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All Utilities')

  const filteredTools = useMemo(() => {
    if (selectedCategory === 'All Utilities') return planningTools
    return planningTools.filter((t) => t.category === selectedCategory)
  }, [selectedCategory])

  const currentToolObject = planningTools.find((t) => t.id === activeTool)

  const renderToolComponent = () => {
    switch (activeTool) {
      case 'find-my-yatra': return <FindMyYatra onBack={() => setActiveTool(null)} />
      case 'distance-route-planner': return <DistanceRoutePlanner onBack={() => setActiveTool(null)} />
      case 'best-time-to-visit': return <BestTimeToVisit onBack={() => setActiveTool(null)} />
      case 'document-checklist': return <DocumentChecklist onBack={() => setActiveTool(null)} />
      case 'budget-planner': return <BudgetPlanner onBack={() => setActiveTool(null)} />
      case 'departure-calendar': return <DepartureCalendar onBack={() => setActiveTool(null)} />
      case 'packing-list': return <PackingList onBack={() => setActiveTool(null)} />
      case 'senior-readiness': return <SeniorReadiness onBack={() => setActiveTool(null)} />
      case 'itinerary-duration': return <ItineraryDuration onBack={() => setActiveTool(null)} />
      case 'weather-safety': return <WeatherSafety onBack={() => setActiveTool(null)} />
      default: return null
    }
  }

  return (
    <div className="relative z-10 min-h-screen bg-[#fffbf3]/75 backdrop-blur-md pb-20">
      <SEO
        title="Sonia Travels | Planning Tools & Calculators "
        description="Free yatra budget calculator, packing checklists, senior readiness guide, best time to visit comparison, and route planners."
        canonical="/tools"
      />
      {/* ── Hero Banner ── */}
      <section className="relative flex items-end overflow-hidden bg-[#081847] backdrop-blur-md py-16 lg:py-20 ">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <img src='/images/1082.jpg' alt="Planning Tools" className="w-full h-full object-cover opacity-50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 text-center w-full">
          <p className="text-[#ffad13] text-[0.62rem] font-bold uppercase tracking-[0.48em] mb-3">
            Sonia Travels Interactive Suite
          </p>
          <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-normal" style={{ fontFamily: 'Cinzel, serif' }}>
            Pilgrimage Decision Tools
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            Calculators, packing checklists, weather advisories, and budget estimators designed for families planning fixed departure yatras from Delhi.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-[#ffad13] text-xs font-bold border border-white/15">
              ⚡ 10 Dynamic Calculators
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-semibold border border-white/15">
              🛕 {trips.length} Active Yatra Packages Connected
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-semibold border border-white/15">
              ✓ Auto-Sync with trips.js
            </span>
          </div>
        </div>
        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 h-8 overflow-hidden">
          <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,32 C360,0 1080,0 1440,32 L1440,32 L0,32 Z" fill="#fffbf3" fillOpacity="0.75" />
          </svg>
        </div>
      </section>

      {/* ── Active Tool Interactive View or Tools Grid ── */}
      {activeTool ? (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">
          {/* Tool Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white/85 p-4 rounded-2xl border border-[#e8dcc8] shadow-sm backdrop-blur-md">
            <button
              onClick={() => setActiveTool(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#081847] text-white text-xs font-bold hover:bg-[#c4522a] transition-colors shadow-sm"
            >
              ← Back to All 10 Tools
            </button>
            {currentToolObject && (
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#c4522a] bg-[#fff8ef] px-3 py-1 rounded-full border border-[#e8dcc8]">
                  {currentToolObject.category}
                </span>
                <span className="text-sm font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
                  {currentToolObject.title}
                </span>
              </div>
            )}
          </div>

          {/* Active Tool Render */}
          <div className="bg-white/90 rounded-3xl border border-[#e8dcc8] shadow-2xl p-6 sm:p-10 backdrop-blur-xl">
            {renderToolComponent()}
          </div>
        </section>
      ) : (
        /* ── Tools Grid View ── */
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-[linear-gradient(135deg,#f47c20,#c4522a)] text-white shadow-md'
                    : 'bg-white/90 text-[#60687a] hover:text-[#081847] border border-[#e8dcc8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 10 Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className="group bg-white/90 p-7 rounded-3xl border border-[#e8dcc8] shadow-[0_10px_30px_rgba(196,82,42,0.06)] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between backdrop-blur-md relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f47c20] to-[#c4522a] text-white text-xl flex items-center justify-center shadow-md">
                      {tool.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-[#fff8ef] text-[#c4522a] px-3 py-1 rounded-full border border-[#e8dcc8]">
                      {tool.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#081847] group-hover:text-[#c4522a] transition-colors mb-2" style={{ fontFamily: 'Cinzel, serif' }}>
                    {tool.title}
                  </h3>
                  <p className="text-[#60687a] text-sm leading-relaxed mb-6">
                    {tool.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#e8dcc8]/60 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#60687a] group-hover:text-[#081847] transition-colors">
                    {tool.category}
                  </span>
                  <span className="text-xs font-bold text-[#c4522a] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Launch Tool →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
