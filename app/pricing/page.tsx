'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: "LAUNCH",
      price: "997",
      setup: "1,500",
      target: "Owner-operators and single-location businesses.",
      guarantee: "25 booked appointments in 14 days",
      limits: [
        "Up to 100 booked appointments / month",
        "Up to 500 inbound interactions / month",
        "2 lead-source integrations · 75+ languages",
        "Single calendar integration",
        "Monthly performance review · Email + chat support"
      ]
    },
    {
      name: "GROWTH",
      price: "1,997",
      setup: "3,000",
      recommended: true,
      target: "Growing teams that need routing, recovery, and custom rules.",
      guarantee: "50 booked appointments in 14 days",
      limits: [
        "Up to 250 booked appointments / month",
        "Up to 1,250 inbound interactions / month",
        "5 lead-source integrations",
        "Missed-opportunity recovery workflow",
        "Multi-calendar + team routing · Custom qualification rules",
        "Bi-weekly performance review · Priority support + dedicated Slack"
      ]
    },
    {
      name: "SCALE",
      price: "3,997",
      setup: "5,000",
      target: "Multi-location and multi-brand operations.",
      guarantee: "100 booked appointments in 14 days",
      limits: [
        "Up to 600 booked appointments / month",
        "Up to 3,000 inbound interactions / month",
        "15 lead-source integrations",
        "Custom voice clone + branded persona",
        "Dedicated CRM/PMS integration (ServiceTitan, Jobber, Mindbody)",
        "Multi-location + multi-brand routing",
        "Weekly performance review · Dedicated Customer Success Manager"
      ]
    }
  ];

  return (
    <main className="relative w-full text-[#111] pt-40 pb-32">
      <div className="w-full max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-32"
        >
          <div className="inline-flex items-center bg-white/80 border border-black/[0.04] shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-full px-5 py-2.5 mb-10">
             <ShieldCheck className="w-4 h-4 mr-2.5 text-[#111] opacity-70" />
             <span className="text-[13px] font-medium tracking-wide text-[#111] uppercase">14-Day Guarantee</span>
          </div>
          <h1 className="font-serif text-[4rem] md:text-[6rem] lg:text-[7rem] tracking-tight leading-[0.9] text-[#111] mb-8 text-balance">
            Every plan comes with the same deal.
          </h1>
          <p className="text-[19px] md:text-[21px] text-[#555] leading-relaxed font-light mb-16 max-w-3xl mx-auto">
            <strong className="text-[#111] font-medium">Booked appointments in your first 14 days — 25, 50, or 100 by tier — or your setup fee back.</strong><br/> Not a free trial: the system is live and booking from day one. That&apos;s the promise. Here&apos;s the price.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-5">
             <Link href="/get-started" className="w-[80%] sm:w-auto mx-auto sm:mx-0">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-full px-12 py-5 text-[17px] tracking-tight font-medium bg-[#111] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_20px_rgba(0,0,0,0.1)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_12px_24px_rgba(0,0,0,0.15)] transition-all w-full flex items-center justify-center min-h-[64px] ring-1 ring-[#111]"
              >
                Get Started
                <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </Link>
            <Link href="/contact" className="w-[80%] sm:w-auto mx-auto sm:mx-0">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full px-12 py-5 text-[17px] tracking-tight font-medium bg-white/80 text-[#111] border border-black/[0.08] hover:bg-white hover:border-black/[0.15] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] min-h-[64px] flex items-center justify-center backdrop-blur-sm"
              >
                Book a Call
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-40 items-start max-w-7xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
              className={`relative bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 xl:p-12 border transition-all duration-500 hover:-translate-y-2 group ${plan.recommended ? 'border-accent shadow-[0_20px_50px_rgba(114,28,36,0.15)] ring-2 ring-accent/20 scale-[1.03] z-10' : 'border-black/[0.04] hover:border-black/[0.1] shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]'} flex flex-col h-full`}
            >
              {plan.recommended && <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-transparent pointer-events-none rounded-[2.5rem]"></div>}
              {plan.recommended && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-[#721C24] text-white text-[11px] font-bold px-4 py-2 rounded-full uppercase tracking-widest shadow-md z-10">
                  ★ Recommended
                </div>
              )}
              <h3 className="font-semibold text-[13px] text-[#888] tracking-[0.2em] uppercase mb-3">{plan.name}</h3>
              <p className="text-[15px] font-light text-[#555] min-h-[44px] mb-8 leading-relaxed">{plan.target}</p>
              
              <div className="mb-10">
                <div className="flex items-baseline">
                  <span className="text-[3.5rem] leading-none font-serif tracking-tight pr-1 text-[#111]">${plan.price}</span>
                  <span className="text-[#888] font-light">/mo</span>
                </div>
                <div className="text-[13px] text-[#888] font-light mt-4 pl-1">+ ${plan.setup} one-time setup</div>
              </div>

              <div className="bg-[#FAFAFA] border border-black/[0.04] rounded-2xl p-5 mb-10 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
                <div className="text-[11px] font-medium uppercase text-[#888] mb-1.5 tracking-widest">Guarantee</div>
                <div className="font-medium text-[15px] text-[#111]">{plan.guarantee}</div>
              </div>

              <div className="space-y-5 mb-14 flex-grow">
                {plan.limits.map((limit, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#111] mr-4 shrink-0 opacity-40"/>
                    <span className="text-[15px] font-light leading-relaxed text-[#555]">{limit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto space-y-4 pt-8 border-t border-black/[0.04]">
                 <Link href={`/get-started?tier=${plan.name.toLowerCase()}`} className="block">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`rounded-full px-6 py-4 text-[15px] w-full font-semibold transition-colors cursor-pointer ${plan.recommended ? 'btn-accent' : 'bg-[#F9F9F9] text-[#111] border border-black/[0.06] hover:border-black/[0.15] shadow-sm hover:bg-white'}`}
                  >
                    Get Started
                  </motion.button>
                </Link>
                <Link href="/contact" className="block text-center text-[13px] font-medium text-[#888] hover:text-[#111] py-2 transition-colors">
                  Book a Call
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add-ons & Overages */}
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 mb-32 max-w-6xl mx-auto items-start">
          <motion.div
             initial={{ y: 40, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.7, ease: "easeOut" }}
             className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-10 md:p-14 border border-black/[0.04] shadow-[0_8px_30px_rgba(0,0,0,0.02)]"
          >
            <h3 className="font-serif text-[2.5rem] mb-10 text-[#111] tracking-tight">Add-ons.</h3>
            <ul className="space-y-2">
              <li className="flex justify-between items-center py-4 border-b border-black/[0.04]">
                <span className="text-[#555] font-light text-[17px]">Additional lead source</span>
                <strong className="font-medium text-[#111] text-[17px]">$247/mo <span className="text-[13px] font-normal text-[#888]">per source</span></strong>
              </li>
              <li className="flex justify-between items-center py-4 border-b border-black/[0.04]">
                <span className="text-[#555] font-light text-[17px]">Additional location</span>
                <strong className="font-medium text-[#111] text-[17px]">$497/mo <span className="text-[13px] font-normal text-[#888]">per location</span></strong>
              </li>
              <li className="flex justify-between items-center py-4 border-b border-black/[0.04]">
                <span className="text-[#555] font-light text-[17px]">Custom voice clone</span>
                <strong className="font-medium text-[#111] text-[17px]">$1,497 <span className="text-[13px] font-normal text-[#888]">one-time</span></strong>
              </li>
              <li className="flex justify-between items-center py-4 border-b border-black/[0.04]">
                <span className="text-[#555] font-light text-[17px]">CRM integration</span>
                <strong className="font-medium text-[#111] text-[17px]">$497/mo <span className="text-[13px] font-normal text-[#888]">ServiceTitan, Jobber</span></strong>
              </li>
              <li className="flex justify-between items-center mt-6 bg-[#FAFAFA] -mx-6 px-6 py-4 rounded-2xl border border-black/[0.04]">
                <span className="font-medium text-[#111] text-[17px]">Annual prepay</span>
                <strong className="uppercase tracking-widest text-[11px] bg-[#111] text-white px-3 py-1.5 rounded-full shadow-sm font-semibold">1 Month Free</strong>
              </li>
            </ul>
          </motion.div>

          <motion.div
             initial={{ y: 40, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
             className="flex flex-col justify-center h-full space-y-10"
          >
            <h3 className="font-serif text-[2.5rem] mb-2 text-[#111] tracking-tight text-balance">If you grow past your plan</h3>
            
            <div className="relative w-full h-48 rounded-[2rem] overflow-hidden border border-black/[0.04] shadow-sm">
              <Image 
                src="https://images.pexels.com/photos/7413915/pexels-photo-7413915.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Business growth chart"
                fill
                className="object-cover"
              />
            </div>

            <p className="text-[#555] font-light leading-relaxed text-[17px]">
              Nothing breaks, nothing&apos;s hidden: <strong className="font-medium text-[#111]">$15</strong> per booked appointment and <strong className="font-medium text-[#111]">$3</strong> per inbound interaction above your cap. Consistently over? We&apos;ll proactively move you to the plan that saves you money. We win when you win.
            </p>
            <div className="bg-[#111] p-10 rounded-[2rem] text-white shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
              <h4 className="font-medium mb-6 text-[15px] uppercase tracking-widest text-[#888] font-sans">The words on your invoice</h4>
              <ul className="text-[15px] space-y-6 text-[#A1A1AA] font-light leading-relaxed">
                <li><strong className="text-white font-medium">Booked appointment:</strong> A confirmed appointment the system puts on your calendar.</li>
                <li><strong className="text-white font-medium">Inbound interaction:</strong> One conversation a customer starts. A quick follow-up text minutes later is the same interaction, not a new one.</li>
              </ul>
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
