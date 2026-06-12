'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { PlanSelector } from '@/components/ui/PlanSelector'
import { AddOnSelector } from '@/components/ui/AddOnSelector'

const plansMap: Record<string, { monthly: number, oneTime: number }> = {
  launch: { monthly: 997, oneTime: 1500 },
  growth: { monthly: 1997, oneTime: 3000 },
  scale: { monthly: 3997, oneTime: 5000 },
}

export default function GetStarted() {
  const [planId, setPlanId] = useState('growth')
  const selectedPlan = plansMap[planId] || plansMap.growth

  return (
    <div className="flex flex-col items-center pb-32">
      {/* Hero */}
      <section className="w-full max-w-4xl px-4 pt-24 pb-16 sm:pt-32 text-center">
        <h1 className="text-4xl sm:text-6xl font-heading font-bold tracking-tight text-white mb-8">
          Start now. Guaranteed from day one.
        </h1>
        <p className="text-xl leading-relaxed text-white/70 max-w-3xl mx-auto mb-4">
          Pick a plan, check out, and we start building today — no sales call required.
        </p>
        <p className="text-lg text-white/50 bg-white/5 inline-block px-6 py-3 rounded-full border border-white/10">
          Every plan carries the same deal: <strong>booked appointments in your first 14 days (25 / 50 / 100 by tier), or your setup fee back.</strong>
        </p>
      </section>

      {/* Main Flow */}
      <section className="w-full max-w-6xl px-4 grid lg:grid-cols-[1.5fr_1fr] gap-16 items-start">
        <div className="space-y-16">
          {/* Step 1 */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-10 rounded-full bg-white text-black font-bold flex items-center justify-center text-xl shrink-0">1</span>
              <h2 className="text-3xl font-heading font-bold text-white">Choose your plan</h2>
            </div>
            <PlanSelector selected={planId} onSelect={setPlanId} />
            <div className="mt-6 text-right">
              <Link href="/pricing" target="_blank" className="text-sm text-blue-400 hover:underline">See full feature lists on Pricing ↗</Link>
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-10 rounded-full bg-white text-black font-bold flex items-center justify-center text-xl shrink-0">2</span>
              <h2 className="text-3xl font-heading font-bold text-white">Add what you need</h2>
            </div>
            <AddOnSelector 
              planId={planId} 
              baseMonthly={selectedPlan.monthly} 
              baseOneTime={selectedPlan.oneTime} 
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-12 lg:sticky lg:top-24">
          {/* Step 3 (Handled partly by AddOnSelector UI, but here we add the text guarantees) */}
          <div className="bg-[#05031b] border border-white/10 p-8 rounded-2xl">
            <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
              <span className="w-8 h-8 rounded-full bg-white text-black font-bold flex items-center justify-center shrink-0">3</span>
              <h2 className="text-2xl font-bold text-white">Check out</h2>
            </div>
            <ul className="space-y-4 text-white/70 text-sm">
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                <span><strong>No hidden fees.</strong> What you see is what you pay. Overages, if ever, are $15/booked appointment and $3/interaction — stated here so you never meet a surprise.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                <span><strong>Secure checkout</strong>, industry-standard payment processing.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                <span><strong>The guarantee applies from go-live.</strong> Miss your number at the agreed lead volume, and the setup fee comes back.</span>
              </li>
            </ul>
            <div className="mt-8 text-center text-sm italic text-white/50">
              Question first? <Link href="/contact" className="text-white hover:underline">Book a free 30-minute call</Link>
            </div>
          </div>

          {/* What happens next */}
          <div>
            <h3 className="text-xl font-bold mb-6">What happens the minute you pay</h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {[
                { title: 'Questionnaire lands instantly', desc: '~10 minutes on your services, hours, and booking rules.' },
                { title: 'You submit it', desc: 'The sooner it\'s in, the sooner your guarantee clock can start earning.' },
                { title: '60-minute onboarding call', desc: 'We finalize persona, integrations, and escalation rules together.' },
                { title: 'We build, test, launch', desc: '50+ simulated scenarios, QA sign-off, live in days.' },
                { title: 'The 14-day pilot starts booking', desc: 'Live dashboard; day-14 reconciliation; refund automatic if we miss.' },
              ].map((step, i) => (
                <div key={i} className="relative flex items-start gap-6">
                  <div className="w-10 h-10 rounded-full bg-[#05031b] border-2 border-white/20 flex items-center justify-center text-sm font-bold shrink-0 z-10">{i + 1}</div>
                  <div className="pt-2">
                    <h4 className="font-bold text-white">{step.title}</h4>
                    <p className="text-sm text-white/50">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why safe yes */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
            <h3 className="font-bold mb-4">Why this is a safe yes</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>• <strong>The risk is ours</strong> — setup fee is guaranteed in writing.</li>
              <li>• <strong>The work is ours</strong> — done-for-you build; you never touch config.</li>
              <li>• <strong>Pricing is outcome-aligned</strong> — booked appointments, never per min.</li>
              <li>• <strong>Not a fit?</strong> We'll tell you before you pay, not after.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
