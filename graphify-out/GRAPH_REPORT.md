# Graph Report - zeroheadache-website  (2026-08-29)

## Corpus Check
- 159 files · ~127,883 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 373 nodes · 549 edges · 38 communities (16 shown, 22 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- About & Mission Views
- TypeScript & DOM Type Definitions
- Industry Verticals & Directory
- Landing Page & Pricing Flows
- Motion & UI Libraries
- AI Solutions & System Overviews
- Build Tools & Compiler Config
- Contact & Lead Form Views
- Root Layout & Global Metadata
- Legal Navigation & Layout
- Footer & Brand Logo Marquee
- CRM & Calendar Integrations
- LLM Info & Knowledge Base
- LLM Spec & Core Architecture
- Platform Specs & Optimizations
- Acceptable Use Policy
- Accessibility Statement
- AI Disclosure Policy
- Call Recording Compliance
- CCPA Privacy Terms
- Cookie Policy
- Data Processing Agreement (DPA)
- DPDP Compliance
- GDPR Compliance
- Legacy Healthcare Policy
- Privacy Policy
- Refund Policy
- Security & Data Governance
- SLA Terms & Uptime Guarantee
- SMS & Telephony Terms
- Subprocessors Directory
- Terms of Service
- WhatsApp Channel Terms
- 404 Not Found Handling
- Core Platform & Channel Coverage
- ESLint Configuration
- Next.js Build Configuration
- PostCSS Style Pipeline

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `TestimonialsSection()` - 13 edges
3. `Faq()` - 12 edges
4. `TrustLine()` - 12 edges
5. `LogoMarquee` - 8 edges
6. `LlmInfoPage()` - 7 edges
7. `CircularText()` - 7 edges
8. `include` - 7 edges
9. `industries` - 7 edges
10. `scripts` - 5 edges

## Surprising Connections (you probably didn't know these)
- `FaqProps` --references--> `FaqItem`  [EXTRACTED]
  components/faq/index.tsx → lib/faqs.ts
- `Zero Headache Core Platform` --references--> `12 Inbound Channels (Voice, SMS, Email, Forms, DMs)`  [EXTRACTED]
  README.md → public/llms.txt
- `Zero Headache Core Platform` --references--> `12 Trade & Local Service Verticals`  [EXTRACTED]
  README.md → public/llms.txt

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Managed Lead Capture & Booking Architecture** — channels_coverage_12, industries_served_12, crm_integrations_network, pricing_structure [EXTRACTED 1.00]

## Communities (38 total, 22 thin omitted)

### Community 0 - "About & Mission Views"
Cohesion: 0.07
Nodes (29): ABOUT_IMAGES, AboutContent(), metadata, BookACallContent(), metadata, CaseStudiesContent(), metadata, FaqContent() (+21 more)

### Community 1 - "TypeScript & DOM Type Definitions"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 2 - "Industry Verticals & Directory"
Cohesion: 0.11
Nodes (13): IndustriesContent(), industryIcons, metadata, dynamicParams, Home(), caseStudyFor(), industryIcons, IndustryPageContent() (+5 more)

### Community 3 - "Landing Page & Pricing Flows"
Cohesion: 0.11
Nodes (18): serviceSchema, metadata, PricingContent(), colVariants, CompareRow, ComparisonTable(), HowItWorks(), StepItem (+10 more)

### Community 4 - "Motion & UI Libraries"
Cohesion: 0.07
Nodes (26): lenis, @lobehub/icons, lucide-react, motion, next, dependencies, lenis, @lobehub/icons (+18 more)

### Community 5 - "AI Solutions & System Overviews"
Cohesion: 0.15
Nodes (13): metadata, SolutionsContent(), OutboundSystem(), ReceptionistSystem(), SpeedToLeadSystem(), MOCK_UIS, USE_CASES, UseCase (+5 more)

### Community 6 - "Build Tools & Compiler Config"
Cohesion: 0.11
Nodes (19): babel-plugin-react-compiler, eslint, eslint-config-next, devDependencies, babel-plugin-react-compiler, eslint, eslint-config-next, tailwindcss (+11 more)

### Community 7 - "Contact & Lead Form Views"
Cohesion: 0.15
Nodes (11): ContactContent(), metadata, FounderNote(), ProblemTimeline(), TradeOption, TRADES, CircularText(), CircularTextProps (+3 more)

### Community 8 - "Root Layout & Global Metadata"
Cohesion: 0.15
Nodes (10): bricolageGrotesque, instrumentSerif, metadata, organizationSchema, DropdownItem, Navbar(), NavLink, CookieBanner() (+2 more)

### Community 9 - "Legal Navigation & Layout"
Cohesion: 0.16
Nodes (9): legalLinks, LegalNavigation(), Hero(), TestimonialMarquee, TestimonialMarqueeProps, TestimonialsSection(), TestimonialsSectionProps, Testimonial (+1 more)

### Community 10 - "Footer & Brand Logo Marquee"
Cohesion: 0.16
Nodes (13): Footer(), ALL_MARQUEE_LOGOS, iconItems, LogoMarquee, LogoMarqueeProps, PARTNER_LOGOS, partnerLogoItems, cx() (+5 more)

### Community 11 - "CRM & Calendar Integrations"
Cohesion: 0.21
Nodes (8): IntegrationsContent(), metadata, Channel, ChannelsGrid(), getHoverClass(), CrmPartner, CrmPartnersSection(), integrationsFaqs

### Community 12 - "LLM Info & Knowledge Base"
Cohesion: 0.27
Nodes (10): CopyRawButton(), getFileContent(), getSectionIcon(), LlmInfoPage(), markdownToSections(), metadata, ParsedSection, parseMarkdownDocument() (+2 more)

### Community 13 - "LLM Spec & Core Architecture"
Cohesion: 0.33
Nodes (6): TCPA, CTIA & DPDP Privacy Framework, CRM & Scheduling Sync Engine, Alap Putatunda, Speed-to-Lead Guarantee & Performance SLA, Flat-Rate & Outcome-Based Billing (Launch, Scale, Growth), Machine-Readable LLM Knowledge Base

### Community 14 - "Platform Specs & Optimizations"
Cohesion: 0.40
Nodes (5): 12 Inbound Channels Bento Grid, 35+ CRM Integration Engine, Lighthouse Scorecard & Optimizations, Interactive ROI Calculator, Zero Headache Marketing Platform

### Community 34 - "Core Platform & Channel Coverage"
Cohesion: 0.67
Nodes (3): 12 Inbound Channels (Voice, SMS, Email, Forms, DMs), 12 Trade & Local Service Verticals, Zero Headache Core Platform

## Knowledge Gaps
- **134 isolated node(s):** `TallyEmbedProps`, `TrustLineProps`, `TestimonialsSectionProps`, `FaqSection`, `CompareRow` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Faq()` connect `About & Mission Views` to `Industry Verticals & Directory`, `Landing Page & Pricing Flows`, `AI Solutions & System Overviews`, `Contact & Lead Form Views`, `CRM & Calendar Integrations`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Why does `TestimonialsSection()` connect `Legal Navigation & Layout` to `About & Mission Views`, `Industry Verticals & Directory`, `Landing Page & Pricing Flows`, `AI Solutions & System Overviews`, `Contact & Lead Form Views`, `CRM & Calendar Integrations`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Why does `LogoMarquee` connect `Footer & Brand Logo Marquee` to `About & Mission Views`, `Industry Verticals & Directory`, `Landing Page & Pricing Flows`, `AI Solutions & System Overviews`, `Legal Navigation & Layout`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **What connects `TallyEmbedProps`, `TrustLineProps`, `TestimonialsSectionProps` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `About & Mission Views` be split into smaller, more focused modules?**
  _Cohesion score 0.06588235294117648 - nodes in this community are weakly interconnected._
- **Should `TypeScript & DOM Type Definitions` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `Industry Verticals & Directory` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._