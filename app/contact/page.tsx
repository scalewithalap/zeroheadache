'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Mail, MessageSquare, Calendar } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="relative w-full text-[#111] pt-40 pb-32">
      <div className="w-full max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-32"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#888] mb-6 block">Book a Call</span>
          <h1 className="font-serif text-[4rem] md:text-[6rem] lg:text-[7rem] text-[#111] tracking-tight leading-[0.9] mb-8 text-balance">
            Watch it book a job. Live.
          </h1>
          <p className="text-[19px] md:text-[21px] text-[#555] leading-relaxed font-light max-w-3xl mx-auto mb-16">
            The fastest way to judge an AI front desk is to <strong className="font-medium text-[#111]">hear it work</strong>. On a free 30-minute discovery call, we&apos;ll play a live demo, run your missed-call math with you, and tell you honestly whether we&apos;re your fix.
          </p>

          <div className="relative w-full max-w-4xl mx-auto h-80 rounded-[3rem] overflow-hidden border border-black/[0.04] shadow-lg">
            <Image 
              src="https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Person on video call"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-40 max-w-6xl mx-auto items-start">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="font-serif text-[2.5rem] mb-12 tracking-tight">What happens on the call:</h2>
            <ul className="space-y-10">
              <li className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-black/[0.08] flex items-center justify-center shrink-0 font-sans font-medium text-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">1</div>
                <div className="pt-2">
                  <h3 className="font-medium text-[19px] mb-2 tracking-tight">You talk, we listen</h3>
                  <p className="text-[#555] font-light leading-relaxed">How calls and bookings work at your business today.</p>
                </div>
              </li>
              <li className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-black/[0.08] flex items-center justify-center shrink-0 font-sans font-medium text-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">2</div>
                <div className="pt-2">
                  <h3 className="font-medium text-[19px] mb-2 tracking-tight">We show</h3>
                  <p className="text-[#555] font-light leading-relaxed">A live demo of the AI answering, qualifying, and booking.</p>
                </div>
              </li>
              <li className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-black/[0.08] flex items-center justify-center shrink-0 font-sans font-medium text-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">3</div>
                <div className="pt-2">
                  <h3 className="font-medium text-[19px] mb-2 tracking-tight">We run your receipt</h3>
                  <p className="text-[#555] font-light leading-relaxed">Calls/mo × missed % × close rate × job value = what voicemail costs you.</p>
                </div>
              </li>
              <li className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-black/[0.08] flex items-center justify-center shrink-0 font-sans font-medium text-[15px] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">4</div>
                <div className="pt-2">
                  <h3 className="font-medium text-[19px] mb-2 tracking-tight">We recommend</h3>
                  <p className="text-[#555] font-light leading-relaxed">The plan and add-ons that fit, with the guarantee in writing. Or, honestly: &quot;you don&apos;t need us yet.&quot;</p>
                </div>
              </li>
            </ul>

            <div className="mt-16 bg-[#111] text-white rounded-[2rem] p-10 md:p-14 shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-white/10">
              <h3 className="font-serif text-[28px] mb-4 tracking-tight">Already convinced?</h3>
              <p className="text-[#A1A1AA] mb-8 font-light leading-relaxed">Skip the call. Pick a plan, check out, and your build starts today — <strong className="text-white font-medium">guaranteed: booked appointments in your first 14 days or your setup fee back.</strong></p>
              <Link href="/get-started" className="inline-block w-full sm:w-auto">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.navigator.vibrate?.(10)}
                  className="group rounded-full px-10 py-4 text-[15px] font-semibold btn-accent transition-all w-full min-h-[56px] shadow-[0_0_20px_rgba(114,28,36,0.3)] flex items-center justify-center cursor-pointer"
                >
                  Get Started Now <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"/>
                </motion.button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="bg-white/80 backdrop-blur-md border border-black/[0.04] rounded-[2.5rem] p-8 md:p-10 xl:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.04)] lg:sticky lg:top-32"
          >
            {/* Cal.com Placeholder */}
            <div className="w-full aspect-square bg-[#F9F9F9] border-2 border-black/[0.04] border-dashed rounded-[1.5rem] flex flex-col items-center justify-center text-[#888] p-10 text-center">
              <Calendar className="w-10 h-10 mb-6 opacity-40"/>
              <p className="font-medium text-[#111] text-[19px] mb-2">Select a Time</p>
              <p className="text-[15px] font-light">[ Cal.com Embed ]<br/>30-minute discovery call</p>
            </div>
          </motion.div>
        </div>

        {/* Contact Form / Alternatives */}
        <div className="grid md:grid-cols-[1.5fr_1fr] gap-16 md:gap-24 max-w-6xl mx-auto pt-32 border-t border-black/[0.04]">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="font-serif text-[3rem] mb-6 tracking-tight leading-[1]">Prefer to send a message?</h2>
            <p className="text-[#555] font-light text-[17px] mb-12">We reply within one business day.</p>
            
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[13px] font-medium mb-2 uppercase tracking-wider text-[#888]">Name</label>
                  <input type="text" className="w-full bg-[#FAFAFA] border border-black/[0.06] rounded-[1rem] px-5 py-4 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-[#111]" />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-2 uppercase tracking-wider text-[#888]">Business Name</label>
                  <input type="text" className="w-full bg-[#FAFAFA] border border-black/[0.06] rounded-[1rem] px-5 py-4 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-[#111]" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[13px] font-medium mb-2 uppercase tracking-wider text-[#888]">Industry</label>
                  <select className="w-full bg-[#FAFAFA] border border-black/[0.06] rounded-[1rem] px-5 py-4 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-[#555]">
                    <option>Select...</option>
                    <option>HVAC / Plumbing / Electrical</option>
                    <option>Salon / Spa / Esthetics</option>
                    <option>Medical / Dental</option>
                    <option>Home Services</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-2 uppercase tracking-wider text-[#888]">Website or Phone</label>
                  <input type="text" className="w-full bg-[#FAFAFA] border border-black/[0.06] rounded-[1rem] px-5 py-4 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-[#111]" />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-medium mb-2 uppercase tracking-wider text-[#888]">Roughly how many calls per month?</label>
                <select className="w-full bg-[#FAFAFA] border border-black/[0.06] rounded-[1rem] px-5 py-4 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all text-[#555]">
                  <option>Select...</option>
                  <option>0 - 100</option>
                  <option>100 - 500</option>
                  <option>500 - 1,000</option>
                  <option>1,000+</option>
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-medium mb-2 uppercase tracking-wider text-[#888]">How can we help?</label>
                <textarea rows={4} className="w-full bg-[#FAFAFA] border border-black/[0.06] rounded-[1.5rem] px-5 py-4 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all resize-none text-[#111]"></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.navigator.vibrate?.(10)}
                className="w-full btn-accent text-white rounded-[1rem] py-5 font-semibold text-[17px] transition-all shadow-[0_8px_20px_rgba(114,28,36,0.25)] min-h-[60px] cursor-pointer"
                type="button"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col h-full"
          >
            <h2 className="font-serif text-[3rem] mb-10 tracking-tight">Reach us directly</h2>
            <ul className="space-y-6 flex-grow">
              <li>
                <a href="mailto:hi@scalewithalap.com" className="flex items-center text-[19px] text-[#555] hover:text-[#111] transition-colors group">
                  <Mail className="w-6 h-6 mr-4 opacity-50 group-hover:opacity-100 transition-opacity"/>
                  hi@scalewithalap.com
                </a>
              </li>
              <li>
                <a href="https://twitter.com/scalewithalap" target="_blank" rel="noopener noreferrer" className="flex items-center text-[19px] text-[#555] hover:text-[#111] transition-colors group">
                  <MessageSquare className="w-6 h-6 mr-4 opacity-50 group-hover:opacity-100 transition-opacity"/>
                  @scalewithalap
                </a>
              </li>
            </ul>
            
            <div className="mt-12 p-8 bg-[#F9F9F9] border border-black/[0.04] rounded-[1.5rem] shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
              <h3 className="font-medium text-[15px] mb-2 uppercase tracking-widest text-[#111]">Existing Customers</h3>
              <p className="text-[#888] font-light text-[15px] leading-relaxed">24/7 emergency support via chat and phone, plus your plan&apos;s support channel.</p>
              <p className="text-[#111] text-[15px] mt-4 font-medium italic">You&apos;ll talk to people who actually run the system — not a call center.</p>
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
