'use client';

import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export default function FaqPage() {
  const [openFaq, setOpenFaq] = useState<string | null>('first-1');

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const faqGroups = [
    {
       title: "The three questions everyone asks first",
       faqs: [
         {
           id: 'first-1',
           q: "Will it sound robotic?",
           a: "No — and you don't have to take our word for it: the demo on the home page is the product. Natural conversation, real follow-up questions, and a handoff to your team the moment a human matters."
         },
         {
           id: 'first-2',
           q: "Can I really just sign up and start today?",
           a: "Yes. Pick a plan, pay, and the build starts the same day. Questionnaire → 60-minute onboarding call → live in days. No sales call required."
         },
         {
           id: 'first-3',
           q: "What if it doesn't deliver?",
           a: "Then you get your setup fee back. Every plan guarantees a minimum number of booked appointments in your first 14 days live — 25 (Launch), 50 (Growth), 100 (Scale) — provided the inbound lead volume we agree on shows up. Not a free trial: it's live and booking the entire time."
         }
       ]
    },
    {
      title: "The product",
      faqs: [
        { id: 'prod-1', q: "What does it actually do on a call?", a: "Answers in under a second, greets in your brand voice, understands the request, asks your qualifying questions, checks your live calendar, books, confirms by text/email, and schedules reminders — in one conversation. It also handles reschedules, waitlists, missed-call text-backs, and follow-ups." },
        { id: 'prod-2', q: "What languages does it speak?", a: "75+, detected and switched mid-conversation. Nearly 1 in 5 U.S. residents — about 68 million people — speak a language other than English at home (U.S. Census Bureau, 2022). Those are leads most front desks can't serve. Yours will." },
        { id: 'prod-3', q: "Which channels does it cover?", a: "Phone, SMS, web chat, WhatsApp, Instagram & Facebook DMs, email, Google Business, and Yelp/Thumbtack/Angi — unified into one conversation per customer, with memory across channels." },
        { id: 'prod-4', q: "Can it handle my busy season?", a: "100+ concurrent calls, no busy signal, answers in under a second — storm week or promo day." },
        { id: 'prod-5', q: "What happens when it can't help?", a: "It escalates to your team — call transfer, SMS, or your channel of choice — with the full conversation summarized. You set the rules for when." }
      ]
    },
    {
       title: "Setup",
       faqs: [
         { id: 'setup-1', q: "How long until I'm live?", a: "Days, not weeks: questionnaire → 60-minute call → build, test (50+ scenarios), launch." },
         { id: 'setup-2', q: "How much work is it for me?", a: "About 10 minutes of questionnaire plus one call. We do the rest — it's a managed service, not software you configure." },
         { id: 'setup-3', q: "Discovery call vs. onboarding call?", a: "The free 30-minute discovery call is before you buy (live demo, your numbers, honest fit check). The 60-minute onboarding call is after (we finalize your setup)." }
       ]
    },
    {
      title: "Pricing, billing & the guarantee",
      faqs: [
        { id: 'price-1', q: "How does pricing work?", a: "One-time setup + monthly subscription (annual = 1 month free). Launch $997/mo + $1,500 · Growth $1,997/mo + $3,000 · Scale $3,997/mo + $5,000." },
        { id: 'price-2', q: "What's a 'booked appointment' vs. an 'inbound interaction'?", a: "A booked appointment is a confirmed appointment the system puts on your calendar. An inbound interaction is one conversation a customer starts, on any channel — a follow-up text minutes later is the same interaction." },
        { id: 'price-3', q: "What if I exceed my plan?", a: "Nothing breaks: $15 per booked appointment and $3 per interaction over cap, billed transparently. Consistently over? We'll recommend the cheaper plan move ourselves." },
        { id: 'price-4', q: "Why not per-minute pricing?", a: "Because you should pay for outcomes, not for how chatty a caller is." },
        { id: 'price-5', q: "How exactly does the guarantee work?", a: "Hit the agreed inbound lead volume in your first 14 days live; if system-created bookings miss your tier's minimum, the setup fee is refunded — automatically, within 5 business days. Net-new bookings count; spam and pre-existing reschedules don't." }
      ]
    },
    {
      title: "Integrations & data",
      faqs: [
        { id: 'int-1', q: "Does it work with my calendar and software?", a: "Google Calendar, Outlook, Cal.com — plus ServiceTitan, Jobber, Mindbody, and more. No rip-and-replace." },
        { id: 'int-2', q: "Is the data secure?", a: "Encrypted in transit and at rest; consent capture and right-to-deletion per GDPR/CCPA-aligned practices." },
        { id: 'int-3', q: "Who owns the conversations?", a: "You do. Export or deletion on request, anytime." }
      ]
    },
    {
      title: "Scope & support",
      faqs: [
        { id: 'scope-1', q: "What's NOT included?", a: "Marketing, ads, SEO, landing pages, lead generation. Deliberately. We convert demand; we don't create it — and if demand is your real problem, we'll say so before you pay." },
        { id: 'scope-2', q: "Is this replacing my team?", a: "No — it's the shift no person can work: nights, weekends, spikes, 75 languages. Your people keep the judgment calls; it hands off with a full summary." },
        { id: 'scope-3', q: "What support do I get?", a: "Setup, training (walkthrough + manual + videos), performance reviews at your tier's cadence, 24/7 emergency support, and a 99.9% uptime standard." }
      ]
    }
  ];

  return (
    <main className="relative w-full text-black pt-40 pb-32">
      <div className="w-full max-w-4xl mx-auto px-6">
        
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <span className="text-xs tracking-widest font-semibold uppercase text-[#6F6F6F] mb-4 block">Mini-FAQ Extended</span>
          <h1 className="font-serif text-[4rem] md:text-[6rem] lg:text-[7rem] text-black tracking-tight leading-[0.95] mb-8">
            Honest Answers
          </h1>
          <p className="text-[19px] md:text-[21px] text-[#6F6F6F] leading-relaxed font-light mb-12">
            Straight answers on the AI, setup, pricing, the guarantee, data, and scope.
          </p>
        </motion.div>

        <div className="space-y-20">
          {faqGroups.map((group, groupIdx) => (
             <motion.div 
                key={groupIdx}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
             >
                <h2 className="font-serif text-[2rem] md:text-[2.5rem] tracking-tight text-[#111] mb-8 border-b border-black/[0.04] pb-4">{group.title}</h2>
                <div className="space-y-4">
                  {group.faqs.map((faq) => (
                    <div key={faq.id} className={`bg-white/80 backdrop-blur-xl border ${openFaq === faq.id ? 'border-black/[0.1] border-l-4 border-l-[#721C24] shadow-[0_8px_30px_rgba(0,0,0,0.06)]' : 'border-black/[0.04] shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-black/[0.08]'} rounded-[1.5rem] overflow-hidden transition-all duration-300`}>
                      <button 
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full text-left px-8 py-7 flex justify-between items-center focus:outline-none min-h-[48px] cursor-pointer"
                      >
                        <span className="font-medium text-[17px] md:text-[19px] text-[#111] tracking-tight">{faq.q}</span>
                        <motion.div
                          animate={{ rotate: openFaq === faq.id ? 180 : 0, backgroundColor: openFaq === faq.id ? '#111' : '#F5F5F5' }}
                          transition={{ duration: 0.3 }}
                          className="w-10 h-10 shrink-0 rounded-full border border-black/[0.04] flex items-center justify-center ml-4 shadow-sm"
                        >
                          {openFaq === faq.id ? (
                            <Minus className="w-5 h-5 text-white" />
                          ) : (
                            <Plus className="w-5 h-5 text-[#111] opacity-70" />
                          )}
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {openFaq === faq.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                          >
                            <div className="px-8 pb-8 pt-2 text-[#555] font-light leading-relaxed border-t border-black/[0.04] text-[16px] md:text-[17px]">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
             </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mt-32 pt-24 border-t border-black/[0.04]"
        >
          <h2 className="font-serif text-[3.5rem] md:text-[5rem] tracking-tight leading-[1] text-[#111] mb-8">Still deciding?</h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-12">
            <Link href="/get-started" className="w-[80%] sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-accent rounded-full px-12 py-5 text-[17px] tracking-tight font-semibold flex items-center justify-center w-full min-h-[64px] transition-all whitespace-nowrap border-0 group cursor-pointer"
              >
                Get Started
                <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </Link>
            <Link href="/contact" className="w-[80%] sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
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
