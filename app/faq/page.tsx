import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

export const metadata: Metadata = {
  title: 'FAQ — Honest Answers | Scale with Alap',
  description: "Will it sound robotic? Can you start today? What if it doesn't deliver? Straight answers on the AI, setup, pricing, the guarantee, data, and scope.",
}

const faqData = [
  {
    category: "The three questions everyone asks first",
    questions: [
      { q: "Will it sound robotic?", a: "No — and you don't have to take our word for it: the demo on the home page is the product. Natural conversation, real follow-up questions, and a handoff to your team the moment a human matters." },
      { q: "Can I really just sign up and start today?", a: "Yes. Pick a plan, pay, and the build starts the same day. Questionnaire → 60-minute onboarding call → live in days. No sales call required." },
      { q: "What if it doesn't deliver?", a: "Then you get your setup fee back. Every plan guarantees a minimum number of booked appointments in your first 14 days live — 25 (Launch), 50 (Growth), 100 (Scale) — provided the inbound lead volume we agree on shows up. Not a free trial: it's live and booking the entire time." }
    ]
  },
  {
    category: "The product",
    questions: [
      { q: "What does it actually do on a call?", a: "Answers in under a second, greets in your brand voice, understands the request, asks your qualifying questions, checks your live calendar, books, confirms by text/email, and schedules reminders — in one conversation. It also handles reschedules, waitlists, missed-call text-backs, and follow-ups." },
      { q: "What languages does it speak?", a: "75+, detected and switched mid-conversation. Nearly 1 in 5 U.S. residents — about 68 million people — speak a language other than English at home (U.S. Census Bureau, 2022). Those are leads most front desks can't serve. Yours will." },
      { q: "Which channels does it cover?", a: "Phone, SMS, web chat, WhatsApp, Instagram & Facebook DMs, email, Google Business, and Yelp/Thumbtack/Angi — unified into one conversation per customer, with memory across channels." },
      { q: "Can it handle my busy season?", a: "100+ concurrent calls, no busy signal, answers in under a second — storm week or promo day." },
      { q: "What happens when it can't help?", a: "It escalates to your team — call transfer, SMS, or your channel of choice — with the full conversation summarized. You set the rules for when." }
    ]
  },
  {
    category: "Setup",
    questions: [
      { q: "How long until I'm live?", a: "Days, not weeks: questionnaire → 60-minute call → build, test (50+ scenarios), launch." },
      { q: "How much work is it for me?", a: "About 10 minutes of questionnaire plus one call. We do the rest — it's a managed service, not software you configure." },
      { q: "Discovery call vs. onboarding call?", a: "The free 30-minute discovery call is before you buy (live demo, your numbers, honest fit check). The 60-minute onboarding call is after (we finalize your setup)." }
    ]
  },
  {
    category: "Pricing, billing & the guarantee",
    questions: [
      { q: "How does pricing work?", a: "One-time setup + monthly subscription (annual = 1 month free). Launch $997/mo + $1,500 · Growth $1,997/mo + $3,000 · Scale $3,997/mo + $5,000." },
      { q: "What's a 'booked appointment' vs. an 'inbound interaction'?", a: "A booked appointment is a confirmed appointment the system puts on your calendar. An inbound interaction is one conversation a customer starts, on any channel — a follow-up text minutes later is the same interaction." },
      { q: "What if I exceed my plan?", a: "Nothing breaks: $15 per booked appointment and $3 per interaction over cap, billed transparently. Consistently over? We'll recommend the cheaper plan move ourselves." },
      { q: "Why not per-minute pricing?", a: "Because you should pay for outcomes, not for how chatty a caller is." },
      { q: "How exactly does the guarantee work?", a: "Hit the agreed inbound lead volume in your first 14 days live; if system-created bookings miss your tier's minimum, the setup fee is refunded — automatically, within 5 business days. Net-new bookings count; spam and pre-existing reschedules don't." }
    ]
  },
  {
    category: "Integrations & data",
    questions: [
      { q: "Does it work with my calendar and software?", a: "Google Calendar, Outlook, Cal.com — plus ServiceTitan, Jobber, Mindbody, and more. No rip-and-replace." },
      { q: "Is the data secure?", a: "Encrypted in transit and at rest; consent capture and right-to-deletion per GDPR/CCPA-aligned practices." },
      { q: "Who owns the conversations?", a: "You do. Export or deletion on request, anytime." }
    ]
  },
  {
    category: "Scope & support",
    questions: [
      { q: "What's NOT included?", a: "Marketing, ads, SEO, landing pages, lead generation. Deliberately. We convert demand; we don't create it — and if demand is your real problem, we'll say so before you pay." },
      { q: "Is this replacing my team?", a: "No — it's the shift no person can work: nights, weekends, spikes, 75 languages. Your people keep the judgment calls; it hands off with a full summary." },
      { q: "What support do I get?", a: "Setup, training (walkthrough + manual + videos), performance reviews at your tier's cadence, 24/7 emergency support, and a 99.9% uptime standard." }
    ]
  }
];

export default function FAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Will it sound robotic?", "acceptedAnswer": { "@type": "Answer", "text": "No — the demo on the home page is the product. Natural conversation, real follow-up questions, and a handoff to your team the moment a human matters." } },
      { "@type": "Question", "name": "Can I sign up and start today?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Pick a plan, pay, and the build starts the same day: a 10-minute questionnaire, a 60-minute onboarding call, and you're live in days." } },
      { "@type": "Question", "name": "What if it doesn't deliver?", "acceptedAnswer": { "@type": "Answer", "text": "Every plan guarantees a minimum number of booked appointments in your first 14 days live — 25, 50, or 100 by tier. Miss the number at the agreed lead volume and the setup fee is refunded." } },
      { "@type": "Question", "name": "What languages does it support?", "acceptedAnswer": { "@type": "Answer", "text": "75+, detected and switched automatically mid-conversation." } },
      { "@type": "Question", "name": "Does it work with my calendar and software?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — Google Calendar, Outlook, Cal.com, plus ServiceTitan, Jobber, Mindbody, and more." } },
      { "@type": "Question", "name": "What is not included?", "acceptedAnswer": { "@type": "Answer", "text": "Marketing, ads, SEO, landing pages, and lead generation. Scale with Alap converts the demand you already have." } }
    ]
  };

  return (
    <div className="flex flex-col items-center pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero */}
      <section className="w-full max-w-3xl px-4 pt-24 pb-16 sm:pt-32 text-center">
        <h1 className="text-4xl sm:text-6xl font-heading font-bold tracking-tight text-white mb-8">
          Honest Answers
        </h1>
        <p className="text-xl leading-relaxed text-white/70">
          Straight answers on the AI, setup, pricing, the guarantee, data, and scope.
        </p>
      </section>

      {/* FAQ Accordions */}
      <section className="w-full max-w-3xl px-4 py-8 space-y-16">
        {faqData.map((section, idx) => (
          <div key={idx}>
            <h2 className="text-2xl font-bold mb-6 text-white/90 border-b border-white/10 pb-4">{section.category}</h2>
            <div className="space-y-4">
              {section.questions.map((item, i) => (
                <details key={i} className="group bg-[#05031b] border border-white/10 rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-white/5 transition-colors">
                    <span className="font-bold text-lg pr-8">{item.q}</span>
                    <ChevronDown className="w-5 h-5 text-white/50 group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <div className="px-6 pb-6 text-white/70 leading-relaxed border-t border-white/5 pt-4">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="w-full max-w-3xl px-4 pt-16 text-center border-t border-white/10 mt-16">
        <h2 className="text-3xl font-heading font-bold mb-8">Still deciding?</h2>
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
