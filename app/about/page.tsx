import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { FounderPhotoPlaceholder } from '@/components/ui/Placeholders'

export const metadata: Metadata = {
  title: 'About Scale with Alap — One Product, Done Well',
  description: 'We put our setup fee on the line for every customer. Why we built a company that does exactly one thing: make sure no local business loses a lead.',
}

export default function About() {
  return (
    <div className="flex flex-col items-center pb-32">
      {/* Hero */}
      <section className="w-full max-w-4xl px-4 pt-24 pb-16 sm:pt-32 text-center">
        <h1 className="text-4xl sm:text-6xl font-heading font-bold tracking-tight text-white mb-8">
          We put our setup fee on the line. <br className="hidden sm:block" />
          <span className="text-white/50">That tells you most of what matters.</span>
        </h1>
        <p className="text-xl leading-relaxed text-white/70">
          Every plan we sell carries the same clause: <strong className="text-white">booked appointments in your first 14 days, or your setup fee back.</strong> We don't ask you to trust us. We price our own risk and hand you the refund terms in plain English.
        </p>
        <p className="text-xl leading-relaxed text-white/70 mt-6 font-medium">
          A company only makes that offer when it does one thing and knows it works. That's us.
        </p>
      </section>

      {/* The Leak */}
      <section className="w-full max-w-4xl px-4 py-16">
        <h2 className="text-3xl font-heading font-bold mb-8">The leak we exist to close</h2>
        <div className="prose prose-invert prose-lg max-w-none">
          <p>
            Every day, excellent local businesses lose work for the most avoidable reason there is: <strong>nobody picked up.</strong> The plumber was under a sink. The salon was mid-appointment. The call came at 9 PM, or in Spanish, or while three lines rang at once.
          </p>
          <p>
            The lead didn't vanish because the business wasn't good. It vanished because the caller moved on — most voicemail callers never call back (62–85%; Boltcall 2026, Numa 2021), and the business that responds within five minutes is <strong>21× more likely to qualify the lead</strong> (Harvard Business Review, 2011).
          </p>
          <p className="text-2xl font-semibold text-white mt-8 border-l-4 border-blue-500 pl-6 py-2">
            We close that gap, permanently.
          </p>
        </div>
      </section>

      {/* One Product */}
      <section className="w-full bg-white/5 py-24 px-4 my-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-heading font-bold mb-8">One product, done exceptionally well</h2>
          <p className="text-lg text-white/70 mb-12">
            We don't sell a marketing suite, an ads dashboard, or a do-everything platform. We sell <strong>one fully-managed service</strong> — 24/7 lead capture, qualification, and booking — and we obsess over it.
          </p>
          
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="bg-[#05031b] border border-white/10 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Managed, not DIY</h3>
              <p className="text-white/60 text-sm">You don't configure software or babysit a bot. We build it, run it, and tune it weekly on your real conversations.</p>
            </div>
            <div className="bg-[#05031b] border border-white/10 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Outcome-aligned</h3>
              <p className="text-white/60 text-sm">You pay for booked appointments and conversations — the things that grow your business — never per minute.</p>
            </div>
            <div className="bg-[#05031b] border border-white/10 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-blue-400" /> Honest scope</h3>
              <p className="text-white/60 text-sm">We convert the demand you already have. We don't do ads or lead gen, and we'll tell you if that's what you need instead.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Receipts */}
      <section className="w-full max-w-4xl px-4 py-16">
        <h2 className="text-3xl font-heading font-bold mb-8">Why businesses pick us (the receipts)</h2>
        <ul className="space-y-6 text-lg text-white/70">
          <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5" /> <span><strong>Speed that wins jobs:</strong> answers in under a second, 24/7 — in a market where five minutes vs. thirty changes your odds 21×.</span></li>
          <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5" /> <span><strong>Reach competitors can't match:</strong> 75+ languages, auto-detected — nearly 1 in 5 U.S. residents speaks a language other than English at home.</span></li>
          <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5" /> <span><strong>Built for the trades and local services:</strong> HVAC, plumbing, salons, gyms, dental, roofing — not a generic chatbot wearing a hard hat.</span></li>
          <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5" /> <span><strong>Lands in your tools:</strong> ServiceTitan, Jobber, Mindbody, Google, Outlook, Cal.com.</span></li>
          <li className="flex gap-4"><CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5" /> <span><strong>Accountable by design:</strong> every interaction logged, performance reviewed on a schedule, guarantee in writing.</span></li>
        </ul>
      </section>

      {/* Founder */}
      <section className="w-full max-w-5xl px-4 py-24">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-center">
          <div className="w-full max-w-[300px] mx-auto md:mx-0">
            <FounderPhotoPlaceholder />
          </div>
          <div>
            <h2 className="text-3xl font-heading font-bold mb-6">The founder</h2>
            <div className="prose prose-invert prose-lg max-w-none text-white/70">
              <p>
                Scale with Alap was founded by <strong>Alap Putatunda</strong>. After building and exiting a company of his own, Alap spent years building AI systems and automations for businesses — and kept finding the same quiet leak: great local businesses losing customers because a call went unanswered.
              </p>
              <p>
                He built the fix he kept wishing existed: genuinely modern AI wrapped in a fully-managed service, so an owner doesn't need to become a technologist to stop losing jobs. <strong>You do the work you're great at; we make sure the work keeps coming.</strong>
              </p>
              <p className="mt-6 text-sm font-bold text-white">@scalewithalap</p>
            </div>
          </div>
        </div>
      </section>

      {/* Not For & CTA */}
      <section className="w-full max-w-3xl px-4 pt-16 text-center border-t border-white/10">
        <h2 className="text-2xl font-bold mb-4">Who we're NOT for</h2>
        <p className="text-white/70 mb-12">
          If your phone barely rings, your bottleneck is demand — and demand isn't our product. We'd rather tell you that on day one than refund you on day fourteen.
        </p>

        <h2 className="text-3xl font-heading font-bold mb-8">See if we're your fit</h2>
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
