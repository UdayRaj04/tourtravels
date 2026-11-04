import React, { useState, useMemo } from 'react'
import { getAllEnrichedTrips, formatINR, getWhatsAppInquiryUrl } from '../../utils/dynamicToolsHelper'
import { Calculator, IndianRupee, PieChart, Plus, Minus, Download, Users, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react'

export default function BudgetPlanner({ onBack }) {
  const allTrips = useMemo(() => getAllEnrichedTrips(), [])
  const [selectedTripId, setSelectedTripId] = useState(allTrips[0]?.id || '')
  const [groupSize, setGroupSize] = useState(4)
  const [comfort, setComfort] = useState('standard')
  const [customExpenses, setCustomExpenses] = useState([])

  const currentTrip = useMemo(() => {
    return allTrips.find(t => t.id === selectedTripId) || allTrips[0]
  }, [allTrips, selectedTripId])

  const tierMultiplier = comfort === 'economy' ? 0.82 : comfort === 'premium' ? 1.45 : 1.0

  // Category breakdown calculation
  const categoryCosts = useMemo(() => {
    if (!currentTrip) return {}
    const base = currentTrip.cleanPrice * tierMultiplier
    return {
      transport: Math.round(base * 0.35),
      accommodation: Math.round(base * 0.30),
      meals: Math.round(base * 0.18),
      darshanGuide: Math.round(base * 0.07),
      permitsInsurance: Math.round(base * 0.05),
      miscTaxes: Math.round(base * 0.05)
    }
  }, [currentTrip, tierMultiplier])

  const basePerPerson = useMemo(() => {
    return Object.values(categoryCosts).reduce((acc, c) => acc + c, 0)
  }, [categoryCosts])

  const customTotal = useMemo(() => {
    return customExpenses.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0)
  }, [customExpenses])

  const totalBudget = basePerPerson * groupSize + customTotal
  const finalPerPerson = Math.round(totalBudget / Math.max(1, groupSize))

  // Custom expenses handlers
  const addCustomExpense = () => {
    setCustomExpenses([...customExpenses, { name: '', amount: '' }])
  }

  const updateCustomExpense = (index, field, value) => {
    const updated = [...customExpenses]
    updated[index] = { ...updated[index], [field]: value }
    setCustomExpenses(updated)
  }

  const removeCustomExpense = (index) => {
    setCustomExpenses(customExpenses.filter((_, i) => i !== index))
  }

  const waUrl = useMemo(() => {
    if (!currentTrip) return ''
    const msg = `Budget Estimate Breakdown:\n• Trip: ${currentTrip.title}\n• Group Size: ${groupSize} Persons\n• Comfort Level: ${comfort.toUpperCase()}\n• Per Person: ${formatINR(finalPerPerson)}\n• Estimated Total: ${formatINR(totalBudget)}`
    return getWhatsAppInquiryUrl(currentTrip.title, msg)
  }, [currentTrip, groupSize, comfort, finalPerPerson, totalBudget])

  const handlePrint = () => {
    window.print()
  }

  if (!currentTrip) return null

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ecfdf5] border border-emerald-300 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Calculator className="w-4 h-4 text-emerald-600" />
          Interactive Cost & Budget Estimator
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
          Pilgrimage Budget Planner
        </h2>
        <p className="text-[#60687a] text-sm max-w-xl mx-auto mt-2">
          Select any of our {allTrips.length} active pilgrimage circuits to calculate realistic itemized budgets for transport, hotel rooms, meals, and permits.
        </p>
      </div>

      {/* Main Controls Card */}
      <div className="bg-white/95 border border-[#e8dcc8] rounded-3xl p-6 sm:p-8 shadow-xl mb-8 backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Trip Selector */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide">
              Select Yatra Circuit
            </label>
            <select
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="w-full bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-4 py-3 text-sm font-semibold text-[#081847] focus:outline-none focus:border-[#f47c20] transition-colors"
            >
              {allTrips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.duration} - {formatINR(t.cleanPrice)})
                </option>
              ))}
            </select>
          </div>

          {/* Group Size */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide">
              Travelers / Group Size
            </label>
            <div className="flex items-center gap-3 bg-[#fffbf3] border border-[#e8dcc8] rounded-xl p-1.5">
              <button
                type="button"
                onClick={() => setGroupSize(Math.max(1, groupSize - 1))}
                className="w-10 h-10 rounded-lg bg-white border border-[#e8dcc8] text-[#081847] hover:bg-[#fff0db] flex items-center justify-center font-bold transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <div className="flex-1 text-center font-bold text-lg text-[#081847]">
                {groupSize} <span className="text-xs font-normal text-[#60687a]">Pilgrims</span>
              </div>
              <button
                type="button"
                onClick={() => setGroupSize(Math.min(50, groupSize + 1))}
                className="w-10 h-10 rounded-lg bg-white border border-[#e8dcc8] text-[#081847] hover:bg-[#fff0db] flex items-center justify-center font-bold transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Comfort Tier */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#081847] mb-2 tracking-wide">
              Comfort Tier
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-[#fffbf3] border border-[#e8dcc8] p-1.5 rounded-xl">
              <button
                type="button"
                onClick={() => setComfort('economy')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  comfort === 'economy'
                    ? 'bg-[#081847] text-white shadow-sm'
                    : 'text-[#60687a] hover:text-[#081847]'
                }`}
              >
                Economy
              </button>
              <button
                type="button"
                onClick={() => setComfort('standard')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  comfort === 'standard'
                    ? 'bg-[#f47c20] text-white shadow-sm'
                    : 'text-[#60687a] hover:text-[#081847]'
                }`}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() => setComfort('premium')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  comfort === 'premium'
                    ? 'bg-[#c4522a] text-white shadow-sm'
                    : 'text-[#60687a] hover:text-[#081847]'
                }`}
              >
                Executive
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Breakdown vs Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        {/* Left Column: Itemized Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#e8dcc8]">
              <div>
                <h3 className="text-lg font-bold text-[#081847]" style={{ fontFamily: 'Cinzel, serif' }}>
                  {currentTrip.title}
                </h3>
                <p className="text-xs text-[#60687a]">{currentTrip.duration} • Quoted from Delhi Karol Bagh Hub</p>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#fff4e5] text-[#c4522a] border border-[#f47c20]/30">
                {comfort.toUpperCase()} TIER
              </span>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#fffbf3] border border-[#f0e4d2]">
                <div>
                  <h4 className="text-xs font-bold text-[#081847]">AC Group Transportation</h4>
                  <p className="text-[11px] text-[#60687a]">Tempo Traveller / Mini Coach with experienced mountain driver</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-[#081847]">{formatINR(categoryCosts.transport * groupSize)}</div>
                  <div className="text-[10px] text-[#8c94a5]">{formatINR(categoryCosts.transport)} / person</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#fffbf3] border border-[#f0e4d2]">
                <div>
                  <h4 className="text-xs font-bold text-[#081847]">Verified 3-Star Hotel Accommodation</h4>
                  <p className="text-[11px] text-[#60687a]">Double / Triple sharing clean rooms with attached hot water baths</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-[#081847]">{formatINR(categoryCosts.accommodation * groupSize)}</div>
                  <div className="text-[10px] text-[#8c94a5]">{formatINR(categoryCosts.accommodation)} / person</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#fffbf3] border border-[#f0e4d2]">
                <div>
                  <h4 className="text-xs font-bold text-[#081847]">Satvik & Pure Vegetarian Meals</h4>
                  <p className="text-[11px] text-[#60687a]">Morning breakfast & hot traditional dinner as per package plan</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-[#081847]">{formatINR(categoryCosts.meals * groupSize)}</div>
                  <div className="text-[10px] text-[#8c94a5]">{formatINR(categoryCosts.meals)} / person</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#fffbf3] border border-[#f0e4d2]">
                <div>
                  <h4 className="text-xs font-bold text-[#081847]">Temple Darshan & Aarti Coordination</h4>
                  <p className="text-[11px] text-[#60687a]">Local pujari guidance, VIP lines support where arranged</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-[#081847]">{formatINR(categoryCosts.darshanGuide * groupSize)}</div>
                  <div className="text-[10px] text-[#8c94a5]">{formatINR(categoryCosts.darshanGuide)} / person</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#fffbf3] border border-[#f0e4d2]">
                <div>
                  <h4 className="text-xs font-bold text-[#081847]">Permits, Yatra Registration & Support</h4>
                  <p className="text-[11px] text-[#60687a]">Biometric pass assistance, 24x7 control room dispatch</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-[#081847]">{formatINR(categoryCosts.permitsInsurance * groupSize)}</div>
                  <div className="text-[10px] text-[#8c94a5]">{formatINR(categoryCosts.permitsInsurance)} / person</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#fffbf3] border border-[#f0e4d2]">
                <div>
                  <h4 className="text-xs font-bold text-[#081847]">Tolls, State Permits & Driver Batta</h4>
                  <p className="text-[11px] text-[#60687a]">Interstate taxes, green cess, night allowances included</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-[#081847]">{formatINR(categoryCosts.miscTaxes * groupSize)}</div>
                  <div className="text-[10px] text-[#8c94a5]">{formatINR(categoryCosts.miscTaxes)} / person</div>
                </div>
              </div>
            </div>
          </div>

          {/* Custom Expenses Adder */}
          <div className="bg-white border border-[#e8dcc8] rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-bold text-[#081847]">Add Custom or Optional Expenses</h4>
                <p className="text-xs text-[#60687a]">E.g. Kedarnath Helicopter ticket, Special Sankalp Puja, Flights</p>
              </div>
              <button
                type="button"
                onClick={addCustomExpense}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#081847] text-white text-xs font-bold hover:bg-[#c4522a] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Item
              </button>
            </div>

            {customExpenses.length === 0 ? (
              <p className="text-xs text-[#8c94a5] italic py-2">
                No custom expenses added yet. Click &quot;Add Item&quot; if you want to include optional helicopter rides, VIP puja, or personal rail/flight tickets.
              </p>
            ) : (
              <div className="space-y-3">
                {customExpenses.map((exp, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <input
                      type="text"
                      placeholder="Expense description (e.g. Helicopter booking)"
                      value={exp.name}
                      onChange={(e) => updateCustomExpense(idx, 'name', e.target.value)}
                      className="flex-1 bg-[#fffbf3] border border-[#e8dcc8] rounded-xl px-3.5 py-2 text-xs font-medium text-[#081847] focus:outline-none focus:border-[#f47c20]"
                    />
                    <div className="relative w-36">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#60687a]">₹</span>
                      <input
                        type="number"
                        placeholder="Amount"
                        value={exp.amount}
                        onChange={(e) => updateCustomExpense(idx, 'amount', e.target.value)}
                        className="w-full pl-7 pr-3 py-2 bg-[#fffbf3] border border-[#e8dcc8] rounded-xl text-xs font-bold text-[#081847] focus:outline-none focus:border-[#f47c20]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCustomExpense(idx)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Grand Total & Booking Action */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-[#081847] to-[#142866] text-white rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="inline-flex items-center gap-2 text-[#ffad13] text-xs font-bold uppercase tracking-wider mb-4">
              <PieChart className="w-4 h-4" /> Total Estimated Investment
            </div>

            <div className="mb-6">
              <div className="text-xs text-white/70">Total for {groupSize} Pilgrims ({comfort.toUpperCase()})</div>
              <div className="text-3xl sm:text-4xl font-bold text-white mt-1">
                {formatINR(totalBudget)}
              </div>
              <div className="inline-block mt-2 px-3 py-1 rounded-full bg-white/10 text-xs text-[#ffad13] font-semibold border border-white/10">
                ≈ {formatINR(finalPerPerson)} per person
              </div>
            </div>

            {/* Payment Milestone Schedule */}
            <div className="space-y-3 pt-4 border-t border-white/15 text-xs">
              <div className="font-bold uppercase tracking-wider text-white/90 mb-2">
                Standard Booking Milestones:
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>1. Booking Advance Token (30%):</span>
                <span className="font-bold text-white">{formatINR(Math.round(totalBudget * 0.3))}</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>2. Before Vehicle Departure (50%):</span>
                <span className="font-bold text-white">{formatINR(Math.round(totalBudget * 0.5))}</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>3. On Hotel Check-in / Mid Yatra (20%):</span>
                <span className="font-bold text-white">{formatINR(Math.round(totalBudget * 0.2))}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 mt-8">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all shadow-lg shadow-emerald-950/20"
              >
                <MessageCircle className="w-4 h-4" /> Send Estimate on WhatsApp
              </a>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Print Estimate
                </button>
                <a
                  href={currentTrip.detailUrl || `/trips/${currentTrip.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors"
                >
                  View Details <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Transparency Ribbon */}
          <div className="bg-[#fffbf3] border border-[#e8dcc8] rounded-2xl p-5 text-xs text-[#60687a] space-y-2">
            <div className="flex items-center gap-2 text-[#081847] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#f47c20]" />
              Sonia Travels Transparency Guarantee
            </div>
            <p>
              • No hidden fees. Prices include commercial vehicle permits, driver accommodation, and fuel.
            </p>
            <p>
              • Rates subject to peak festival dates (Diwali, Chardham opening, Janmashtami). Call <strong>+91 88820 27219</strong> for customized private quotes.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
