'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { 
  ArrowRight, PhoneCall, MessageSquare, Calendar, RefreshCcw, 
  ShieldCheck, Globe2, Clock, CheckCircle2, XCircle, Plus, Minus,
  Play, Volume2, ChevronLeft, ChevronRight, Star, Quote
} from 'lucide-react';
import { CountUp } from '@/components/CountUp';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  
  // Calculator state
  const [calcVolume, setCalcVolume] = useState(400);
  const [calcMissedRate, setCalcMissedRate] = useState(30);
  const [calcLeadRate, setCalcLeadRate] = useState(50);
  const [calcCloseRate, setCalcCloseRate] = useState(40);
  const [calcTicket, setCalcTicket] = useState(600);

  const calcMissedCalls = Math.round(calcVolume * (calcMissedRate / 100));
  const calcLostLeads = Math.round(calcMissedCalls * (calcLeadRate / 100));
  const calcLostJobs = Math.round(calcLostLeads * (calcCloseRate / 100));
  const calcLostRevenue = Math.round(calcLostJobs * calcTicket);

  const testimonials = [
    {
      quote: "It's like having a super-employee who never sleeps. We've seen a 40% increase in booked jobs simply because we aren't missing calls anymore.",
      author: "Sarah Jenkins",
      role: "Owner, Jenkins HVAC",
      rating: 5,
      metric: "Bookings increased 40%"
    },
    {
      quote: "The multi-language support is incredible. It flawlessly switches to Spanish for our local clientele, making them feel instantly understood and valued.",
      author: "David Ruiz",
      role: "Director, Oasis Dental",
      rating: 5,
      metric: "75+ Languages supported"
    },
    {
      quote: "We were barely keeping up. Now, every single inquiry is logged, qualified, and booked. Best ROI of any tool we've added this year.",
      author: "Michael Chen",
      role: "Founder, Elite Cleaning Bros",
      rating: 5,
      metric: "Response time cut by 90%"
    }
  ];

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const faqs = [
    {
      q: "Will it sound robotic?",
      a: "No — you just heard it. Natural conversation, human handoff when it matters."
    },
    {
      q: "Can I start without a sales call?",
      a: "Yes. Pick a plan, pay, and we're building the same day."
    },
    {
      q: "What happens after I pay?",
      a: "Short questionnaire → 60-minute onboarding call → live in days."
    },
    {
      q: "What if it doesn't deliver?",
      a: "That's what the guarantee is for. We refund your setup fee."
    }
  ];

  return (
    <main className="relative w-full text-black">
      {/* Hero Section */}
      <section 
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 w-full max-w-7xl mx-auto pb-32 min-h-screen"
        style={{ paddingTop: 'calc(8rem + 40px)' }}
      >
        {/* Background Video */}
        <div className="absolute top-0 left-[50%] -translate-x-[50%] w-[100vw] h-full -z-10 overflow-hidden pointer-events-none">
           <video
             autoPlay
             loop
             muted
             playsInline
             className="w-full h-full object-cover opacity-30 mix-blend-multiply"
             src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_015952_e1deeb12-8fb7-4071-a42a-60779fc64ab6.mp4"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F0F4F8]/80 to-[#F0F4F8] backdrop-blur-[2px]"></div>
        </div>

        <span className="text-xs tracking-widest font-semibold uppercase text-[#6F6F6F] mb-6 animate-fade-rise">
          24/7 AI Front Desk for Local Service Businesses
        </span>
        <h1 
          className="font-serif text-[4.5rem] leading-[0.9] sm:text-[6.5rem] md:text-[8.5rem] lg:text-[10.5rem] font-normal text-black animate-fade-rise max-w-[80rem]"
          style={{ letterSpacing: '-0.04em' }}
        >
          Hear it book a <span className="text-[#888] italic">real job</span><br className="hidden lg:block"/> in 47 seconds.
        </h1>

        <div className="max-w-3xl mt-12 animate-fade-rise-delay">
          <p className="text-[17px] sm:text-[19px] md:text-[21px] font-light leading-relaxed text-[#6F6F6F]">
            Then let it do the same for your business — <strong className="text-[#111] font-medium">guaranteed: 25 booked appointments in your first 14 days, or your setup fee back.</strong> Our AI agent answers every call, text, and message in under a second, 24/7, in 75+ languages — qualifies the lead, and books it straight into your calendar.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5 mt-14 animate-fade-rise-delay-2">
          <Link href="/get-started">
            <motion.button 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }}
              className="group rounded-full px-10 py-4 text-[17px] tracking-tight font-medium bg-[#111] text-white transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_20px_rgba(0,0,0,0.1)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_12px_24px_rgba(0,0,0,0.15)] ring-1 ring-[#111] whitespace-nowrap flex items-center justify-center min-h-[56px]"
            >
              Get Started
              <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </Link>
          <Link href="/contact">
            <motion.button 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }}
              className="rounded-full px-10 py-4 text-[17px] tracking-tight font-medium bg-white/80 text-[#111] border border-black/[0.08] hover:bg-white hover:border-black/[0.15] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all whitespace-nowrap shadow-[0_2px_10px_rgba(0,0,0,0.02)] min-h-[56px] flex items-center justify-center backdrop-blur-sm"
            >
              Book a Call
            </motion.button>
          </Link>
        </div>
        <p className="text-sm text-[#6F6F6F] mt-4 animate-fade-rise-delay-2 italic">
          Start today, or book a free 30-minute discovery call.
        </p>

        {/* Trust strip */}
        <div className="mt-20 pt-10 border-t border-black/[0.04] w-full max-w-4xl flex flex-wrap justify-center gap-x-14 gap-y-6 text-[13px] uppercase tracking-widest text-[#888] font-medium animate-fade-rise-delay-2">
          <span className="flex items-center"><Clock className="w-4 h-4 mr-3 opacity-40"/> Answers in &lt;1s</span>
          <span className="flex items-center"><Globe2 className="w-4 h-4 mr-3 opacity-40"/> 75+ languages</span>
          <span className="flex items-center"><PhoneCall className="w-4 h-4 mr-3 opacity-40"/> 100+ concurrent</span>
          <span className="flex items-center"><ShieldCheck className="w-4 h-4 mr-3 opacity-40"/> 99.9% uptime</span>
        </div>
      </section>

      {/* Transcript Section */}
      <section className="relative z-10 bg-white/40 backdrop-blur-2xl py-32 lg:py-40 border-y border-white/60 shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-7xl mx-auto px-6"
        >
          <div className="flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-24 mx-auto md:max-w-6xl">
            <div className="w-full lg:w-[45%]">
              <h2 className="font-serif text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] text-[#111] mb-6 tracking-tight leading-[1] text-balance">The Transcript.</h2>
              <p className="text-[#6F6F6F] text-[17px] md:text-[19px] font-light leading-relaxed mb-10">
                For the non-watchers: here is a real transcript of a support call handled gracefully from pick-up to booking in under a minute.
              </p>
                    {/* Video Player Placeholder / Mockup */}
              <div className="w-full bg-[#FAFAFA] p-[10px] rounded-[2rem] border border-black/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.04)] animate-fade-rise-delay-2 backdrop-blur-sm">
                <div className="w-full aspect-video bg-[#0A0A0A] rounded-[1.5rem] relative overflow-hidden group cursor-pointer flex items-center justify-center shadow-2xl">
                   <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay transition-transform duration-700 group-hover:scale-105"></div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                   
                   <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/20 z-10 relative">
                      <div className="absolute inset-0 rounded-full ring-2 ring-white/30 animate-ping opacity-20"></div>
                      <Play className="w-8 h-8 text-white ml-2 drop-shadow-md" fill="currentColor" />
                   </div>

                   <div className="absolute bottom-6 left-8 right-8 flex items-center space-x-4 text-white z-10">
                      <Volume2 className="w-5 h-5 opacity-80 hover:opacity-100 transition-opacity"/>
                      <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer">
                          <div className="w-1/3 h-full bg-white rounded-full relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow blur-[1px]"></div>
                          </div>
                      </div>
                      <span className="text-sm opacity-80">00:47</span>
                   </div>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-[55%] space-y-8 text-[15px]">
              <div className="bg-white/90 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] border border-black/[0.06] shadow-[0_12px_40px_rgba(0,0,0,0.04)] flex flex-col gap-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 rounded-full blur-[60px] pointer-events-none"></div>
                <div className="flex gap-5 relative z-10 group">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#F5F5F5] border border-black/[0.04] flex items-center justify-center text-[#888] shadow-sm transition-transform group-hover:scale-110"><PhoneCall className="w-4 h-4"/></div>
                  <div>
                    <h4 className="font-medium text-[#111] mb-1 font-sans text-sm tracking-wide uppercase">Caller</h4>
                    <p className="text-[#555] font-light leading-relaxed bg-[#F8F9FA] px-5 py-3.5 rounded-2xl rounded-tl-sm border border-black/[0.03] shadow-sm transform transition-all group-hover:-translate-y-0.5 inline-block">&quot;Hi — my AC just died and it&apos;s 95 out.&quot;</p>
                  </div>
                </div>
                
                <div className="flex gap-5 relative z-10 group flex-row-reverse">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#111] shadow-[0_4px_10px_rgba(0,0,0,0.2)] text-white flex items-center justify-center transition-transform group-hover:scale-110"><ShieldCheck className="w-5 h-5"/></div>
                  <div className="text-right">
                    <h4 className="font-medium text-[#111] mb-1 font-sans text-sm tracking-wide uppercase">Front desk <span className="text-[#888] font-normal italic lowercase">(AI)</span></h4>
                    <p className="text-white leading-relaxed bg-[#111] px-5 py-3.5 rounded-2xl rounded-tr-sm shadow-md inline-block text-left transform transition-all group-hover:-translate-y-0.5">&quot;Sorry to hear that — let&apos;s get someone out fast. Is it cooling poorly, or fully stopped? And is this the address ending in Maple Street?&quot;</p>
                  </div>
                </div>

                <div className="flex gap-5 relative z-10 group">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#F5F5F5] border border-black/[0.04] flex items-center justify-center text-[#888] shadow-sm transition-transform group-hover:scale-110"><PhoneCall className="w-4 h-4"/></div>
                  <div>
                    <h4 className="font-medium text-[#111] mb-1 font-sans text-sm tracking-wide uppercase">Caller</h4>
                    <p className="text-[#555] font-light leading-relaxed bg-[#F8F9FA] px-5 py-3.5 rounded-2xl rounded-tl-sm border border-black/[0.03] shadow-sm transform transition-all group-hover:-translate-y-0.5 inline-block">&quot;Fully dead. Yes, Maple.&quot;</p>
                  </div>
                </div>

                <div className="flex gap-5 relative z-10 group flex-row-reverse">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#111] shadow-[0_4px_10px_rgba(0,0,0,0.2)] text-white flex items-center justify-center transition-transform group-hover:scale-110"><Calendar className="w-5 h-5"/></div>
                  <div className="text-right">
                    <h4 className="font-medium text-[#111] mb-1 font-sans text-sm tracking-wide uppercase">Front desk <span className="text-[#888] font-normal italic lowercase">(AI)</span></h4>
                    <p className="text-white leading-relaxed bg-[#111] px-5 py-3.5 rounded-2xl rounded-tr-sm shadow-md inline-block text-left transform transition-all group-hover:-translate-y-0.5">&quot;We&apos;ve got a tech window tomorrow 8–10 AM, or Thursday 1–3 PM. Which works?&quot;</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-[13px] md:text-sm text-[#888] font-light leading-relaxed pl-5 border-l-2 border-black/[0.06]">
                <CheckCircle2 className="w-5 h-5 text-black shrink-0"/>
                <span><strong className="text-black font-medium">Booked.</strong> Confirmed by text. Reminder scheduled. If the call had turned complex, it would have handed off to your team.</span>
              </div>

            </div>
          </div>
        </motion.div>
      </section>

      {/* Calculator / Receipt Section */}
      <section className="relative z-10 py-32 lg:py-40 bg-transparent">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-20 mx-auto sm:max-w-5xl">
            <h2 className="font-serif text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] text-[#111] mb-6 tracking-tight leading-[1] text-balance">The receipt: what missed calls cost.</h2>
            <p className="text-[17px] md:text-[19px] text-[#6F6F6F] font-light leading-relaxed">
              You didn&apos;t see the money leave. It left through the calls nobody answered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* The Math Canvas */}
            <div className="bg-[#111] text-white p-12 md:p-14 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.15)] relative overflow-hidden border border-white/10">
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 blur-[80px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
              
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#888] mb-10">A worked example:</h3>
              
              <div className="space-y-8 text-[17px] font-light text-white/90">
                <div className="flex justify-between items-end border-b border-white/10 pb-5">
                  <span className="text-[#A1A1AA]">400 calls/mo × 30% missed</span>
                  <span className="font-medium text-white"><CountUp end={120} /> missed</span>
                </div>
                <div className="flex justify-between items-end border-b border-white/10 pb-5">
                  <span className="text-[#A1A1AA] flex items-center"><Minus className="w-4 h-4 mr-3 opacity-50"/> × ~50% real opportunities</span>
                  <span className="font-medium text-white"><CountUp end={60} /> lost leads</span>
                </div>
                <div className="flex justify-between items-end border-b border-white/10 pb-5">
                  <span className="text-[#A1A1AA] flex items-center"><Minus className="w-4 h-4 mr-3 opacity-50"/> × 40% close rate</span>
                  <span className="font-medium text-white"><CountUp end={24} /> lost jobs</span>
                </div>
                <div className="flex justify-between items-end pt-6">
                  <span className="text-[#A1A1AA]">× $600 average ticket</span>
                  <span className="text-4xl font-serif font-normal text-white tracking-tight">—$<CountUp end={14400} /> <span className="text-lg text-[#888] font-sans italic font-light">/ mo</span></span>
                </div>
              </div>
            </div>

            {/* Context */}
            <div className="space-y-8 text-[17px] md:text-[19px] font-light leading-relaxed text-[#555]">
              <p>
                Every line is defensible: local businesses miss ~27% of calls on average — HVAC up to 38% (Boltcall, 2026).
              </p>
              <p>
                Most voicemail callers never call back (62–85%). Respond within five minutes and you&apos;re <strong className="font-medium text-[#111]">21× more likely to qualify the lead</strong> (Harvard Business Review, 2011).
              </p>
              <button onClick={() => setIsCalculatorOpen(true)} className="inline-flex items-center text-[15px] font-medium text-[#111] hover:text-[#555] transition-colors border-b border-black/[0.15] hover:border-black/[0.4] pb-1 mt-4 cursor-pointer">
                Run your own numbers (Missed-call calculator) <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="how-it-works" className="relative z-10 py-32 lg:py-40 bg-white/40 backdrop-blur-2xl border-y border-white/60 shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-7xl mx-auto px-6 text-center md:text-left"
        >
          <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-black/[0.04] pb-12">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] text-[#111] mb-6 tracking-tight leading-[1]">What it does.</h2>
              <p className="text-[17px] md:text-[19px] text-[#6F6F6F] leading-relaxed font-light">
                It doesn&apos;t just answer the phone. It&apos;s a fully integrated operational engine for your front desk.
              </p>
            </div>
            <Link href="/how-it-works" className="hidden md:inline-flex items-center text-[15px] font-medium text-[#111] hover:text-[#555] transition-colors border-b border-black/[0.15] hover:border-black/[0.4] pb-1 mb-2">
              See the full machinery <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
              className="group bg-white/80 backdrop-blur-xl border border-black/[0.04] shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-black/[0.08] transition-all p-10 md:p-12 rounded-[2.5rem] flex flex-col items-center md:items-start text-center md:text-left relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <div className="w-14 h-14 bg-[#111] shadow-[0_6px_16px_rgba(0,0,0,0.15)] text-white rounded-[1.25rem] flex items-center justify-center shrink-0 mb-8 mt-2 relative z-10 transition-transform group-hover:scale-110 duration-500">
                <Globe2 className="w-6 h-6"/>
              </div>
              <h3 className="font-medium text-[22px] tracking-tight text-[#111] mb-3 relative z-10">Captures every lead</h3>
              <p className="text-[#666] font-light leading-relaxed text-[15px] relative z-10">
                Phone, SMS, web chat, WhatsApp, Instagram & Facebook DMs, email, Google Business, Yelp, Thumbtack, Angi.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
              className="group bg-white/80 backdrop-blur-xl border border-black/[0.04] shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-black/[0.08] transition-all p-10 md:p-12 rounded-[2.5rem] flex flex-col items-center md:items-start text-center md:text-left relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <div className="w-14 h-14 bg-white border border-black/[0.06] text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] rounded-[1.25rem] flex items-center justify-center shrink-0 mb-8 mt-2 relative z-10 transition-transform group-hover:scale-110 duration-500">
                <ShieldCheck className="w-6 h-6"/>
              </div>
              <h3 className="font-medium text-[22px] tracking-tight text-[#111] mb-3 relative z-10">Qualifies instantly</h3>
              <p className="text-[#666] font-light leading-relaxed text-[15px] relative z-10">
                Your questions, your rules, urgency flagged. It filters out spam and ranks hot leads immediately.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
              className="group bg-white/80 backdrop-blur-xl border border-black/[0.04] shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-black/[0.08] transition-all p-10 md:p-12 rounded-[2.5rem] flex flex-col items-center md:items-start text-center md:text-left relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <div className="w-14 h-14 bg-white border border-black/[0.06] text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] rounded-[1.25rem] flex items-center justify-center shrink-0 mb-8 mt-2 relative z-10 transition-transform group-hover:scale-110 duration-500">
                <Calendar className="w-6 h-6"/>
              </div>
              <h3 className="font-medium text-[22px] tracking-tight text-[#111] mb-3 relative z-10">Books automatically</h3>
              <p className="text-[#666] font-light leading-relaxed text-[15px] relative z-10">
                Real calendar integration, transactional holds, zero double-bookings. Directly mapped to dispatch.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
              className="group bg-white/80 backdrop-blur-xl border border-black/[0.04] shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-black/[0.08] transition-all p-10 md:p-12 rounded-[2.5rem] flex flex-col items-center md:items-start text-center md:text-left relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <div className="w-14 h-14 bg-white border border-black/[0.06] text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] rounded-[1.25rem] flex items-center justify-center shrink-0 mb-8 mt-2 relative z-10 transition-transform group-hover:scale-110 duration-500">
                <RefreshCcw className="w-6 h-6"/>
              </div>
              <h3 className="font-medium text-[22px] tracking-tight text-[#111] mb-3 relative z-10">Recovers & reminds</h3>
              <p className="text-[#666] font-light leading-relaxed text-[15px] relative z-10">
                Instant missed-call text-back, appointment reminders, reschedules, and automatic waitlist fills.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
              className="bg-[#111] rounded-[2rem] p-10 md:p-14 border border-white/10 text-white shadow-[0_20px_40px_rgba(0,0,0,0.15)] md:col-span-2 lg:col-span-2 flex flex-col md:flex-row items-center md:items-center text-center md:text-left gap-10"
            >
              <div className="w-20 h-20 bg-white/10 border border-white/10 text-white rounded-full flex items-center justify-center shrink-0">
                <MessageSquare className="w-10 h-10"/>
              </div>
              <div className="flex-1">
                 <h3 className="font-serif text-[2rem] md:text-[2.5rem] tracking-tight mb-4 leading-tight">Escalates like a pro.</h3>
                 <p className="text-[#A1A1AA] font-light leading-relaxed text-[17px] max-w-xl">
                   Complex or sensitive calls seamlessly route to your human team with a full contextual summary attached. You only step in when it truly matters.
                 </p>
              </div>
            </motion.div>
          </div>
          
          <div className="mt-12 md:hidden">
             <Link href="/how-it-works" className="inline-flex items-center text-[15px] font-medium text-[#111] transition-colors py-3 min-h-[48px] border-b border-black/[0.15]">
                See the full machinery <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
          </div>
        </motion.div>
      </section>

      {/* Multichannel / Languages */}
      <section className="relative z-10 py-32 lg:py-40 bg-transparent text-center flex flex-col justify-center min-h-[70vh]">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-7xl mx-auto px-6"
        >
          <div className="mx-auto sm:max-w-4xl text-center md:text-left">
            <h2 className="font-serif text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] tracking-tight leading-[0.95] text-[#111] mb-10 text-balance">One AI, one memory<br className="hidden md:block"/> on every channel.</h2>
            <p className="text-[17px] md:text-[21px] text-[#555] font-light leading-relaxed max-w-3xl mb-16 mx-auto md:mx-0">
              A customer who calls, then texts, then DMs is <strong className="text-[#111] font-medium">one continuous conversation</strong>, never a cold start. And because nearly 1 in 5 U.S. residents speak a language other than English at home (U.S. Census Bureau, 2022), it answers in <strong className="text-[#111] font-medium">75+ languages</strong>, switching automatically mid-conversation.
            </p>
          
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[13px] tracking-widest uppercase text-[#888] font-medium">
              <div className="px-5 py-2.5 border border-black/[0.08] shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-full bg-white/50">English</div>
              <div className="px-5 py-2.5 border border-black/[0.08] shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-full bg-white/50">Español</div>
              <div className="px-5 py-2.5 border border-black/[0.08] shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-full bg-white/50">Français</div>
              <div className="px-5 py-2.5 border border-black/[0.08] shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-full bg-white/50">Deutsch</div>
              <div className="px-5 py-2.5 border border-black/[0.04] bg-[#F5F5F5] rounded-full text-[#111]">+ 71 MORE</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Pricing / Guarantee */}
      <section id="pricing" className="relative z-10 py-32 lg:py-40 bg-white/40 backdrop-blur-2xl text-[#111] border-y border-white/60 shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-16 lg:gap-24"
        >
          
          <div className="lg:col-span-2 space-y-8 flex flex-col justify-center">
            <h2 className="font-serif text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] tracking-tight leading-[1] text-[#111] mb-2">The hiring math.</h2>
            <div className="text-[17px] font-light text-[#555] leading-relaxed space-y-6">
              <p>
                You&apos;ve tried to hire this person. There were no applicants — the posting would read: 
              </p>
              <div className="italic my-6 pl-6 border-l-2 border-black/[0.15] text-[#111] font-serif text-[20px] md:text-[22px] leading-snug">
                &quot;Answer in under a second, work 168 hours a week, speak 75 languages, handle 100 calls at once, never call in sick.&quot;
              </div>
              <p>
                A full-time receptionist runs roughly $35,000+ a year before benefits and covers <strong className="font-medium text-[#111]">40</strong> of the week&apos;s 168 hours. 
              </p>
              <p className="text-[#111] font-medium text-[19px] pt-2">
                The Launch plan is $997/mo — about $33 a day — and covers all 168.
              </p>
              <p className="text-[#888] text-[15px] italic pt-2 border-t border-black/[0.04]">
                It&apos;s not a replacement for your people. It&apos;s the shift no person can work.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
             <div className="bg-white/80 border border-black/[0.06] rounded-[2rem] p-10 md:p-14 shadow-[0_8px_40px_rgba(0,0,0,0.03)] backdrop-blur-md">
                <h3 className="font-serif text-[2rem] md:text-[2.5rem] mb-4 text-[#111] tracking-tight">The guarantee, in full.</h3>
                <p className="text-[17px] font-light text-[#555] mb-12">
                  <strong className="text-[#111] font-medium">This is not a free trial.</strong> The system is live and booking real jobs from day one.
                </p>

                <div className="space-y-4 text-[15px]">
                  {/* Table Header */}
                  <div className="grid grid-cols-2 pb-5 border-b border-black/[0.08] text-[#888] uppercase tracking-widest text-[11px] font-semibold">
                    <div>Plan</div>
                    <div className="text-right">Guaranteed bookings (first 14 days)</div>
                  </div>

                  {/* Rows */}
                  <div className="grid grid-cols-2 py-6 border-b border-black/[0.03] items-center">
                    <div>
                      <div className="font-sans font-medium text-[19px] text-[#111]">Launch</div>
                      <div className="text-[#888] font-light mt-1.5">$997/mo + $1,500 setup</div>
                    </div>
                    <div className="text-right font-serif text-[2.5rem] md:text-[3rem] text-[#111] leading-none">25</div>
                  </div>

                  <div className="grid grid-cols-2 py-6 border-b border-black/[0.03] items-center">
                    <div>
                      <div className="font-sans font-medium text-[19px] text-[#111]">Growth</div>
                      <div className="text-[#888] font-light mt-1.5">$1,997/mo + $3,000 setup</div>
                    </div>
                    <div className="text-right font-serif text-[2.5rem] md:text-[3rem] text-[#111] leading-none">50</div>
                  </div>

                  <div className="grid grid-cols-2 py-6 border-b border-black/[0.03] items-center">
                    <div>
                      <div className="font-sans font-medium text-[19px] text-[#111]">Scale</div>
                      <div className="text-[#888] font-light mt-1.5">$3,997/mo + $5,000 setup</div>
                    </div>
                    <div className="text-right font-serif text-[2.5rem] md:text-[3rem] text-[#111] leading-none">100</div>
                  </div>
                </div>

                <div className="mt-10 pt-10 border-t border-black/[0.04] space-y-5">
                  <p className="text-[#111] text-[17px] font-light leading-relaxed">
                    Hit the inbound lead volume we agree on up front, and if we miss your number, <strong className="font-medium">the setup fee is refunded — all of it.</strong>
                  </p>
                  <p className="text-[13px] text-[#888] font-light">
                    Fine print, in plain English: net-new, system-created bookings count; we can&apos;t book calls that never come.
                  </p>
                </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Target Audience */}
      <section className="relative z-10 py-32 lg:py-40 bg-transparent">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 lg:gap-32"
        >
          
          <div>
            <h2 className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3rem] text-[#111] mb-12 tracking-tight">Who this is <span className="relative inline-block"><span className="relative z-10">NOT</span><span className="absolute left-0 bottom-1/2 w-full h-[6px] bg-red-500/30 -rotate-3 z-0"></span></span> for.</h2>
            <ul className="space-y-10">
              <li className="flex gap-5">
                <XCircle className="w-6 h-6 text-red-500/70 shrink-0 mt-1"/>
                <div>
                  <h4 className="font-medium text-[19px] text-[#111] mb-2 tracking-tight">Your phone barely rings.</h4>
                  <p className="text-[#666] font-light text-[15px] leading-relaxed">Your bottleneck is demand — and we don&apos;t do marketing, ads, SEO, or lead generation. Ever.</p>
                </div>
              </li>
              <li className="flex gap-5">
                <XCircle className="w-6 h-6 text-red-500/70 shrink-0 mt-1"/>
                <div>
                  <h4 className="font-medium text-[19px] text-[#111] mb-2 tracking-tight">Your average booking is &lt; $100.</h4>
                  <p className="text-[#666] font-light text-[15px] leading-relaxed">The math gets thin. You need higher ticket values to justify the infrastructure.</p>
                </div>
              </li>
              <li className="flex gap-5">
                <XCircle className="w-6 h-6 text-red-500/70 shrink-0 mt-1"/>
                <div>
                  <h4 className="font-medium text-[19px] text-[#111] mb-2 tracking-tight">You already answer instantly 24/7.</h4>
                  <p className="text-[#666] font-light text-[15px] leading-relaxed">Rare — but if you already pick up every call in one second in 75 languages, you don&apos;t need us.</p>
                </div>
              </li>
            </ul>
            <p className="mt-12 font-medium text-[17px] text-[#111] bg-[#FAFAFA] px-6 py-5 rounded-[1.5rem] border border-black/[0.04] shadow-[0_2px_10px_rgba(0,0,0,0.01)] inline-block">
              Everyone else: you&apos;re exactly who this was built for.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3rem] text-[#111] mb-12 tracking-tight underline decoration-black/[0.08] decoration-4 underline-offset-8">Built for high-ticket local services</h2>
            <div className="flex flex-wrap gap-3 mb-12 text-[15px] font-medium tracking-tight">
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Salons & spas</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Gyms & studios</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">HVAC</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Plumbing</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Electrical</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Roofing</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Landscaping</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Cleaning</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Auto repair</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Pet care</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Dental</span>
              <span className="px-5 py-2.5 bg-white border border-black/[0.08] rounded-full text-[#111] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow cursor-default">Med spas</span>
            </div>
            <p className="text-[1.75rem] md:text-[2rem] font-serif text-[#555] leading-snug">
              If every booking is <strong className="text-[#111] font-sans font-medium tracking-tight">worth $100+</strong>, every missed call is worth capturing.
            </p>
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative z-10 py-32 lg:py-40 bg-white/40 backdrop-blur-2xl border-y border-white/60 shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
         <motion.div 
           initial={{ y: 40, opacity: 0 }}
           whileInView={{ y: 0, opacity: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.7, ease: "easeOut" }}
           className="w-full max-w-7xl mx-auto px-6"
         >
           <div className="mx-auto max-w-3xl">
             <h2 className="font-serif text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] tracking-tight text-[#111] mb-12 text-center">Mini-FAQ</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className={`bg-white/80 backdrop-blur-xl border ${openFaq === idx ? 'border-black/[0.1] shadow-[0_8px_30px_rgba(0,0,0,0.06)]' : 'border-black/[0.04] shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-black/[0.08]'} rounded-[1.5rem] overflow-hidden transition-all duration-300`}>
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left px-8 py-7 flex justify-between items-center focus:outline-none min-h-[48px]"
                  >
                    <span className="font-medium text-[17px] md:text-[19px] text-[#111] tracking-tight">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: openFaq === idx ? 180 : 0, backgroundColor: openFaq === idx ? '#111' : '#F5F5F5' }}
                      transition={{ duration: 0.3 }}
                      className="w-10 h-10 shrink-0 rounded-full border border-black/[0.04] flex items-center justify-center ml-4 shadow-sm"
                    >
                      {openFaq === idx ? (
                        <Minus className="w-5 h-5 text-white" />
                      ) : (
                        <Plus className="w-5 h-5 text-[#111] opacity-70" />
                      )}
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <p className="px-8 pb-8 text-[#555] font-light leading-relaxed text-[15px] md:text-[17px]">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                 </div>
               ))}
             </div>
             
             <div className="mt-14 text-center">
               <Link href="/faq" className="inline-flex items-center text-[15px] font-medium text-[#111] hover:text-[#555] transition-colors border-b border-black/[0.15] hover:border-black/[0.4] pb-1">
                 All questions answered (FAQ) <ArrowRight className="ml-2 w-4 h-4" />
               </Link>
             </div>
           </div>
         </motion.div>
      </section>

      {/* Testimonials Carousel */}
      <section className="relative z-10 py-32 lg:py-40 bg-transparent overflow-hidden">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-20 mx-auto sm:max-w-4xl">
            <h2 className="font-serif text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] tracking-tight text-[#111] mb-6">Proven in the field.</h2>
            <p className="text-[17px] md:text-[19px] text-[#6F6F6F] font-light leading-relaxed max-w-2xl mx-auto">
              Hear from the businesses that have stopped missing opportunities and started growing revenue effortlessly.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-10 md:p-16 lg:p-20 shadow-[0_20px_60px_rgba(0,0,0,0.04)] border border-black/[0.04] flex flex-col items-center text-center relative"
              >
                <Quote className="w-16 h-16 text-black/[0.03] absolute top-10 left-10 md:left-14 hidden md:block" />
                
                <div className="flex gap-1.5 mb-10">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#111] text-[#111]" />
                  ))}
                </div>
                
                <p className="text-[20px] md:text-[28px] lg:text-[34px] font-serif text-[#111] leading-snug mb-12 relative z-10 text-balance tracking-tight">
                  &quot;{testimonials[currentTestimonial].quote}&quot;
                </p>
                
                <div className="flex flex-col items-center">
                  <div className="font-medium text-[19px] tracking-tight text-[#111] mb-1">{testimonials[currentTestimonial].author}</div>
                  <div className="text-[#888] font-light text-[15px]">{testimonials[currentTestimonial].role}</div>
                </div>

                <div className="mt-8 bg-[#FAFAFA] border border-black/[0.06] px-5 py-2.5 rounded-full text-[13px] font-medium tracking-wide text-[#111] uppercase inline-flex items-center shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2.5"></span>
                  {testimonials[currentTestimonial].metric}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-4 mt-12">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={prevTestimonial}
                className="w-14 h-14 rounded-full border border-black/[0.08] flex items-center justify-center bg-white text-[#111] hover:bg-[#111] hover:text-white transition-colors shadow-sm min-w-[56px] min-h-[56px]"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextTestimonial}
                className="w-14 h-14 rounded-full border border-black/[0.08] flex items-center justify-center bg-white text-[#111] hover:bg-[#111] hover:text-white transition-colors shadow-sm min-w-[56px] min-h-[56px]"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-40 lg:py-56 bg-transparent text-center px-6">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-serif text-[4rem] sm:text-[5rem] md:text-[6.5rem] text-[#111] mb-8 leading-[0.9] tracking-tight text-balance">
            47 seconds to see it.<br/>14 days to prove it.
          </h2>
          <p className="text-[19px] md:text-[21px] text-[#555] font-light max-w-2xl mx-auto mb-16 leading-relaxed">
            Get started in minutes, or book a free 30-minute call and watch it book a job live.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link href="/get-started" className="w-[80%] sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full px-12 py-5 text-[17px] tracking-tight font-medium bg-[#111] text-white shadow-[0_8px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.15)] flex items-center justify-center w-full min-h-[64px] transition-all whitespace-nowrap"
              >
                Get Started
                <ArrowRight className="ml-3 w-5 h-5" />
              </motion.button>
            </Link>
            <Link href="/contact" className="w-[80%] sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full px-12 py-5 text-[17px] tracking-tight font-medium bg-white/80 text-[#111] border border-black/[0.08] hover:bg-white hover:border-black/[0.15] transition-all shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_14px_rgba(0,0,0,0.05)] w-full min-h-[64px] whitespace-nowrap"
              >
                Book a Call
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ROI Calculator Modal */}
      <AnimatePresence>
        {isCalculatorOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCalculatorOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] w-full max-w-4xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col md:flex-row relative"
            >
              <button 
                onClick={() => setIsCalculatorOpen(false)}
                className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] flex items-center justify-center text-[#111] transition-colors z-20"
              >
                <Plus className="w-5 h-5 rotate-45" />
              </button>

              <div className="flex-1 p-8 md:p-12 border-b md:border-b-0 md:border-r border-black/[0.06] bg-[#FAFAFA] overflow-y-auto max-h-[60vh] md:max-h-none">
                <h3 className="font-serif text-[2rem] md:text-[2.5rem] tracking-tight text-[#111] mb-2 leading-tight">Your Numbers</h3>
                <p className="text-[#6F6F6F] font-light text-[15px] mb-8 md:mb-10 pb-6 border-b border-black/[0.04]">Adjust the sliders to see exactly how much missed calls are costing you.</p>

                <div className="space-y-6 md:space-y-8">
                  <div>
                    <div className="flex justify-between mb-3 text-[15px]">
                      <span className="font-medium text-[#111]">Monthly Call Volume</span>
                      <span className="text-[#888]">{calcVolume.toLocaleString()} calls</span>
                    </div>
                    <input title="Monthly Call Volume" type="range" min="50" max="2000" step="10" value={calcVolume} onChange={(e) => setCalcVolume(Number(e.target.value))} className="w-full accent-[#111] h-1.5 bg-[#E5E5E5] rounded-full appearance-none cursor-pointer" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-3 text-[15px]">
                      <span className="font-medium text-[#111]">% Missed Calls</span>
                      <span className="text-[#888]">{calcMissedRate}%</span>
                    </div>
                    <input title="Missed Call Rate" type="range" min="5" max="80" step="1" value={calcMissedRate} onChange={(e) => setCalcMissedRate(Number(e.target.value))} className="w-full accent-[#111] h-1.5 bg-[#E5E5E5] rounded-full appearance-none cursor-pointer" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-3 text-[15px]">
                      <span className="font-medium text-[#111]">Lead Qualification Rate</span>
                      <span className="text-[#888]">{calcLeadRate}%</span>
                    </div>
                    <input title="Lead Qualification Rate" type="range" min="10" max="100" step="5" value={calcLeadRate} onChange={(e) => setCalcLeadRate(Number(e.target.value))} className="w-full accent-[#111] h-1.5 bg-[#E5E5E5] rounded-full appearance-none cursor-pointer" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-3 text-[15px]">
                      <span className="font-medium text-[#111]">Average Close Rate</span>
                      <span className="text-[#888]">{calcCloseRate}%</span>
                    </div>
                    <input title="Average Close Rate" type="range" min="10" max="100" step="5" value={calcCloseRate} onChange={(e) => setCalcCloseRate(Number(e.target.value))} className="w-full accent-[#111] h-1.5 bg-[#E5E5E5] rounded-full appearance-none cursor-pointer" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-3 text-[15px]">
                      <span className="font-medium text-[#111]">Average Ticket Size</span>
                      <span className="text-[#888]">${calcTicket.toLocaleString()}</span>
                    </div>
                    <input title="Average Ticket Size" type="range" min="100" max="5000" step="50" value={calcTicket} onChange={(e) => setCalcTicket(Number(e.target.value))} className="w-full accent-[#111] h-1.5 bg-[#E5E5E5] rounded-full appearance-none cursor-pointer" />
                  </div>
                </div>
              </div>

              <div className="flex-1 p-8 md:p-12 bg-[#111] text-white overflow-hidden relative flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 blur-[80px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#888] mb-8 md:mb-10">The Receipt</h3>
                  
                  <div className="space-y-6 md:space-y-8 text-[15px] md:text-[17px] font-light text-white/90 relative z-10">
                    <div className="flex justify-between items-end border-b border-white/10 pb-5">
                      <span className="text-[#A1A1AA]">{calcVolume} calls × {calcMissedRate}%</span>
                      <span className="font-medium text-white">{calcMissedCalls.toLocaleString()} missed</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-white/10 pb-5">
                      <span className="text-[#A1A1AA] flex items-center"><Minus className="w-4 h-4 mr-2 opacity-50"/> × {calcLeadRate}% real leads</span>
                      <span className="font-medium text-white">{calcLostLeads.toLocaleString()} lost leads</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-white/10 pb-5">
                      <span className="text-[#A1A1AA] flex items-center"><Minus className="w-4 h-4 mr-2 opacity-50"/> × {calcCloseRate}% close rate</span>
                      <span className="font-medium text-white">{calcLostJobs.toLocaleString()} lost jobs</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8 relative z-10">
                  <div className="text-[15px] text-[#888] mb-1">Lost Revenue Potential</div>
                  <div className="text-4xl md:text-5xl font-serif font-normal text-white tracking-tight leading-none mb-6">
                    —${calcLostRevenue.toLocaleString()} <span className="text-xl text-[#888] font-sans italic font-light">/ mo</span>
                  </div>
                  <Link href="/get-started">
                    <button className="w-full bg-white text-[#111] rounded-full py-4 text-[17px] font-medium shadow-[0_4px_14px_rgba(255,255,255,0.1)] hover:bg-[#F5F5F5] transition-colors">
                      Recover this revenue today
                    </button>
                  </Link>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
