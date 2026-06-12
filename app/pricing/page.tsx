import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pricing & Plans | Scale with Alap',
  description: 'Three transparent plans from $997/mo, every one backed by the same guarantee: booked appointments in your first 14 days or your setup fee back.',
}

export default function Pricing() {
  return (
    <div className="flex flex-col items-center pb-32">
      {/* Hero */}
      <section className="w-full max-w-4xl px-4 pt-24 pb-16 sm:pt-32 text-center">
        <h1 className="text-4xl sm:text-6xl font-heading font-bold tracking-tight text-white mb-8">
          Every plan comes with the same deal
        </h1>
        <p className="text-xl leading-relaxed text-white/70 max-w-3xl mx-auto mb-12">
          <strong>Booked appointments in your first 14 days — 25, 50, or 100 by tier — or your setup fee back.</strong> Not a free trial: the system is live and booking from day one. That's the promise. Here's the price.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/get-started" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-neutral-200 transition-colors">
            Get Started
          </Link>
          <Link href="/contact" className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-white/10 transition-colors">
            Book a Call
          </Link>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="w-full max-w-7xl px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* LAUNCH */}
          <div className="bg-[#05031b] border border-white/10 rounded-3xl p-8 flex flex-col">
            <h3 className="text-2xl font-bold text-white mb-2">LAUNCH</h3>
            <p className="text-white/50 text-sm mb-6 h-10">Owner-operators and single-location businesses.</p>
            <div className="mb-6">
              <span className="text-5xl font-black text-white">$997</span><span className="text-white/50">/mo</span>
              <p className="text-white/50 mt-2 text-sm">+$1,500 one-time setup</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 mb-8">
              <p className="text-xs text-white/50 font-bold uppercase tracking-wider mb-1">Guarantee</p>
              <p className="text-lg font-bold text-white">25 booked appointments in 14 days</p>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Up to <strong>100 booked appointments</strong> / month</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Up to <strong>500 inbound interactions</strong> / month</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>2</strong> lead-source integrations</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> 75+ languages</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Single calendar integration</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Monthly performance review</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Email + chat support</li>
            </ul>
            <div className="space-y-3">
              <Link href="/get-started?tier=launch" className="block text-center w-full py-4 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-colors">
                Get Started
              </Link>
              <Link href="/contact" className="block text-center w-full py-4 text-white/50 hover:text-white transition-colors text-sm">
                Book a Call
              </Link>
            </div>
          </div>

          {/* GROWTH */}
          <div className="bg-[#0a0726] border border-blue-500 rounded-3xl p-8 flex flex-col relative shadow-[0_0_40px_rgba(59,130,246,0.15)] transform lg:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
              ★ Recommended
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">GROWTH</h3>
            <p className="text-white/50 text-sm mb-6 h-10">Growing teams that need routing, recovery, and custom rules.</p>
            <div className="mb-6">
              <span className="text-5xl font-black text-white">$1,997</span><span className="text-white/50">/mo</span>
              <p className="text-white/50 mt-2 text-sm">+$3,000 one-time setup</p>
            </div>
            <div className="bg-blue-500/10 rounded-xl p-4 mb-8 border border-blue-500/20">
              <p className="text-xs text-blue-400 font-bold uppercase tracking-wider mb-1">Guarantee</p>
              <p className="text-lg font-bold text-white">50 booked appointments in 14 days</p>
            </div>
            <p className="text-sm font-bold text-white mb-4">Everything in Launch, plus:</p>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Up to <strong>250 booked appointments</strong> / month</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Up to <strong>1,250 inbound interactions</strong> / month</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>5</strong> lead-source integrations</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>Missed-opportunity recovery</strong> workflow</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>Multi-calendar + team routing</strong></li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>Custom qualification rules</strong></li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Bi-weekly performance review</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Priority support + dedicated Slack</li>
            </ul>
            <div className="space-y-3">
              <Link href="/get-started?tier=growth" className="block text-center w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-neutral-200 transition-colors">
                Get Started
              </Link>
              <Link href="/contact" className="block text-center w-full py-4 text-white/50 hover:text-white transition-colors text-sm">
                Book a Call
              </Link>
            </div>
          </div>

          {/* SCALE */}
          <div className="bg-[#05031b] border border-white/10 rounded-3xl p-8 flex flex-col">
            <h3 className="text-2xl font-bold text-white mb-2">SCALE</h3>
            <p className="text-white/50 text-sm mb-6 h-10">Multi-location and multi-brand operations.</p>
            <div className="mb-6">
              <span className="text-5xl font-black text-white">$3,997</span><span className="text-white/50">/mo</span>
              <p className="text-white/50 mt-2 text-sm">+$5,000 one-time setup</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 mb-8">
              <p className="text-xs text-white/50 font-bold uppercase tracking-wider mb-1">Guarantee</p>
              <p className="text-lg font-bold text-white">100 booked appointments in 14 days</p>
            </div>
            <p className="text-sm font-bold text-white mb-4">Everything in Growth, plus:</p>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Up to <strong>600 booked appointments</strong> / month</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Up to <strong>3,000 inbound interactions</strong> / month</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>15</strong> lead-source integrations</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>Custom voice clone + branded persona</strong></li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>Dedicated CRM/PMS integration</strong></li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> <strong>Multi-location + multi-brand routing</strong></li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Weekly performance review</li>
              <li className="flex gap-3 text-white/70"><Check className="w-5 h-5 text-blue-400 shrink-0" /> Dedicated Customer Success Manager</li>
            </ul>
            <div className="space-y-3">
              <Link href="/get-started?tier=scale" className="block text-center w-full py-4 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-colors">
                Get Started
              </Link>
              <Link href="/contact" className="block text-center w-full py-4 text-white/50 hover:text-white transition-colors text-sm">
                Book a Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons & Overages */}
      <section className="w-full max-w-5xl px-4 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-8">Add-ons</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-white/80">Additional lead source</span>
              <strong className="text-white">$247/mo <span className="text-white/50 font-normal">per source</span></strong>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-white/80">Additional business location</span>
              <strong className="text-white">$497/mo <span className="text-white/50 font-normal">per location</span></strong>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-white/80">Custom voice clone & persona<br/><span className="text-sm text-white/50">Launch & Growth — included in Scale</span></span>
              <strong className="text-white">$1,497 <span className="text-white/50 font-normal">one-time</span></strong>
            </div>
            <div className="flex justify-between items-center pb-4">
              <span className="text-white/80 font-bold text-green-400">Annual prepay</span>
              <strong className="text-white">1 month free</strong>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-8">If you grow past your plan</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            Nothing breaks, nothing's hidden: <strong>$15</strong> per booked appointment and <strong>$3</strong> per inbound interaction above your cap. 
          </p>
          <p className="text-white/70 leading-relaxed">
            Consistently over? We'll proactively move you to the plan that saves you money. We win when you win.
          </p>
        </div>
      </section>

      {/* The Receipt & Invoices */}
      <section className="w-full bg-white/5 py-24 px-4 border-y border-white/10">
        <div className="max-w-4xl mx-auto space-y-16">
          <div>
            <h2 className="text-3xl font-heading font-bold mb-6">The receipt: what a plan costs vs. what it recovers</h2>
            <p className="text-white/70 leading-relaxed text-lg">
              A worked example on Launch ($997/mo): local businesses miss ~27% of calls on average, and most voicemail callers never call back (62–85%). If recovering those calls books you just <strong>a handful of $100+ jobs a month</strong>, the plan has paid for itself — and a single high-ticket save (an HVAC install averages ~$17,000) covers months.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#05031b] p-8 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-4">What the words on your invoice mean</h3>
              <ul className="space-y-4 text-white/70">
                <li><strong>Booked appointment</strong> = a confirmed appointment the system puts on your calendar.</li>
                <li><strong>Inbound interaction</strong> = one conversation a customer starts with you, on any channel. A quick follow-up text minutes later is the same interaction, not a new one.</li>
              </ul>
              <p className="mt-6 font-bold text-white">You pay for outcomes and conversations — never per minute, never per message.</p>
            </div>
            <div className="bg-[#05031b] p-8 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-4">What's NOT included</h3>
              <p className="text-white/70 leading-relaxed">
                Marketing, paid ads, SEO, landing pages, and lead generation are <strong>out of scope — on purpose.</strong>
              </p>
              <p className="text-white/70 leading-relaxed mt-4 border-l-4 border-red-500 pl-4 py-2 bg-red-500/10">
                We convert the demand you already have. If your phone isn't ringing, don't buy this; fix demand first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="w-full max-w-4xl px-4 py-24">
        <h2 className="text-3xl font-heading font-bold mb-12 text-center">Pricing FAQ</h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold mb-2">Can I buy without a sales call?</h3>
            <p className="text-white/70 leading-relaxed">Yes — choose a plan and check out. The only call is your 60-minute onboarding session.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">What happens after I pay?</h3>
            <p className="text-white/70 leading-relaxed">Questionnaire → 60-minute call → we build, test, and launch in days. The guarantee clock starts at go-live.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">How does billing work?</h3>
            <p className="text-white/70 leading-relaxed">One-time setup + monthly (or annual with 1 month free). Overages billed transparently at the rates above.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Contract and cancellation?</h3>
            <p className="text-white/70 leading-relaxed">Month-to-month after the initial pilot, or standard annual terms. Cancel anytime.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">What's in the setup fee?</h3>
            <p className="text-white/70 leading-relaxed">Discovery, business-rules capture, persona design, integrations, 50+ tested scenarios, go-live — and it's the fee the guarantee refunds if we miss your number.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full text-center pb-16">
        <h2 className="text-4xl font-heading font-bold mb-8">Ready when you are</h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/get-started" className="w-full sm:w-auto px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:bg-neutral-200 transition-colors">
            Get Started
          </Link>
          <Link href="/contact" className="w-full sm:w-auto px-10 py-5 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-white/10 transition-colors">
            Book a Call
          </Link>
        </div>
      </section>
    </div>
  )
}
