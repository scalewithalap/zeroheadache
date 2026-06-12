'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'

export function AddOnSelector({ baseMonthly, baseOneTime, planId }: { baseMonthly: number, baseOneTime: number, planId: string }) {
  const [sources, setSources] = useState(0)
  const [locations, setLocations] = useState(0)
  const [voiceClone, setVoiceClone] = useState(false)
  const [annual, setAnnual] = useState(false)

  const isScale = planId === 'scale'
  const hasVoiceClone = voiceClone || isScale
  
  const additionalMonthly = (sources * 247) + (locations * 497)
  const finalMonthly = baseMonthly + additionalMonthly
  
  const annualTotal = finalMonthly * 11
  
  const additionalOneTime = (!isScale && voiceClone) ? 1497 : 0
  const finalOneTime = baseOneTime + additionalOneTime

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-xl border border-neutral-800 bg-neutral-900/30">
          <div>
            <h4 className="font-semibold text-white">Additional Lead Source</h4>
            <p className="text-sm text-neutral-500">+$247/mo per source</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setSources(Math.max(0, sources - 1))} className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center">-</button>
            <span className="w-4 text-center text-white">{sources}</span>
            <button onClick={() => setSources(sources + 1)} className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center">+</button>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl border border-neutral-800 bg-neutral-900/30">
          <div>
            <h4 className="font-semibold text-white">Additional Location</h4>
            <p className="text-sm text-neutral-500">+$497/mo per location</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setLocations(Math.max(0, locations - 1))} className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center">-</button>
            <span className="w-4 text-center text-white">{locations}</span>
            <button onClick={() => setLocations(locations + 1)} className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center">+</button>
          </div>
        </div>

        <div 
          onClick={() => !isScale && setVoiceClone(!voiceClone)}
          className={`flex items-center justify-between p-4 rounded-xl border transition-colors ${
            hasVoiceClone ? 'border-white bg-white/5' : 'border-neutral-800 bg-neutral-900/30'
          } ${isScale ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-neutral-700'}`}
        >
          <div>
            <h4 className="font-semibold text-white">Custom Voice Clone & Persona</h4>
            <p className="text-sm text-neutral-500">
              {isScale ? 'Included in SCALE plan' : '+$1,497 one-time'}
            </p>
          </div>
          <div className={`w-5 h-5 rounded flex items-center justify-center border ${hasVoiceClone ? 'border-white bg-white' : 'border-neutral-600'}`}>
            {hasVoiceClone && <Check className="w-3 h-3 text-black" />}
          </div>
        </div>

        <div 
          onClick={() => setAnnual(!annual)}
          className={`flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer ${
            annual ? 'border-white bg-white/5' : 'border-neutral-800 bg-neutral-900/30 hover:border-neutral-700'
          }`}
        >
          <div>
            <h4 className="font-semibold text-white">Pay Annually (1 Month Free)</h4>
            <p className="text-sm text-neutral-500">Save ${finalMonthly.toLocaleString()} per year</p>
          </div>
          <div className={`w-5 h-5 rounded flex items-center justify-center border ${annual ? 'border-white bg-white' : 'border-neutral-600'}`}>
            {annual && <Check className="w-3 h-3 text-black" />}
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 sticky bottom-4 shadow-2xl z-10">
        <h3 className="text-lg font-semibold text-white mb-4 border-b border-neutral-800 pb-2">Order Summary</h3>
        
        <div className="space-y-2 mb-6 text-sm text-neutral-300">
          <div className="flex justify-between">
            <span>{planId.toUpperCase()} Plan (Monthly)</span>
            <span>${baseMonthly.toLocaleString()}</span>
          </div>
          {sources > 0 && (
            <div className="flex justify-between">
              <span>{sources}x Additional Sources</span>
              <span>${(sources * 247).toLocaleString()}</span>
            </div>
          )}
          {locations > 0 && (
            <div className="flex justify-between">
              <span>{locations}x Additional Locations</span>
              <span>${(locations * 497).toLocaleString()}</span>
            </div>
          )}
          
          <div className="flex justify-between pt-2 mt-2 border-t border-neutral-800">
            <span>Monthly Total</span>
            <span className="text-white font-medium">${finalMonthly.toLocaleString()}</span>
          </div>

          <div className="flex justify-between mt-4">
            <span>Setup Fee (One-time)</span>
            <span>${baseOneTime.toLocaleString()}</span>
          </div>
          {voiceClone && !isScale && (
            <div className="flex justify-between">
              <span>Voice Clone (One-time)</span>
              <span>$1,497</span>
            </div>
          )}
          
          <div className="flex justify-between pt-2 mt-2 border-t border-neutral-800">
            <span>One-time Total</span>
            <span className="text-white font-medium">${finalOneTime.toLocaleString()}</span>
          </div>
        </div>

        {annual && (
          <div className="bg-green-500/10 text-green-400 p-3 rounded-lg text-sm mb-6 flex justify-between items-center">
            <span>Annual Prepay Selected</span>
            <span className="font-bold">${annualTotal.toLocaleString()} / yr</span>
          </div>
        )}

        <button className="w-full py-4 rounded-xl bg-white text-black font-bold text-lg hover:bg-neutral-200 transition-colors">
          Proceed to Checkout
        </button>
        <p className="text-xs text-neutral-500 text-center mt-3">
          Secure checkout. The 14-day guarantee applies from go-live.
        </p>
      </div>
    </div>
  )
}
