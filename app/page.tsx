'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { DemoVideoPlaceholder } from '@/components/ui/Placeholders'
import { MissedCallCalculator } from '@/components/ui/MissedCallCalculator'

function FadeIn({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-7xl px-4 pt-24 pb-20 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold tracking-widest text-white/50 uppercase mb-8">
            24/7 AI Front Desk for Local Service Businesses
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-heading font-bold tracking-tight text-white mb-8">
            Hear it book a real job <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">in 47 seconds.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg sm:text-xl leading-relaxed text-white/70 mb-10">
            Then let it do the same for your business — <strong className="text-white">guaranteed: 25 booked appointments in your first 14 days, or your setup fee back.</strong> Scale with Alap answers every call, text, and message in under a second, 24/7, in 75+ languages — qualifies the lead, and books it straight into your calendar.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/get-started" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-neutral-200 transition-colors flex items-center justify-center">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/contact" className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-white/10 transition-colors">
              Book a Call
            </Link>
          </div>
          <p className="text-sm text-white/50 mb-16 italic">Start today, or book a free 30-minute discovery call.</p>

          <div className="max-w-5xl mx-auto mb-16">
            <DemoVideoPlaceholder />
          </div>

          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 text-sm font-medium text-white/60">
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> Answers in under a second</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> 75+ languages</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> 100+ calls at once</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-white" /> 99.9% uptime</span>
          </div>
        </motion.div>
      </section>

      {/* The Transcript */}
      <section className="w-full bg-[#0a0726] py-24 px-4 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-heading font-bold mb-12 text-center">The transcript <span className="text-white/50 font-normal">(for the non-watchers)</span></h2>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-10 space-y-6 mb-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
              <p className="text-sm text-white/40 mb-6 italic border-b border-white/10 pb-4">Sample interaction:</p>
              
              <div className="space-y-6 text-lg">
                <div className="flex gap-4">
                  <span className="font-bold min-w-[100px] text-white/50">Caller:</span>
                  <p className="text-white">"Hi — my AC just died and it's 95 out."</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold min-w-[100px] text-blue-400">Front desk:</span>
                  <p className="text-blue-50">"Sorry to hear that — let's get someone out fast. Is it cooling poorly, or fully stopped? And is this the address ending in Maple Street?"</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold min-w-[100px] text-white/50">Caller:</span>
                  <p className="text-white">"Fully dead. Yes, Maple."</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold min-w-[100px] text-blue-400">Front desk:</span>
                  <p className="text-blue-50">"We've got a tech window tomorrow 8–10 AM, or Thursday 1–3 PM. Which works?"</p>
                </div>
              </div>
            </div>

            <p className="text-xl text-center leading-relaxed text-white/80">
              <strong className="text-white">Booked. Confirmed by text. Reminder scheduled.</strong> If the call had turned complex, it would have handed off to your team — with the whole conversation summarized.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* The Receipt / Missed Calls Calculator */}
      <section className="w-full py-24 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-4xl font-heading font-bold mb-6">The receipt: what missed calls cost you</h2>
            <p className="text-xl text-white/70 leading-relaxed mb-8">
              You didn't see the money leave. It left through the calls nobody answered.
            </p>
            
            <div className="space-y-6 text-white/70 mb-8">
              <p>Every line is defensible: local businesses miss ~27% of calls on average — HVAC up to 38% (Boltcall, 2026).</p>
              <p>Most voicemail callers never call back (62–85%; Boltcall 2026, Numa 2021).</p>
              <p>Respond within five minutes and you're <strong className="text-white">21× more likely to qualify the lead</strong> (Harvard Business Review, 2011).</p>
            </div>
            
            <Link href="/how-it-works" className="inline-flex items-center text-white font-bold hover:underline">
              See the full machinery <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <MissedCallCalculator />
          </FadeIn>
        </div>
      </section>

      {/* What it does */}
      <section className="w-full bg-[#0a0726] py-24 px-4 border-t border-white/5 border-b">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-heading font-bold mb-16 text-center">What it does</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'Captures every lead', desc: 'Phone, SMS, web chat, WhatsApp, Instagram & Facebook DMs, email, Google Business, Yelp/Thumbtack/Angi.' },
                { title: 'Qualifies instantly', desc: 'Your questions, your rules, urgency flagged.' },
                { title: 'Books automatically', desc: 'Real calendar, transactional holds, zero double-bookings.' },
                { title: 'Recovers & reminds', desc: 'Instant missed-call text-back, reminders, reschedules, waitlist fill.' },
                { title: 'Escalates like a pro', desc: 'Complex or sensitive calls go to your team with a full summary.' },
              ].map((feature, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-400" /> {feature.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* One AI, one memory */}
      <section className="w-full py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-heading font-bold mb-8">One AI, one memory — on every channel</h2>
            <p className="text-xl text-white/70 leading-relaxed">
              A customer who calls, then texts, then DMs is <strong className="text-white">one continuous conversation</strong>, never a cold start. And because nearly 1 in 5 U.S. residents — about 68 million people — speak a language other than English at home, it answers in <strong className="text-white">75+ languages</strong>, switching automatically mid-conversation.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* The Guarantee */}
      <section className="w-full bg-[#0a0726] py-24 px-4 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold mb-6">The guarantee, in full</h2>
              <p className="text-xl text-white/70">
                <strong className="text-white">This is not a free trial.</strong> The system is live and booking real jobs from day one.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { name: 'Launch', price: '$997/mo + $1,500 setup', appts: '25' },
                { name: 'Growth', price: '$1,997/mo + $3,000 setup', appts: '50' },
                { name: 'Scale', price: '$3,997/mo + $5,000 setup', appts: '100' },
              ].map((tier, i) => (
                <div key={i} className="bg-[#05031b] border border-white/20 rounded-2xl p-8 text-center relative overflow-hidden">
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-sm text-white/50 mb-8">{tier.price}</p>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm text-white/50 mb-1">Guaranteed bookings (14 days)</p>
                    <p className="text-4xl font-black text-white">{tier.appts}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-lg text-white/70 text-center max-w-3xl mx-auto leading-relaxed">
              Hit the inbound lead volume we agree on up front, and if we miss your number, <strong className="text-white">the setup fee is refunded — all of it.</strong> Fine print, in plain English: net-new, system-created bookings count; we can't book calls that never come.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Hiring Math & Not For */}
      <section className="w-full py-24 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <FadeIn>
            <h2 className="text-3xl font-heading font-bold mb-6">The hiring math</h2>
            <p className="text-white/70 leading-relaxed mb-6">
              You've tried to hire this person. There were no applicants — the posting would read: <em>answer in under a second, work 168 hours a week, speak 75 languages, handle 100 calls at once, never call in sick.</em>
            </p>
            <p className="text-white/70 leading-relaxed">
              A full-time receptionist runs roughly $35,000+ a year before benefits — and covers <strong>40</strong> of the week's 168 hours. The Launch plan is $997/mo — about <strong>$33 a day</strong> — and covers <strong>all 168</strong>. It's not a replacement for your people. It's the shift no person can work.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h2 className="text-3xl font-heading font-bold mb-6">Who this is NOT for</h2>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span><strong>Your phone barely rings.</strong> Your bottleneck is demand — and we don't do marketing, ads, SEO, or lead generation. Ever.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span><strong>Your average booking is worth less than $100.</strong> The math gets thin.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span><strong>You already answer every call in seconds, 24/7, in every language.</strong> Rare — but then you don't need us.</span>
              </li>
            </ul>
            <p className="mt-8 font-bold text-white">Everyone else: you're exactly who this was built for.</p>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full bg-gradient-to-b from-[#0a0726] to-[#05031b] py-32 px-4 border-t border-white/5 text-center">
        <FadeIn>
          <h2 className="text-5xl sm:text-7xl font-heading font-bold mb-8 tracking-tight">
            47 seconds to see it. <br className="hidden sm:block" />
            <span className="text-white/50">14 days to prove it.</span>
          </h2>
          <p className="text-xl text-white/70 mb-12">
            Get started in minutes, or book a free 30-minute call and watch it book a job live.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/get-started" className="w-full sm:w-auto px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:bg-neutral-200 transition-colors flex items-center justify-center">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/contact" className="w-full sm:w-auto px-10 py-5 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-white/10 transition-colors">
              Book a Call
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  )
}
