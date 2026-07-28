# YC Application Draft — Zero Headache

Draft answers to the Y Combinator application for Zero Headache, grounded in the zeroheadache-website repo (dev branch) and confirmed facts from Alap.

## Read this first

A few things to know before you paste these into the real form.

Sayani's time on Zero Headache is written honestly as part-time, since she's a practicing advocate with her own caseload. That, combined with the 50/50 equity split, is the kind of thing YC likes to probe in interviews. Nothing to change here, just worth having your reasoning ready if it comes up.

The four industry examples in the product description (the wellness clinic, the HVAC contractor, the roofing company, the plumber) are attributed to research you did before building, not to real customers, since you have zero live customers so far. The same logic applies to Make Me Sound's old landing page numbers (12,000+ users, 4.9 stars, 80+ countries), which you confirmed are placeholders and which I left out of the application entirely.

The revenue-potential answer uses real Census and BLS business-count data, cited inline, instead of a guessed market-size number. Worth knowing where those numbers came from in case YC asks you to defend them.

The tech stack answer is pulled from your actual architecture diagram (Hermes Agent, OpenRouter, MCP), not a Vibe44-style stack. The dashboard and the internal AI agents that run your own operations are both real, planned features that aren't built yet, funded by the pre-seed round described in the fundraise answer.

The fundraise ask is $500,000 to $750,000, raised separately from and on top of YC's $500,000 check if you're accepted, for total funding around $1M-$1.25M. Your first instinct was $2-2.5M; this landed lower after we walked through the dilution math and what the money actually needs to cover. Change it again if you want, but know why it's here.

Batch preference (Fall 2026) is almost certainly a dropdown in the real form, not a text field, so there's nothing to paste there.

One more thing worth having in mind: the relationship question further down confirms you and Sayani are a couple, not just co-founders. That's not something to downplay, YC has funded couples before, and it actually explains the 50/50 equity split despite the uneven time commitment better than a standard cofounder framing would. Just be ready to talk about it plainly if it comes up in an interview.

## 1. What is your company going to make?

Most local service businesses lose leads to speed. A customer calls at 9 PM, gets voicemail, and dials the next name on the list. A DM sits unread until morning. A form submission goes to an inbox someone checks at lunch. The lead cools in minutes.

This is what we found researching the industry before we built anything. A wellness clinic lost 40% of after-hours GLP-1 inquiries because the DMs went unanswered until morning. An HVAC contractor dropped more than 20% of emergency repair calls during a heatwave because the dispatch line flooded. A roofing company missed storm-damage calls while crews were on other roofs, and the first roofer to inspect a storm claim usually wins it. A plumber's after-hours answering service sent burst-pipe callers to voicemail, so they called the next plumber. Hiring humans to cover 24/7 across phone, text, email, web chat, and six social channels is not realistic for a business with one to ten people, and traditional answering services are expensive, slow, and get the business rules wrong. The leads a business already paid to generate keep leaking out the bottom. Zero Headache closes that leak.

It's a fully managed AI service for small and medium-sized local service businesses: HVAC, plumbing, roofing, electrical, pest control, solar, med spas, weight-loss clinics, law firms, elderly care, and more. It picks up the phone in under 10 seconds, replies to texts, emails, web chat, and social DMs within a minute, qualifies the lead against the business's own rules, and books the appointment straight onto their calendar and into their CRM. It also follows up with people who went quiet, tries to reschedule no-shows, and reactivates old customers for repeat work, across 12 channels in 75+ languages. The agent holds memory across conversations, so a lead who called six months ago gets recognized, and it improves its own scripts over time instead of staying fixed at whatever we shipped on day one.

We charge one flat monthly fee based on outcomes: booked appointments and conversations. There's no per-minute or per-seat pricing, and we don't touch marketing, ads, or lead generation.

Today we can deploy the agent for any customer. What it doesn't have yet is a dashboard: clients can't see analytics or logs of what their agent is doing. That's the next version we're building, funded by this raise, so clients get a live window into every call, qualification decision, and booking their agent makes.

## 2. Where do you live now, and where would the company be based after YC?

Krishnanagar, India / Dubai, UAE

## 3. Explain your decision regarding location.

I currently live in Krishnanagar, India. For the company, we'll set up in Dubai. It's tax-friendly and straightforward to run an international business from, which matters given our potential clients are spread across the US, UK, Europe, Singapore, Japan, Australia, UAE, and India.

## 4. Progress: How far along are you?

The website is built and live, and we can deploy the AI agent for any client within 3 to 7 days, across every channel included in their plan. The agent itself does all the actual work: answering calls and messages, qualifying the lead, and booking the appointment into the customer's calendar and CRM. What's still manual on our side is configuring that agent for each new client, building out their playbook and business rules from their actual operations, then deploying it into a secure, isolated sandbox where it runs 24/7.

What we're building next, funded by this raise, is the multi-tenant dashboard where clients can watch their agent work and see analytics and logs of every action it takes, plus an internal AI agent that automates the configuration and deployment work itself instead of us doing it by hand for every new customer. Until that's built, we'll keep onboarding clients without the dashboard and configuring each one manually. Once the internal agent is in place and we have around 8 to 10 recurring clients, we expect it to handle roughly 90% of that onboarding and monitoring work, and we'll shift our time to bringing on more customers instead of running the ones we already have.

## 5. How long have each of you been working on this? How much full-time?

About 2 months. I've been full-time on it since day one. I handle the product, the AI pipelines, and the infrastructure behind every deployment. My co-founder, Sayani, is a practicing advocate at a District Court in West Bengal handling civil, commercial, and divorce matters, so she isn't full-time on Zero Headache yet. She works on the legal and compliance side around her court schedule: our HIPAA agreements, data processing terms, and privacy policy.

## 6. Tech stack (include AI models and AI coding tools)

The platform runs on Next.js 16, hosted on AWS Lightsail. The core of the product is Hermes Agent, an open-source, self-improving agent framework from Nous Research that we use as the single customer-facing AI runtime across every channel. It keeps persistent memory across every account, learns a business's own patterns, and writes and refines its own skills as it goes. Most competitors stay stateless and reset between calls.

Hermes reasons through OpenRouter, which routes to Claude Sonnet 4.6 for complex reasoning and scoring, GPT-5.5 Pro and Gemini 3 Pro for high-context tasks, and DeepSeek V4 Pro for cheaper, high-volume calls, with automatic failover between them. Model Context Protocol is how Hermes reaches everything else: Vapi, Retell AI, and ElevenAgents handle phone and voice, Sent handles SMS and WhatsApp delivery, Resend handles email, and Composio, Zernio, and Zapier connect into CRMs and social platforms. Supabase holds the data behind row-level security for each client, Trigger.dev runs the background jobs and scoring pipelines, Cal.com handles our own scheduling, PostHog and Langfuse give us product and LLM observability, and Dodo Payments runs billing.

I build all of this myself using Claude Code and Antigravity for the heavy lifting and Cursor for quick edits.

## 7. Are people using your product?

No.

## 8. When will you have a version people can use?

We're on track to have a stable version ready by August 31, 2026.

## 9. Do you have revenue?

No.

## 10. Same idea as a previous batch / did you pivot?

This is our first time applying to YC, and Zero Headache is the idea I'm applying with.

## 11. Incubator / accelerator participation

None.

## 12. Why did you pick this idea? Domain expertise? How do you know people need it?

I ran a pharmaceutical company for six years, then stepped back from running it day to day and spent years building AI systems, automations, and websites for clients. Across both, I kept seeing the same pattern: local service businesses losing paid-for leads because nobody could get to the phone in time. The technician was on a roof, under a sink, or with a patient, and the call went to voicemail. My co-founder Sayani sees the same pattern from a different angle through her law practice, where missed intake calls mean lost cases.

I spent over a month researching this space before building anything, looking at how existing AI answering products price and structure their service. Most charge per minute or per seat, which punishes a business the moment call volume goes up. Others are DIY builders that leave a business owner configuring their own voice agent with no engineering background to do it. We built Zero Headache to charge for booked appointments instead, and to be fully managed, so the business owner never touches a dashboard or builds a flow themselves. That gap in how the market prices and delivers this, on top of watching it happen to real businesses for years, is what convinced me people need it.

## 13. Who are your competitors? What do you understand that they don't?

The closest are Avoca, Sameday, and Telli. Avoca, which raised $125M and hit a $1B valuation this year, and Sameday both sell into the same local-service trades we do, but they're enterprise-first. Pricing is hidden behind a sales demo, and both are built around deep integrations with large field-service platforms like ServiceTitan, which points at bigger, already-tooled-up shops. Our target is the small and medium-sized business, often the one-to-ten-person shop that can't staff a 24/7 front desk at all. Telli is more horizontal: a no-code voice agent builder sold across solar, real estate, recruiting, and insurance. The business still has to build and maintain its own agent.

We publish flat, outcome-based pricing on our site instead of gating it behind a demo call, and we're fully managed end to end: a plumber or an electrician never touches a builder or a dashboard to configure anything. We cover 12 channels per business, including Instagram DMs, Google LSA, and Telegram, and we nurture and win back leads across social channels too, which Avoca's product doesn't do today. Our agent keeps memory across every conversation, so a repeat caller gets recognized months later, and it keeps improving its own scripts as it learns a business's patterns, while most competitors reset between calls. Most owner-operators in this market also don't have the appetite for an enterprise sales cycle or a DIY tool. That's the gap we built for.

## 14. How do you make money? How much could you make?

We charge a flat monthly subscription based on outcomes: booked appointments and conversations. There's no per-minute or per-seat pricing. Three plans: Launch at $997/month (100 booked appointments, 300 conversations) plus a $1,997 one-time setup fee, Scale at $1,997/month (225 appointments, 675 conversations), and Growth at $2,997/month (350 appointments, 1,050 conversations). Going over the plan is billed at $15 per extra appointment and $5 per extra conversation. Phone hosting, AI processing, voice generation, and message delivery are all bundled into that price.

On the US market alone, Census and BLS data put plumbing and HVAC contractors at roughly 290,000 businesses and electrical contractors at roughly 240,000. A separate analysis of company revenue bands counts about 149,000 HVAC, plumbing, and electrical companies doing $1-25M in revenue, the businesses with the budget for a service like ours. That's before counting roofing, pest control, solar, med spas, weight-loss clinics, law firms, and elderly care, the other verticals we serve, and before any revenue from the UK, Europe, and the other markets we're targeting outside the US. Reaching just 1% of the US $1-25M segment, roughly 1,500 customers, at our Scale plan is about $36M in annual recurring revenue from the US alone.

We also plan to run our own side of the business on internal AI agents instead of scaling support headcount one-to-one with client count, so the cost of serving each additional customer should stay low as we grow. That keeps margin expanding with scale instead of getting squeezed by support costs, which is what usually happens to a traditional answering service or agency as it grows.

## 15. Other ideas you considered applying with

Make Me Sound. It's an AI writing tone-transformer: paste a rough draft, pick a tone, and get it rewritten in seconds, angry to apologetic, professional to flirty, legal to romantic. Under the hood it runs 105 distinct tone variations from an engineered prompt matrix, 15 core tones with 7 sub-variants each, generated in parallel with sub-400ms responses through OpenRouter with automatic model fallback, plus a hardened system prompt that blocks prompt injection and keeps even the angry or rude tones from crossing into harassment or hate speech. It runs on Next.js, Vercel AI SDK, Supabase, and Upstash Redis, priced as a freemium consumer product across free, $9.95, and $19.95 tiers, and the roadmap goes past the web app into a desktop floating toolbox, a browser extension, and a system-wide mobile keyboard, so the rewrite happens wherever someone is already typing instead of in one more tab.

I think it has real potential. Everyone who writes a text, an email, or a Slack message is a potential user, which makes the addressable market far bigger than Zero Headache's, and a consumer tool with a hook this specific can grow through word of mouth without a sales team. I built the backend and frontend skeleton about a month and a half ago, then set it aside completely once Zero Headache took over. It's built under my personal brand, Scale with Alap, separate from Zero Headache, and it stays on the shelf while I'm all in on this.

## 16. Have you formed any legal entity yet?

No.

## 17. Planned equity ownership breakdown

We haven't formed the company yet. Once we do, the two of us will split equity 50/50: Alap Putatunda as Co-founder and AI Engineer, and Sayani Pal as Co-founder and Legal Counsel. We haven't set aside an ESOP pool yet, and there are no other stockholders.

## 18. Have you taken any investment yet?

No.

## 19. Are you currently fundraising?

Yes.

## 20. Fundraise details

We're planning to raise $500,000 to $750,000 in pre-seed funding on top of YC's investment if we're accepted, bringing total funding to roughly $1M-$1.25M. This would be our first outside capital beyond YC. The money goes mainly toward two things: building the multi-tenant dashboard where clients will monitor their AI agent and see detailed analytics and logs of every action it takes, and building the internal AI agents that will run our own operations so we can support more clients per employee as we grow. The rest goes to hiring a small team: an experienced AI engineer, a sales executive, and an operator, giving us about 18-24 months of runway. Competitors in this space have shown real investor appetite: Telli raised $18.5M in seed funding backed by YC, and Avoca raised a $125M Series B this year at a $1B valuation. We'd look to raise a larger round once we have real revenue and usage data of our own to point to.

## 21. What convinced you to apply to YC?

I've followed YC on YouTube for a while and picked up a lot from founders and content creators who talk about their experience going through the batch. Nobody specifically pushed me to apply. It built up over time, watching how many of the companies I respect went through YC first. I haven't been to any YC events in person. We want Zero Headache backed by YC for the network and the push to move faster, especially in a category where competitors are already raising serious rounds.

## 22. How did you hear about YC?

We follow YC on YouTube and watch their videos regularly. We also learned about YC from other founders and content creators there.

## 23. Batch preference

Fall 2026. (This is almost certainly a dropdown or select field in the actual form rather than a text answer, so there's nothing to draft here.)

## Founder video: talking points (not a script)

Rewritten after researching actual accepted YC videos (YC's own page, Paul Graham's application essay, and breakdowns of Lumona, Artisan, Suggestr, Sid Sijbrandij's original GitLab video, and others). Three patterns from that research shaped this version: lead the intro with one sharp, specific credential, not just name and title; frame market insight as a number that reveals a gap, not a vague claim; and since you have no traction yet to lean on (the single most-weighted signal across every source), substitute founder credibility and concrete product specifics in its place. Skipped the missed-call problem per your note, and went with CEO and COO as titles.

Alap: "I'm Alap, Co-founder and CEO of Zero Headache. I've run a pharmaceutical company, and I write every line of code here myself."

Sayani: "I'm Sayani, Co-founder and COO. I'm a practicing advocate at a District Court in West Bengal."

Alap: "Most companies selling AI to answer your phones charge you per minute, so the better we do our job, the more it costs you. That's backwards. We charge for outcomes: booked appointments, not minutes. Zero Headache runs across 12 channels, phone, text, every social DM, and plugs straight into 35 or more CRMs your business already uses, no new software to learn."

Sayani: "My side of this is making sure it holds up legally, the agreements and safeguards that let us operate in healthcare and law, industries where one mistake is a real liability."

Alap: "Just the HVAC, plumbing, and electrical companies in the US with real budgets add up to about 150,000 businesses. Getting under 3% of them gets us past $100 million a year."

Timing: roughly 62 to 65 seconds at a normal pace, a touch over. If you need to trim, cut "phone, text, every social DM," from Alap's second line, or shorten Sayani's line to "My side is the legal work: the agreements that let us operate in healthcare and law." Neither cut drops a required element.

## 24. How long have the founders known one another, how did you meet, has anyone not met in person?

We're a couple. We started dating in April 2017, introduced by a mutual friend, and we're both from Krishnanagar. We've always been in the same place, so yes, we've met in person the whole time.

## 25. Who writes code or does other technical work? Any of it by a non-founder?

I write all the code and do all the other technical work on the product myself. None of it was done by a non-founder.

## 26. Are you looking for a cofounder?

We'd consider a third co-founder if the right person came along, someone who matches how we think and how we want to build this, but we're not actively looking.

## 27. Company basics (name, 50-char description, URL, demo, product link)

Company name: Zero Headache. No change needed.

Describe what your company does in 50 characters or less: Fully managed AI front desk for service businesses. No change needed, it's exactly 50 characters and matches your site's own language.

Company URL: https://zeroheadache.co/. No change needed.

Demo attachment: nothing attached yet, and this isn't something I can create for you. The strongest option here is a real recording, not a produced one: call your own live number, +1 (424) 460-7084 (the number on your try-our-ai page), and screen-record the call, audio included. That gives you an actual working demo instead of a description of one. Worth doing before you submit.

Link to the product: changed from /solutions to /try-our-ai. The solutions page describes what the product does. The try-our-ai page lets a reviewer actually dial +1 (424) 460-7084 and talk to the live agent themselves, under 10 seconds to answer, qualifying questions, a real booking at the end. That's a stronger link for this field since it's something they can test, not just read.
