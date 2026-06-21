'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="relative w-full text-[#111] pt-40 pb-32">
      <div className="w-full max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-32"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#888] mb-6 block">About Scale With Alap</span>
          <h1 className="font-serif text-[4rem] md:text-[6rem] lg:text-[7rem] tracking-tight leading-[0.9] text-[#111] mb-8 text-balance">
            We put our setup fee on the line.
          </h1>
          <p className="text-[19px] md:text-[21px] text-[#555] leading-relaxed font-light mb-16 max-w-3xl mx-auto">
            Every plan we sell carries the same clause: <strong className="font-medium text-[#111]">booked appointments in your first 14 days, or your setup fee back.</strong> We don&apos;t ask you to trust us. We price our own risk and hand you the refund terms in plain English.
          </p>
          <div className="inline-flex items-center text-[15px] font-medium pt-10 border-t border-black/[0.04] text-[#888] uppercase tracking-widest text-center px-4">
            A company only makes that offer when it does one thing and knows it works. That&apos;s us.
          </div>

          <div className="relative w-full max-w-4xl mx-auto mt-16 h-80 rounded-[3rem] overflow-hidden border border-black/[0.04] shadow-lg">
            <Image 
              src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Modern office workspace"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 mb-40 max-w-6xl mx-auto items-start">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="font-serif text-[2.5rem] md:text-[3rem] tracking-tight leading-[1] mb-8">The leak we exist to close.</h2>
            <div className="space-y-6 text-[#555] font-light leading-relaxed text-[17px]">
              <p>
                Every day, excellent local businesses lose work for the most avoidable reason there is: <strong className="font-medium text-[#111]">nobody picked up.</strong> The plumber was under a sink. The salon was mid-appointment. The call came at 9 PM, or in Spanish, or while three lines rang at once.
              </p>
              <p>
                The lead didn&apos;t vanish because the business wasn&apos;t good. It vanished because the caller moved on — most voicemail callers never call back (62–85%), and the business that responds within five minutes is <strong className="font-medium text-[#111]">21× more likely to qualify the lead</strong> (Harvard Business Review, 2011).
              </p>
              <p className="text-[#111] font-serif text-[28px] pt-8 border-t border-black/[0.04] mt-8 leading-tight tracking-tight">We close that gap, permanently.</p>
            </div>
            
            <div className="relative w-full h-56 rounded-[2rem] overflow-hidden border border-black/[0.04] mt-8 shadow-sm">
              <Image 
                src="https://images.pexels.com/photos/5699475/pexels-photo-5699475.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Missed call on phone screen"
                fill
                className="object-cover filter brightness-95"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="bg-[#111] text-white rounded-[2.5rem] p-10 xl:p-14 shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
          >
            <h2 className="font-serif text-[2.5rem] tracking-tight mb-10 text-white leading-none">One product, done exceptionally well.</h2>
            <ul className="space-y-10">
              <li className="flex gap-4 items-start">
                <CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5 opacity-50"/>
                <div>
                  <strong className="block text-[17px] font-medium text-white mb-2">Managed, not DIY.</strong>
                  <span className="text-[#A1A1AA] text-[15px] font-light leading-relaxed">You don&apos;t configure software or babysit a bot. We build it, run it, and tune it weekly on your real conversations.</span>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5 opacity-50"/>
                <div>
                  <strong className="block text-[17px] font-medium text-white mb-2">Outcome-aligned.</strong>
                  <span className="text-[#A1A1AA] text-[15px] font-light leading-relaxed">You pay for booked appointments and conversations — the things that grow your business — never per minute.</span>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5 opacity-50"/>
                <div>
                  <strong className="block text-[17px] font-medium text-white mb-2">Honest about scope.</strong>
                  <span className="text-[#A1A1AA] text-[15px] font-light leading-relaxed">We convert the demand you already have. We don&apos;t do ads, SEO, or lead generation, and we&apos;ll tell you if that&apos;s what you actually need instead.</span>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* The Founder */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto bg-white/80 backdrop-blur-xl border border-black/[0.04] shadow-[0_8px_40px_rgba(0,0,0,0.03)] rounded-[3rem] p-10 md:p-16 mb-40 flex flex-col md:flex-row gap-12 md:gap-16 items-center"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-[2rem] overflow-hidden bg-[#FAFAFA] border border-black/[0.04] relative shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] transform -rotate-2">
             <Image 
               src="/founder.webp" 
               alt="Alap Putatunda" 
               fill
               className="object-cover"
             />
          </div>
          <div className="text-center md:text-left flex-grow">
            <h2 className="font-serif text-[2.5rem] tracking-tight mb-2 text-[#111]">Alap Putatunda</h2>
            <div className="text-[11px] tracking-[0.2em] uppercase text-[#888] font-semibold mb-8">Founder</div>
            <p className="text-[#555] font-light leading-relaxed text-[17px] mb-6">
              After building and exiting a company of his own, Alap spent years building AI systems and automations for businesses — and kept finding the same quiet leak: great local businesses losing customers because a call went unanswered.
            </p>
            <p className="text-[#555] font-light leading-relaxed text-[17px]">
              He built the fix he kept wishing existed: genuinely modern AI wrapped in a fully-managed service, so an owner doesn&apos;t need to become a technologist to stop losing jobs. <strong className="font-medium text-[#111]">You do the work you&apos;re great at; we make sure the work keeps coming.</strong>
            </p>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
           <h2 className="font-serif text-[3.5rem] mb-8 tracking-tight line-through decoration-[#111]/10 decoration-[3px]">Who we&apos;re NOT for.</h2>
           <p className="text-[19px] md:text-[21px] text-[#555] font-light leading-relaxed mb-16 max-w-2xl mx-auto">
             If your phone barely rings, your bottleneck is demand — and demand isn&apos;t our product. We&apos;d rather tell you that on day one than refund you on day fourteen.
           </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-16 border-t border-black/[0.04]">
            <Link href="/get-started" className="w-[80%] sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.navigator.vibrate?.(10)}
                className="group rounded-full px-12 py-5 text-[17px] tracking-tight font-semibold btn-accent shadow-[0_8px_20px_rgba(114,28,36,0.2)] flex items-center justify-center w-full min-h-[64px] transition-all whitespace-nowrap cursor-pointer"
              >
                Get Started
                <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </Link>
            <Link href="/contact" className="w-[80%] sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.navigator.vibrate?.(10)}
                className="rounded-full px-12 py-5 text-[17px] tracking-tight font-medium bg-white/80 text-[#111] border border-black/[0.08] hover:bg-white hover:border-black/[0.15] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] backdrop-blur-sm w-full min-h-[64px] whitespace-nowrap cursor-pointer"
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
