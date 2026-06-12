import type { Metadata } from 'next'
import Link from 'next/link'
import { EmbedPlaceholder } from '@/components/ui/Placeholders'

export const metadata: Metadata = {
  title: 'Book a Call — Watch It Book a Job Live | Scale with Alap',
  description: 'Book a free 30-minute discovery call and hear the AI book a job live — or skip the call and start today. Either way, the 14-day guarantee has your back.',
}

export default function Contact() {
  return (
    <div className="flex flex-col items-center pb-32">
      {/* Hero */}
      <section className="w-full max-w-4xl px-4 pt-24 pb-16 sm:pt-32 text-center">
        <h1 className="text-4xl sm:text-6xl font-heading font-bold tracking-tight text-white mb-8">
          Watch it book a job. Live.
        </h1>
        <p className="text-xl leading-relaxed text-white/70 max-w-3xl mx-auto mb-12">
          The fastest way to judge an AI front desk is to <strong>hear it work</strong>. On a free 30-minute discovery call, we'll play a live demo, run your missed-call math with you, and tell you honestly whether we're your fix — or whether your real bottleneck is demand.
        </p>
        <p className="text-lg text-white/50">
          No pressure. No obligation. And if you're already convinced, you don't need a call at all — <Link href="/get-started" className="text-white hover:underline">Get Started</Link> and we're building today.
        </p>
      </section>

      <section className="w-full max-w-6xl px-4 grid lg:grid-cols-[1.5fr_1fr] gap-16 items-start">
        {/* Cal Embed */}
        <div className="space-y-8">
          <h2 className="text-3xl font-heading font-bold">Book your free 30-minute discovery call</h2>
          <EmbedPlaceholder type="cal" title="30-minute discovery call" />
          
          <div className="bg-[#05031b] border border-white/10 p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">What happens on the call:</h3>
            <ol className="space-y-4 text-white/70 list-decimal pl-4">
              <li><strong>You talk, we listen</strong> — how calls and bookings work at your business today.</li>
              <li><strong>We show</strong> — a live demo of the AI answering, qualifying, and booking.</li>
              <li><strong>We run your receipt</strong> — calls/month × missed % × close rate × job value = what voicemail costs you.</li>
              <li><strong>We recommend</strong> — the plan and add-ons that fit, with the guarantee in writing. Or, honestly: "you don't need us yet."</li>
            </ol>
          </div>
        </div>

        {/* Secondary Contact Methods */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Prefer to send a message?</h2>
            <p className="text-white/70">We reply within one business day.</p>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
              <input type="text" placeholder="Name" className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-white/50" />
              <input type="text" placeholder="Business name" className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-white/50" />
              <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white/70 focus:outline-none focus:border-white/50">
                <option value="">Industry</option>
                <option value="hvac">HVAC</option>
                <option value="plumbing">Plumbing</option>
                <option value="electrical">Electrical</option>
                <option value="salon">Salon & Spa</option>
                <option value="dental">Dental</option>
                <option value="other">Other Local Service</option>
              </select>
              <input type="text" placeholder="Website or phone" className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-white/50" />
              <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white/70 focus:outline-none focus:border-white/50">
                <option value="">Roughly how many calls do you get per month?</option>
                <option value="0-100">0 - 100</option>
                <option value="100-500">100 - 500</option>
                <option value="500-1000">500 - 1000</option>
                <option value="1000+">1000+</option>
              </select>
              <textarea placeholder="How can we help?" rows={4} className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-white/50"></textarea>
              <button className="w-full py-3 rounded-lg bg-white text-black font-bold hover:bg-neutral-200 transition-colors">Send Message</button>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Reach us directly</h2>
            <ul className="space-y-4 text-white/70">
              <li><strong>Email:</strong> hi@scalewithalap.com</li>
              <li><strong>Social:</strong> <a href="https://x.com/scalewithalap" className="text-white hover:underline">@scalewithalap</a></li>
            </ul>
            <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl">
              <p className="text-sm text-blue-100"><strong>Existing customers:</strong> 24/7 emergency support via chat and phone, plus your plan's support channel.</p>
            </div>
            <p className="text-sm italic text-white/50">You'll talk to people who actually run the system — not a call center.</p>
          </div>
          
          <div className="border-t border-white/10 pt-8 mt-8">
            <h2 className="text-xl font-bold mb-4">Already convinced?</h2>
            <p className="text-white/70 mb-6">
              Skip the call. Pick a plan, check out, and your build starts today — <strong>guaranteed: booked appointments in your first 14 days or your setup fee back.</strong>
            </p>
            <Link href="/get-started" className="block w-full py-4 rounded-xl bg-white/10 text-center text-white font-bold hover:bg-white/20 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
