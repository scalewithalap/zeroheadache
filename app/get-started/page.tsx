'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function GetStartedPage() {
  const [selectedPlan, setSelectedPlan] = useState('GROWTH');
  const [isAnnual, setIsAnnual] = useState(false);
  const [addons, setAddons] = useState({
    extraSource: 0,
    extraLocation: 0,
    customVoice: false
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tier = params.get('tier');
      if (tier && ['launch', 'growth', 'scale'].includes(tier.toLowerCase())) {
        setSelectedPlan(tier.toUpperCase());
      }
    }
  }, []);

  const plans = {
    LAUNCH: { monthly: 997, setup: 1500, guarantee: 25 },
    GROWTH: { monthly: 1997, setup: 3000, guarantee: 50 },
    SCALE: { monthly: 3997, setup: 5000, guarantee: 100 }
  };

  const currentPlanDetails = plans[selectedPlan as keyof typeof plans];
  const monthlyTotal = (currentPlanDetails.monthly * (isAnnual ? 11/12 : 1)) + (addons.extraSource * 247) + (addons.extraLocation * 497);
  const setupTotal = currentPlanDetails.setup + (addons.customVoice && selectedPlan !== 'SCALE' ? 1497 : 0);

  return (
    <main className="relative w-full text-[#111] pt-40 pb-32">
      <div className="w-full max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-[11px] tracking-[0.2em] font-semibold uppercase text-[#888] mb-6 block">Live in days, guaranteed</span>
          <h1 className="font-serif text-[3.5rem] md:text-[5rem] lg:text-[6rem] tracking-tight leading-[0.9] text-[#111] mb-8 text-balance">
            Start now. Guaranteed from day one.
          </h1>
          <p className="text-[19px] md:text-[21px] text-[#555] leading-relaxed font-light mb-16 max-w-3xl mx-auto">
            Pick a plan, check out, and we start building today — no sales call required. Every plan carries the same deal: <strong className="font-medium text-[#111]">booked appointments in your first 14 days, or your setup fee back.</strong>
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12 lg:gap-16 max-w-6xl mx-auto items-start">
          
          {/* Main Form Area */}
          <div className="space-y-16">
            
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            >
              <h2 className="font-serif text-[2.5rem] mb-10 flex items-center tracking-tight text-[#111]">
                <span className="w-10 h-10 rounded-full bg-[#111] text-white text-[15px] flex items-center justify-center mr-5 font-sans font-medium shadow-[0_4px_14px_rgba(0,0,0,0.1)]">1</span>
                Choose your plan
              </h2>
              
              <div className="grid sm:grid-cols-3 gap-5">
                {(['LAUNCH', 'GROWTH', 'SCALE'] as const).map((plan) => (
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                        window.navigator.vibrate?.(10);
                        setSelectedPlan(plan);
                    }}
                    key={plan}
                    className={`cursor-pointer rounded-[2rem] p-8 transition-all duration-300 relative overflow-hidden ${selectedPlan === plan ? 'bg-white border-accent shadow-[0_16px_40px_rgba(114,28,36,0.15)] scale-[1.02] ring-2 ring-accent/30' : 'bg-white/40 border border-black/[0.04] hover:bg-white hover:border-black/[0.1] hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1'}`}
                  >
                    {selectedPlan === plan && <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent opacity-50 pointer-events-none"></div>}
                    <div className="relative z-10 text-[11px] tracking-[0.1em] font-semibold uppercase mb-4 text-[#888]">
                       {plan} {plan === 'GROWTH' && <span className="text-white font-semibold ml-1.5 bg-[#721C24] px-2 py-0.5 rounded shadow-sm border border-black/[0.04]">★ Rec.</span>}
                    </div>
                    <div className="relative z-10 font-serif text-[2.5rem] tracking-tight mb-2 text-[#111] leading-none">${plans[plan].monthly}</div>
                    <div className="relative z-10 text-[13px] text-[#888] font-light">/mo + ${plans[plan].setup} setup</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Happy Business Owner Stock Photo */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative w-full h-[320px] rounded-[2.5rem] overflow-hidden border border-black/[0.04] shadow-md"
            >
              <Image 
                src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Happy local business owner who successfully scaled with Alap"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-8 right-8 text-white">
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#721C24] text-sm">★</span>
                  ))}
                </div>
                <p className="text-[17px] font-serif italic text-white/90 leading-relaxed mb-1">
                  &quot;Adding Alap was a complete game-changer. We haven't missed a single customer inquiry since going live.&quot;
                </p>
                <span className="text-[12px] font-sans font-semibold tracking-wider uppercase text-accent">Join 250+ service businesses scaling with Alap</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            >
              <h2 className="font-serif text-[2.5rem] mb-10 flex items-center tracking-tight text-[#111]">
                <span className="w-10 h-10 rounded-full bg-[#111] text-white text-[15px] flex items-center justify-center mr-5 font-sans font-medium shadow-[0_4px_14px_rgba(0,0,0,0.1)]">2</span>
                Add what you need
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-6 xl:p-8 border border-black/[0.04] rounded-[1.5rem] bg-white/80 backdrop-blur-md">
                  <div>
                    <div className="font-medium text-[#111] text-[17px] mb-1">Additional lead source</div>
                    <div className="text-[15px] font-light text-[#888]">+ $247/mo</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <motion.button whileTap={{ scale: 0.9 }} onClick={() => { window.navigator.vibrate?.(5); setAddons({...addons, extraSource: Math.max(0, addons.extraSource - 1)}); }} className="w-10 h-10 rounded-full border border-black/[0.08] flex items-center justify-center text-[#111] hover:bg-[#111] hover:text-white transition-colors cursor-pointer">-</motion.button>
                    <span className="w-6 text-center text-[17px] font-medium text-[#111]">{addons.extraSource}</span>
                    <motion.button whileTap={{ scale: 0.9 }} onClick={() => { window.navigator.vibrate?.(10); setAddons({...addons, extraSource: addons.extraSource + 1}); }} className="w-10 h-10 rounded-full border border-black/[0.08] flex items-center justify-center text-[#111] hover:bg-[#111] hover:text-white transition-colors cursor-pointer">+</motion.button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-6 xl:p-8 border border-black/[0.04] rounded-[1.5rem] bg-white/80 backdrop-blur-md">
                  <div>
                    <div className="font-medium text-[#111] text-[17px] mb-1">Additional location</div>
                    <div className="text-[15px] font-light text-[#888]">+ $497/mo</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <motion.button whileTap={{ scale: 0.9 }} onClick={() => { window.navigator.vibrate?.(5); setAddons({...addons, extraLocation: Math.max(0, addons.extraLocation - 1)}); }} className="w-10 h-10 rounded-full border border-black/[0.08] flex items-center justify-center text-[#111] hover:bg-[#111] hover:text-white transition-colors cursor-pointer">-</motion.button>
                    <span className="w-6 text-center text-[17px] font-medium text-[#111]">{addons.extraLocation}</span>
                    <motion.button whileTap={{ scale: 0.9 }} onClick={() => { window.navigator.vibrate?.(10); setAddons({...addons, extraLocation: addons.extraLocation + 1}); }} className="w-10 h-10 rounded-full border border-black/[0.08] flex items-center justify-center text-[#111] hover:bg-[#111] hover:text-white transition-colors cursor-pointer">+</motion.button>
                  </div>
                </div>

                {selectedPlan !== 'SCALE' && (
                  <motion.label whileTap={{ scale: 0.98 }} className="flex items-center justify-between p-6 xl:p-8 border border-black/[0.04] rounded-[1.5rem] bg-white/80 backdrop-blur-md cursor-pointer hover:bg-white tracking-tight transition-all">
                    <div>
                      <div className="font-medium text-[#111] text-[17px] mb-1">Custom voice clone & persona</div>
                      <div className="text-[15px] font-light text-[#888]">+ $1,497 one-time <span className="opacity-70">(Included in Scale)</span></div>
                    </div>
                    <input 
                      type="checkbox" 
                      className="w-6 h-6 rounded-md border-black/[0.1] text-[#111] focus:ring-[#111] accent-[#721C24]" 
                      checked={addons.customVoice}
                      onChange={(e) => { window.navigator.vibrate?.(10); setAddons({...addons, customVoice: e.target.checked}); }}
                    />
                  </motion.label>
                )}

                <motion.label whileTap={{ scale: 0.98 }} className="flex items-center justify-between p-6 xl:p-8 border border-[#721C24] rounded-[1.5rem] bg-[#FAFAFA] cursor-pointer shadow-[0_4px_20px_rgba(114,28,36,0.02)] transition-all">
                  <div>
                    <div className="font-medium text-[#111] text-[17px] flex items-center mb-1">Pay annually <span className="ml-3 text-[10px] uppercase font-bold tracking-[0.1em] bg-black text-white px-3 py-1 rounded-full shadow-sm">1 Month Free</span></div>
                    <div className="text-[15px] font-light text-[#888]">Billed yearly</div>
                  </div>
                  <input 
                    type="checkbox" 
                    className="w-6 h-6 rounded-md border-black/[0.1] text-[#111] focus:ring-[#111] accent-[#721C24]" 
                    checked={isAnnual}
                    onChange={(e) => { window.navigator.vibrate?.(10); setIsAnnual(e.target.checked); }}
                  />
                </motion.label>
              </div>
            </motion.div>
          </div>

          {/* Sticky Checkout Sidebar */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
            className="lg:sticky lg:top-32"
          >
            <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-10 xl:p-12 border border-black/[0.08] shadow-[0_20px_80px_rgba(0,0,0,0.06)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/[0.03] rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-2 mb-6 bg-emerald-50 border border-emerald-500/10 text-emerald-800 px-4 py-2 rounded-full w-fit">
                <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="text-[11px] font-semibold tracking-wide uppercase">Secure SSL Checkout</span>
              </div>

              <h3 className="font-serif text-[28px] mb-8 text-[#111] tracking-tight">Order Summary</h3>
              
              <div className="space-y-5 mb-8 text-[15px] font-light border-b border-black/[0.04] pb-8 text-[#555]">
                <div className="flex justify-between font-medium text-[#111]">
                  <span>{selectedPlan} Plan {isAnnual ? '(Annual)' : '(Monthly)'}</span>
                  <span>${isAnnual ? (plans[selectedPlan as keyof typeof plans].monthly * 11).toLocaleString() : plans[selectedPlan as keyof typeof plans].monthly.toLocaleString()}</span>
                </div>
                {addons.extraSource > 0 && (
                   <div className="flex justify-between">
                     <span>{addons.extraSource}x Extra Source</span>
                     <span>${(addons.extraSource * 247).toLocaleString()}</span>
                   </div>
                )}
                {addons.extraLocation > 0 && (
                   <div className="flex justify-between">
                     <span>{addons.extraLocation}x Extra Location</span>
                     <span>${(addons.extraLocation * 497).toLocaleString()}</span>
                   </div>
                )}
                <div className="flex justify-between font-medium text-[#111] pt-3">
                  <span>One-time Setup</span>
                  <span>${plans[selectedPlan as keyof typeof plans].setup.toLocaleString()}</span>
                </div>
                {addons.customVoice && selectedPlan !== 'SCALE' && (
                  <div className="flex justify-between">
                    <span>Custom Voice Setup</span>
                    <span>$1,497</span>
                  </div>
                )}
              </div>

              <div className="mb-10">
                <div className="flex justify-between items-end mb-2 relative z-10">
                   <span className="font-medium text-[#888] text-[15px] pb-1 uppercase tracking-widest">Due Today</span>
                   <span className="font-serif text-[2.5rem] tracking-tight text-[#111] leading-none">${(isAnnual ? (monthlyTotal * 12) + setupTotal : monthlyTotal + setupTotal).toLocaleString()}</span>
                </div>
                {!isAnnual && <div className="text-right text-[15px] font-light text-[#888]">Then ${Math.round(monthlyTotal).toLocaleString()}/mo</div>}
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { window.navigator.vibrate?.(10); alert('Proceeding to checkout via backend...'); }}
                className="w-full btn-accent rounded-full py-5 font-semibold text-[17px] mb-6 transition-all flex items-center justify-center min-h-[60px] cursor-pointer border-0 shadow-[0_8px_24px_rgba(114,28,36,0.3)] hover:shadow-[0_12px_32px_rgba(114,28,36,0.5)]"
              >
                <Lock className="w-4 h-4 mr-2.5" />
                Proceed to Checkout
              </motion.button>
              
              <div className="text-[13px] text-[#888] text-center leading-relaxed font-light px-2">
                Secure checkout. 14-day guarantee starts at go-live. Miss your target, setup fee refunded.
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <Link href="/contact" className="text-[15px] font-medium text-[#888] hover:text-[#111] transition-colors pb-1 border-b border-black/[0.15] hover:border-black/[0.4]">
                Question first? Book a call.
              </Link>
            </div>
          </motion.div>

        </div>

        {/* Info Blocks */}
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 mt-40 max-w-6xl mx-auto pt-32 border-t border-black/[0.04]">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="font-serif text-[2.5rem] mb-12 text-[#111] tracking-tight text-balance">What happens the minute you pay.</h2>
            <ol className="space-y-8 relative pl-8 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-black/[0.08]">
               {[
                 { title: "Questionnaire lands instantly.", desc: "~10 minutes on your services, hours, and booking rules." },
                 { title: "You submit it.", desc: "The sooner it's in, the sooner your guarantee clock starts." },
                 { title: "60-minute onboarding call.", desc: "We finalize persona, integrations, and escalation rules." },
                 { title: "We build, test, launch.", desc: "50+ simulated scenarios, QA sign-off, live in days." },
                 { title: "The 14-day pilot starts.", desc: "Live dashboard; automatic refund if we miss your target." }
               ].map((step, i) => (
                 <li key={i} className="relative">
                   <div className="absolute -left-[38px] top-1.5 w-3.5 h-3.5 bg-[#111] rounded-full ring-4 ring-white shadow-sm" />
                   <h4 className="font-medium text-[17px] mb-2 text-[#111]">{step.title}</h4>
                   <p className="text-[15px] text-[#555] font-light leading-relaxed">{step.desc}</p>
                 </li>
               ))}
            </ol>
          </motion.div>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="bg-[#FAFAFA] border border-black/[0.04] shadow-[0_8px_30px_rgba(0,0,0,0.02)] rounded-[2.5rem] p-12"
          >
            <h2 className="font-serif text-[2.5rem] mb-10 tracking-tight text-[#111]">Why this is a safe yes.</h2>
            <ul className="space-y-10">
               <li className="flex gap-5">
                  <ShieldCheck className="w-6 h-6 mt-0.5 text-[#111] opacity-70 shrink-0"/>
                  <div>
                    <strong className="text-[17px] font-medium block mb-2 text-[#111]">The risk is ours</strong>
                    <p className="text-[15px] text-[#555] font-light leading-relaxed">The setup fee is guaranteed against a number, in writing.</p>
                  </div>
               </li>
               <li className="flex gap-5">
                  <CheckCircle2 className="w-6 h-6 mt-0.5 text-[#111] opacity-70 shrink-0"/>
                  <div>
                    <strong className="text-[17px] font-medium block mb-2 text-[#111]">The work is ours</strong>
                    <p className="text-[15px] text-[#555] font-light leading-relaxed">Done-for-you build; you never touch configuration.</p>
                  </div>
               </li>
               <li className="flex gap-5">
                  <CheckCircle2 className="w-6 h-6 mt-0.5 text-[#111] opacity-70 shrink-0"/>
                  <div>
                    <strong className="text-[17px] font-medium block mb-2 text-[#111]">Pricing is outcome-aligned</strong>
                    <p className="text-[15px] text-[#555] font-light leading-relaxed">Booked appointments, never per minute.</p>
                  </div>
               </li>
               <li className="flex gap-5">
                  <CheckCircle2 className="w-6 h-6 mt-0.5 text-[#111] opacity-70 shrink-0"/>
                  <div>
                    <strong className="text-[17px] font-medium block mb-2 text-[#111]">If you&apos;re not a fit</strong>
                    <p className="text-[15px] text-[#555] font-light leading-relaxed">Phone barely rings? We&apos;ll tell you before you pay, not after.</p>
                  </div>
               </li>
            </ul>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
