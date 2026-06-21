'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, PhoneCall, AlertCircle, CalendarCheck, Megaphone, UserPlus } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <main className="relative w-full text-[#111] pt-40 pb-32">
      <div className="w-full max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-[11px] tracking-[0.2em] font-semibold uppercase text-[#888] mb-6 block">How Our AI Receptionist Works</span>
          <h1 className="font-serif text-[4rem] md:text-[6rem] lg:text-[7rem] text-[#111] tracking-tight leading-[0.9] mb-8">
            Start with what it sounds like.
          </h1>
          <p className="text-[19px] md:text-[21px] text-[#555] leading-relaxed font-light">
            Read a real booking conversation, then see the machinery behind it: answer, qualify, book, recover, escalate — automatically, 24/7, with a human ready when it matters.
          </p>
        </motion.div>

        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto mb-40 bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 md:p-16 border border-black/[0.04] shadow-[0_8px_40px_rgba(0,0,0,0.03)]"
        >
          <div className="text-[13px] font-medium text-[#888] mb-10 uppercase tracking-widest pb-6 border-b border-black/[0.04]">Sample interaction — Tuesday, 7:42 PM, after close</div>
          <div className="space-y-8 text-[17px] font-light text-[#555] leading-relaxed">
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
              <span className="font-medium text-[#111] w-24 shrink-0 pt-0.5">Caller:</span>
              <p>&quot;Hey, do you guys do same-week color? I need something before Saturday.&quot;</p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start bg-[#F9F9F9] p-8 rounded-[1.5rem] border border-black/[0.02]">
               <span className="font-medium text-[#111] w-24 shrink-0 pt-0.5">Front desk:</span>
               <p className="text-[#111]">&quot;We do — let me check. Are you a returning client, or first visit? … First visit, got it. We have Thursday 2:15 or Friday 11:00 with Dana. Which works?&quot;</p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
              <span className="font-medium text-[#111] w-24 shrink-0 pt-0.5">Caller:</span>
              <p>&quot;Friday.&quot;</p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start bg-[#F9F9F9] p-8 rounded-[1.5rem] border border-black/[0.02]">
               <span className="font-medium text-[#111] w-24 shrink-0 pt-0.5">Front desk:</span>
               <p className="text-[#111]">&quot;Booked — Friday 11:00 with Dana. I just texted your confirmation. Anything else?&quot;</p>
            </div>
          </div>
          <p className="mt-12 text-[19px] font-medium pt-10 border-t border-black/[0.04] text-[#111]">
            That&apos;s the whole product: a conversation that ends with a <strong>booking on your calendar</strong> — not a voicemail, not a message slip, not a callback you owe someone. Here&apos;s the machinery behind it.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-24 mb-40">
           <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="font-serif text-[2.5rem] md:text-[3.5rem] leading-[1] tracking-tight mb-16">How a conversation becomes a booking.</h2>
            <div className="space-y-14">
              {[
                { title: "Answer instantly.", desc: "Every call, text, chat, and DM picked up in under a second — 24/7, in the caller's language (75+)." },
                { title: "Understand the request.", desc: "Real conversation, not menus. \"My AC stopped cooling\" reads as urgent HVAC repair, not a billing question." },
                { title: "Qualify with your rules.", desc: "Your questions — service, urgency, location, property type — asked the way your best front-desk person would." },
                { title: "Check real availability.", desc: "Live calendar, real open slots, a transactional hold so two callers can't take the same one." },
                { title: "Book and confirm.", desc: "On your calendar; instant confirmation by text or email." },
                { title: "Follow through.", desc: "Reminders fire automatically; reschedules handled without your team." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-full bg-white border border-black/[0.06] flex items-center justify-center shrink-0 font-sans text-[15px] font-medium shadow-[0_2px_10px_rgba(0,0,0,0.02)]">{i+1}</div>
                  <div className="pt-2">
                    <h3 className="text-[21px] font-medium tracking-tight mb-3 text-[#111]">{item.title}</h3>
                    <p className="text-[#555] font-light leading-relaxed text-[17px]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="bg-[#111] text-white rounded-[2.5rem] p-12 md:p-16 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col justify-center h-fit sticky top-32"
          >
            <h2 className="font-serif text-[2.5rem] md:text-[3.5rem] leading-[1] tracking-tight mb-8">It saves the leads you&apos;d never know you lost.</h2>
            <p className="text-[#A1A1AA] font-light leading-relaxed mb-16 text-[19px]">
              The easy calls are table stakes. The money is in the leaks — and the clock is the enemy: respond within five minutes and you&apos;re <strong className="text-white font-medium">21× more likely to qualify the lead</strong> than waiting 30 (Harvard Business Review, 2011).
            </p>
            <div className="space-y-10">
              {[
                { icon: PhoneCall, title: "Missed-call text-back", desc: "A call slips through → instant text with a booking link, before they dial a competitor. Most voicemail callers never call back (62–85%)." },
                { icon: AlertCircle, title: "Abandoned web forms", desc: "Started booking, closed the tab → a follow-up text within minutes, while intent is hot." },
                { icon: CalendarCheck, title: "Smart waitlist", desc: "A cancellation fires → waitlisted customers get a time-boxed claim link, in priority order. Gaps become revenue." },
                { icon: Megaphone, title: "Re-engagement", desc: "Past customers and cold leads get timely, relevant nudges that refill the calendar." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-14 h-14 bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-white"/>
                  </div>
                  <div>
                    <h3 className="font-medium text-[19px] tracking-tight text-white mb-2">{item.title}</h3>
                    <p className="text-[#888] font-light text-[15px] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Human Handoff */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-40"
        >
          <div className="w-24 h-24 bg-[#111] text-white shadow-[0_12px_30px_rgba(0,0,0,0.15)] rounded-[2rem] flex items-center justify-center mx-auto mb-12 transform -rotate-3">
            <UserPlus className="w-10 h-10"/>
          </div>
          <h2 className="font-serif text-[3rem] md:text-[4.5rem] tracking-tight leading-[1] mb-8">A human steps in the moment it matters.</h2>
          <p className="text-[19px] text-[#555] font-light leading-relaxed max-w-3xl mx-auto">
            The AI handles the routine <strong className="font-medium text-[#111]">95%+</strong>. When a caller is upset, the job is complex, or it&apos;s a high-value judgment call, it escalates to your team instantly — <strong className="font-medium text-[#111]">with the full conversation summarized</strong>, so whoever picks up starts informed. Nobody repeats themselves.
          </p>
        </motion.div>

        {/* Integration */}
        <div className="grid md:grid-cols-2 gap-16 mb-40 p-12 md:p-24 bg-white/40 backdrop-blur-2xl rounded-[3rem] border border-black/[0.04] shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="font-serif text-[2.5rem] md:text-[3rem] tracking-tight leading-[1] mb-8">It plugs into what you already run.</h2>
            <p className="text-[#555] font-light text-[19px] mb-12">No rip-and-replace. Bookings land where your business already lives.</p>
            <ul className="space-y-6 text-[#111] font-light text-[17px]">
              <li className="flex items-start"><ArrowRight className="w-5 h-5 mr-4 text-[#888] shrink-0 mt-0.5"/> <span><strong className="font-medium text-[#111]">Calendars:</strong> Google Calendar, Outlook, Cal.com</span></li>
              <li className="flex items-start"><ArrowRight className="w-5 h-5 mr-4 text-[#888] shrink-0 mt-0.5"/> <span><strong className="font-medium text-[#111]">CRM / field-service:</strong> ServiceTitan, Jobber, Mindbody</span></li>
              <li className="flex items-start"><ArrowRight className="w-5 h-5 mr-4 text-[#888] shrink-0 mt-0.5"/> <span><strong className="font-medium text-[#111]">Every lead channel:</strong> phone, SMS, web chat, WhatsApp, Instagram & Facebook DMs, email, Google Business, Yelp/Thumbtack/Angi</span></li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <h2 className="font-serif text-[2.5rem] md:text-[3rem] tracking-tight leading-[1] mb-8">Built for your worst day.</h2>
            <ul className="space-y-8 text-[#555] font-light text-[17px]">
              <li><strong className="font-medium text-[#111] block mb-1">100+ concurrent calls</strong> A heat wave or storm surge never hits a busy signal.</li>
              <li><strong className="font-medium text-[#111] block mb-1">Under a second</strong> To answer, around the clock.</li>
              <li><strong className="font-medium text-[#111] block mb-1">99.9% uptime</strong> Every interaction logged for quality and review.</li>
              <li><strong className="font-medium text-[#111] block mb-1">Tuned weekly</strong> On your real conversations — it gets better the longer it runs.</li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="font-serif text-[4rem] sm:text-[5rem] md:text-[6rem] tracking-tight leading-[0.9] text-[#111] mb-8">See it on your phones.</h2>
          <p className="text-[19px] md:text-[21px] text-[#555] font-light mb-16 max-w-2xl mx-auto">
            Guaranteed: 25 booked appointments in your first 14 days, or your setup fee back.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link href="/get-started" className="w-[80%] sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-full px-12 py-5 text-[17px] tracking-tight font-medium bg-[#111] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_20px_rgba(0,0,0,0.1)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_12px_24px_rgba(0,0,0,0.15)] flex items-center justify-center w-full min-h-[64px] transition-all whitespace-nowrap ring-1 ring-[#111]"
              >
                Get Started
                <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </Link>
            <Link href="/contact" className="w-[80%] sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full px-12 py-5 text-[17px] tracking-tight font-medium bg-white/80 text-[#111] border border-black/[0.08] hover:bg-white hover:border-black/[0.15] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] backdrop-blur-sm w-full min-h-[64px] whitespace-nowrap"
              >
                Book a Call
              </motion.button>
            </Link>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
