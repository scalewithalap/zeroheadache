import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Zap, CalendarDays, Inbox, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'How Our AI Receptionist Works | Scale with Alap',
  description: 'Read a real booking conversation, then see the machinery: answer, qualify, book, recover, escalate — automatic, 24/7, human-backed.',
}

export default function HowItWorks() {
  return (
    <div className="flex flex-col items-center pb-32">
      {/* Hero / Transcript */}
      <section className="w-full max-w-5xl px-4 pt-24 pb-20 sm:pt-32 text-center">
        <h1 className="text-4xl sm:text-6xl font-heading font-bold tracking-tight text-white mb-8">
          Start with what it sounds like
        </h1>
        <p className="text-xl leading-relaxed text-white/70 max-w-3xl mx-auto mb-16">
          That's the whole product: a conversation that ends with a <strong>booking on your calendar</strong> — not a voicemail, not a message slip, not a callback you owe someone. Here's the machinery behind it.
        </p>

        <div className="bg-[#0a0726] border border-white/10 rounded-2xl p-6 sm:p-10 space-y-6 shadow-2xl relative overflow-hidden text-left max-w-3xl mx-auto">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
          <p className="text-sm text-white/40 mb-6 italic border-b border-white/10 pb-4">Sample interaction — Tuesday, 7:42 PM, after close:</p>
          
          <div className="space-y-6 text-lg">
            <div className="flex gap-4">
              <span className="font-bold min-w-[100px] text-white/50">Caller:</span>
              <p className="text-white">"Hey, do you guys do same-week color? I need something before Saturday."</p>
            </div>
            <div className="flex gap-4">
              <span className="font-bold min-w-[100px] text-blue-400">Front desk:</span>
              <p className="text-blue-50">"We do — let me check. Are you a returning client, or first visit? … First visit, got it. We have Thursday 2:15 or Friday 11:00 with Dana. Which works?"</p>
            </div>
            <div className="flex gap-4">
              <span className="font-bold min-w-[100px] text-white/50">Caller:</span>
              <p className="text-white">"Friday."</p>
            </div>
            <div className="flex gap-4">
              <span className="font-bold min-w-[100px] text-blue-400">Front desk:</span>
              <p className="text-blue-50">"Booked — Friday 11:00 with Dana. I just texted your confirmation. Anything else?"</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Steps */}
      <section className="w-full bg-white/5 py-24 px-4 border-y border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-heading font-bold mb-16 text-center">How a conversation becomes a booking</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: '1', title: 'Answer instantly', desc: "Every call, text, chat, and DM picked up in under a second — 24/7, in the caller's language (75+)." },
              { num: '2', title: 'Understand the request', desc: 'Real conversation, not menus. "My AC stopped cooling" reads as urgent HVAC repair, not a billing question.' },
              { num: '3', title: 'Qualify with your rules', desc: 'Your questions — service, urgency, location, property type — asked the way your best front-desk person would.' },
              { num: '4', title: 'Check real availability', desc: 'Live calendar, real open slots, a transactional hold so two callers can\'t take the same one.' },
              { num: '5', title: 'Book and confirm', desc: 'On your calendar; instant confirmation by text or email.' },
              { num: '6', title: 'Follow through', desc: 'Reminders fire automatically; reschedules handled without your team.' },
            ].map((step) => (
              <div key={step.num} className="bg-[#05031b] border border-white/10 p-8 rounded-2xl relative overflow-hidden">
                <div className="absolute top-4 right-4 text-6xl font-black text-white/5">{step.num}</div>
                <h3 className="text-xl font-bold text-white mb-4 relative z-10">{step.title}</h3>
                <p className="text-white/60 leading-relaxed relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Saves Leads */}
      <section className="w-full max-w-5xl px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading font-bold mb-6">It saves the leads you'd never know you lost</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            The easy calls are table stakes. The money is in the leaks — and the clock is the enemy: respond within five minutes and you're <strong>21× more likely to qualify the lead</strong> than waiting 30.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="border border-white/10 p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Missed-call text-back</h3>
            <p className="text-white/60">A call slips through → instant text with a booking link, before they dial a competitor. Most voicemail callers never call back (62–85%).</p>
          </div>
          <div className="border border-white/10 p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Abandoned web forms</h3>
            <p className="text-white/60">Started booking, closed the tab → a follow-up text within minutes, while intent is hot.</p>
          </div>
          <div className="border border-white/10 p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Smart waitlist</h3>
            <p className="text-white/60">A cancellation fires → waitlisted customers get a time-boxed claim link, in priority order. Gaps become revenue.</p>
          </div>
          <div className="border border-white/10 p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Re-engagement</h3>
            <p className="text-white/60">Past customers and cold leads get timely, relevant nudges that refill the calendar.</p>
          </div>
        </div>
      </section>

      {/* Human Steps In & Integrations & Worst Day */}
      <section className="w-full bg-[#0a0726] py-24 px-4 border-y border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center mb-6">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">A human steps in the moment it matters</h3>
            <p className="text-white/70 leading-relaxed">
              The AI handles the routine <strong>95%+</strong>. When a caller is upset, the job is complex, or it's a high-value judgment call, it escalates to your team instantly — <strong>with the full conversation summarized</strong>, so whoever picks up starts informed. Nobody repeats themselves.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-xl flex items-center justify-center mb-6">
              <Inbox className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">It plugs into what you already run</h3>
            <p className="text-white/70 leading-relaxed">
              No rip-and-replace. Works with <strong>Calendars</strong> (Google, Outlook, Cal.com), <strong>CRM/field-service</strong> (ServiceTitan, Jobber, Mindbody), and <strong>every lead channel</strong>. Bookings land where your business already lives.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Built for your worst day</h3>
            <ul className="text-white/70 space-y-2">
              <li>• <strong>100+ concurrent calls</strong></li>
              <li>• <strong>Under a second</strong> to answer</li>
              <li>• <strong>99.9% uptime</strong></li>
              <li>• <strong>Tuned weekly</strong> on real conversations</li>
            </ul>
          </div>
        </div>
      </section>

      {/* What it doesn't do & CTA */}
      <section className="w-full max-w-4xl px-4 py-24 text-center">
        <h2 className="text-3xl font-heading font-bold mb-6">What it doesn't do</h2>
        <p className="text-xl text-white/70 leading-relaxed mb-16">
          We capture, qualify, and book the demand you already have. We don't run ads, SEO, or lead generation — and we'll never pretend to. If your phone isn't ringing, we're not your fix. <strong className="text-white">If it's ringing and going to voicemail, we're exactly your fix.</strong>
        </p>

        <h2 className="text-4xl font-heading font-bold mb-8">See it on your phones</h2>
        <p className="text-lg text-white/50 mb-12 uppercase tracking-wider font-bold">Guaranteed: 25 booked appointments in your first 14 days, or your setup fee back.</p>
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
