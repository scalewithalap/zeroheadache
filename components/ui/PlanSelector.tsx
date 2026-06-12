'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'

const plans = [
  { id: 'launch', name: 'LAUNCH', monthly: 997, oneTime: 1500, guarantee: '25 booked appts' },
  { id: 'growth', name: 'GROWTH', monthly: 1997, oneTime: 3000, guarantee: '50 booked appts', recommended: true },
  { id: 'scale', name: 'SCALE', monthly: 3997, oneTime: 5000, guarantee: '100 booked appts' },
]

export function PlanSelector({ selected, onSelect }: { selected: string, onSelect: (id: string) => void }) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search)
      const tier = urlParams.get('tier')
      if (tier && plans.some(p => p.id === tier)) {
        onSelect(tier)
      }
    }
  }, [onSelect])

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {plans.map((plan) => (
        <div 
          key={plan.id}
          onClick={() => onSelect(plan.id)}
          className={`relative rounded-2xl border p-6 cursor-pointer transition-all duration-300 ${
            selected === plan.id 
              ? 'border-white bg-white/5' 
              : 'border-neutral-800 bg-neutral-900/50 hover:border-neutral-700'
          }`}
        >
          {plan.recommended && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              ★ Recommended
            </div>
          )}
          
          <div className="flex justify-between items-start mb-4 mt-2">
            <h3 className="font-bold text-lg text-white">{plan.name}</h3>
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selected === plan.id ? 'border-white bg-white' : 'border-neutral-600'}`}>
              {selected === plan.id && <Check className="w-3 h-3 text-black" />}
            </div>
          </div>
          
          <div className="mb-4">
            <p className="text-3xl font-bold text-white">${plan.monthly.toLocaleString()}<span className="text-sm font-normal text-neutral-500">/mo</span></p>
            <p className="text-sm text-neutral-400 mt-1">+${plan.oneTime.toLocaleString()} one-time setup</p>
          </div>
          
          <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800">
            <p className="text-xs text-neutral-400 font-medium">14-DAY GUARANTEE</p>
            <p className="text-sm font-bold text-white mt-1">{plan.guarantee}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
