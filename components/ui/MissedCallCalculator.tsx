'use client'

import { useState } from 'react'
import { motion } from 'motion/react'

export function MissedCallCalculator() {
  const [calls, setCalls] = useState(400)
  const [missedRate, setMissedRate] = useState(30)
  const [ticketValue, setTicketValue] = useState(600)
  const closeRate = 40 // 40% close rate assumed in copy

  const missedCalls = Math.round(calls * (missedRate / 100))
  const lostLeads = Math.round(missedCalls * 0.5) // ~50% real opportunities
  const lostJobs = Math.round(lostLeads * (closeRate / 100))
  const lostRevenue = lostJobs * ticketValue

  return (
    <div className="w-full bg-neutral-900 rounded-2xl border border-neutral-800 p-8">
      <h3 className="text-2xl font-semibold text-white mb-6">Run your own numbers</h3>
      
      <div className="space-y-6 mb-8">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-neutral-400">Total calls per month</label>
            <span className="text-sm font-medium text-white">{calls}</span>
          </div>
          <input 
            type="range" min="50" max="2000" step="10" value={calls} 
            onChange={(e) => setCalls(Number(e.target.value))}
            className="w-full accent-white"
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-neutral-400">Missed call %</label>
            <span className="text-sm font-medium text-white">{missedRate}%</span>
          </div>
          <input 
            type="range" min="5" max="80" step="1" value={missedRate} 
            onChange={(e) => setMissedRate(Number(e.target.value))}
            className="w-full accent-white"
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-neutral-400">Average ticket value</label>
            <span className="text-sm font-medium text-white">${ticketValue.toLocaleString()}</span>
          </div>
          <input 
            type="range" min="50" max="5000" step="50" value={ticketValue} 
            onChange={(e) => setTicketValue(Number(e.target.value))}
            className="w-full accent-white"
          />
        </div>
      </div>

      <div className="bg-neutral-950 rounded-xl p-6 border border-neutral-800/50">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-sm text-neutral-500 mb-1">Estimated monthly revenue lost</p>
            <motion.p 
              key={lostRevenue}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-bold text-red-400"
            >
              -${lostRevenue.toLocaleString()}
            </motion.p>
          </div>
          <div className="text-right text-sm text-neutral-500 space-y-1">
            <p>{missedCalls} missed calls</p>
            <p>{lostLeads} real opportunities</p>
            <p>{lostJobs} lost jobs</p>
          </div>
        </div>
      </div>
    </div>
  )
}
