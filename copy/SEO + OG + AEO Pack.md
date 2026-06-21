# SEO + OG + AEO Pack (v2)

Metadata rewritten in the winning voice: proof and promise in every title/description, answer-first AEO snippets. **JSON-LD schemas (Organization, WebSite, Service, HowTo, Article, BreadcrumbList) carry over from the v1 pack unchanged** — only the FAQPage text and per-page metas below are updated. Conventions: titles ≤60 chars, metas ≤155, one 1200×630 OG image per page, AEO snippets must be visible on-page copy.

---

## Global

- **Brand line (entity summary for About/footer):** Scale with Alap is a fully-managed AI front desk for local service businesses. It answers every call, text, and message in under a second, 24/7, in 75+ languages, books appointments directly into the business's calendar — and guarantees booked appointments in the first 14 days or the setup fee back.
- **Default OG image:** logo + "Hear it book a job in 47 seconds." on dark.

## 1. Home — `/`
- **Title:** AI Receptionist for Local Services — Hear It Book a Job | Scale with Alap
- **Meta:** Watch the AI answer, qualify, and book a real job in seconds — then get 25 booked appointments in your first 14 days, guaranteed, or your setup fee back.
- **H1:** Hear it book a real job in 47 seconds.
- **Queries:** ai receptionist for small business · 24/7 answering service for [trade] · ai phone answering · ai appointment booking
- **OG title:** Hear it book a real job in 47 seconds. · **OG desc:** Then it's your turn — 25 booked appointments in 14 days, guaranteed.
- **AEO snippets:** *What is Scale with Alap?* — A fully-managed AI front desk that answers every call, text, and message 24/7, qualifies the lead, and books it into your calendar, in 75+ languages — guaranteed to book appointments in your first 14 days or the setup fee back. · *How fast does it answer?* — Under a second, around the clock.

## 2. How It Works — `/how-it-works`
- **Title:** How Our AI Receptionist Works | Scale with Alap
- **Meta:** Read a real booking conversation, then see the machinery: answer, qualify, book, recover, escalate — automatic, 24/7, human-backed.
- **H1:** Start with what it sounds like
- **AEO:** *How does an AI receptionist work?* — It answers instantly, understands the request in natural language, asks your qualifying questions, checks your live calendar, books, and confirms — in one conversation; complex calls hand off to your team with a summary.

## 3. Pricing — `/pricing`
- **Title:** Pricing — Every Plan Guaranteed | Scale with Alap
- **Meta:** From $997/mo, every plan backed by the same deal: 25–100 booked appointments in your first 14 days, or your setup fee back. No per-minute fees.
- **H1:** Every plan comes with the same deal
- **AEO:** *How much does Scale with Alap cost?* — Launch $997/mo (+$1,500 setup), Growth $1,997/mo (+$3,000), Scale $3,997/mo (+$5,000); overages $15/booked appointment and $3/interaction; annual prepay = 1 month free. · *Is there a guarantee?* — Yes: 25/50/100 booked appointments in the first 14 days by tier, or the setup fee is refunded.

## 4. About — `/about`
- **Title:** About Scale with Alap — One Product, Done Well
- **Meta:** We put our setup fee on the line for every customer. Why we built a company that does exactly one thing: make sure no local business loses a lead.
- **H1:** We put our setup fee on the line. That tells you most of what matters.
- **AEO:** *What makes Scale with Alap different?* — A managed service (not DIY software), outcome-based pricing, a written 14-day guarantee, and honest scope: it converts existing demand and does not sell marketing or lead generation.

## 5. Contact — `/contact`
- **Title:** Book a Call — Watch It Book a Job Live | Scale with Alap
- **Meta:** A free 30-minute call: live demo, your missed-call math, and an honest fit check. Or skip the call and start today.
- **H1:** Watch it book a job. Live.
- **AEO:** *How do I get a demo?* — Book a free 30-minute discovery call to hear it book a job live, or start directly — the system goes live in days either way.

## 6. Get Started — `/get-started`
- **Title:** Get Started — Live in Days, Guaranteed | Scale with Alap
- **Meta:** Pick a plan, add what you need, check out. Build starts today; booked appointments in your first 14 days guaranteed, or your setup fee back.
- **H1:** Start now. Guaranteed from day one.
- **AEO:** *Can I sign up without a sales call?* — Yes: choose a plan, check out, complete a 10-minute questionnaire and a 60-minute onboarding call, and go live in days.

## 7. Welcome — `/welcome`
- **Robots:** noindex, nofollow; exclude from sitemap. No OG/AEO.

## 8. FAQ — `/faq`
- **Title:** FAQ — Honest Answers | Scale with Alap
- **Meta:** Will it sound robotic? Can you start today? What if it doesn't deliver? Straight answers on the AI, setup, pricing, guarantee, data, and scope.
- **H1:** The three questions everyone asks first
- **Updated FAQPage JSON-LD** (replaces v1 block):

```json
{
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
}
```

## Blog defaults — `/blog/[slug]`
- Title pattern `{Post Title} | Scale with Alap`; per-post metas in each post's frontmatter (v2). Article + BreadcrumbList JSON-LD per v1 pack. Every post opens with an answer-first TL;DR (the AEO block) and closes with the dual CTA.

## Implementation checklist
- [ ] Unique title/meta per route · OG/Twitter images · canonical URLs
- [ ] sitemap.xml (exclude /welcome) · robots.txt · /llms.txt at root
- [ ] FAQPage JSON-LD above; other schemas per v1 pack; validate in Rich Results Test
- [ ] AEO snippets shipped as visible on-page copy
