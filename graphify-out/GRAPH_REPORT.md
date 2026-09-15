# Graph Report - zeroheadache-website  (2026-09-16)

## Corpus Check
- 162 files · ~130,205 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 404 nodes · 615 edges · 39 communities (17 shown, 22 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- About Page & Company Narrative
- TypeScript Configuration & Compilation
- Legal Layout & Navigation Architecture
- CRM & Calendar Integrations Directory
- Package Dependencies & Production Tooling
- Dynamic Industry Verticals Routing
- AI Front Desk Solutions Showcase
- Interactive AI Voice & Chat Demos
- Root App Layout & Typography
- Development Tooling & Linting Config
- UI Animation & Icon Dependencies
- Partner Logos & Trust Marquee
- Machine-Readable LLM Info & Prompts
- Core Platform Architecture & Lead Channels
- Client Case Studies & Proof Points
- Platform Architecture & ROI Engine
- Acceptable Use Policy
- Accessibility Policy & Statement
- AI Disclosure & Ethics Policy
- Call Recording & Consent Policy
- California Privacy (CCPA) Notice
- Cookie Policy & Tracking Compliance
- Data Processing Agreement (DPA)
- DPDP Act Privacy Compliance
- GDPR Data Subject Rights
- HIPAA Compliance Policy
- Privacy Policy Document
- Refund & Billing Policy
- Security & Data Protection
- SLA Terms & Speed Guarantee
- SMS & Messaging Terms
- Third-Party Subprocessor Directory
- Terms of Service Agreement
- WhatsApp Messaging Compliance
- Custom 404 Not Found Page
- Housecall Pro CRM Integration
- ESLint Project Configuration
- Next.js Build & Compiler Config
- PostCSS Styling Configuration

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `TestimonialsSection()` - 13 edges
3. `lucide-react` - 13 edges
4. `Faq()` - 12 edges
5. `TrustLine()` - 12 edges
6. `react` - 10 edges
7. `Machine-Readable LLM Knowledge Base` - 9 edges
8. `LogoMarquee` - 8 edges
9. `LlmInfoPage()` - 7 edges
10. `CircularText()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Housecall Pro CRM Integration` --references--> `Housecall Pro Logo`  [EXTRACTED]
  components/crms/index.tsx → public/logos/housecallpro.webp
- `FaqProps` --references--> `FaqItem`  [EXTRACTED]
  components/faq/index.tsx → lib/faqs.ts
- `Zero Headache Core Platform` --references--> `12 Inbound Channels (Voice, SMS, Email, Forms, DMs)`  [EXTRACTED]
  README.md → public/llms.txt
- `Zero Headache Core Platform` --references--> `12 Trade & Local Service Verticals`  [EXTRACTED]
  README.md → public/llms.txt

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Zero Headache Fully Managed AI Front Desk Platform Architecture** — channels_coverage_12, crm_integrations_network, pricing_structure, guarantee_and_sla, dedicated_call_forwarding_model, legal_policies_index [EXTRACTED 1.00]

## Communities (39 total, 22 thin omitted)

### Community 0 - "About Page & Company Narrative"
Cohesion: 0.06
Nodes (35): ABOUT_IMAGES, AboutContent(), metadata, BookACallContent(), metadata, ContactContent(), metadata, FaqContent() (+27 more)

### Community 1 - "TypeScript Configuration & Compilation"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 2 - "Legal Layout & Navigation Architecture"
Cohesion: 0.12
Nodes (17): allLegalLinks, legalLinks, LegalNavigation(), TestimonialMarquee, TestimonialMarqueeProps, FoundingOffer(), FoundingOfferProps, TestimonialsSection() (+9 more)

### Community 3 - "CRM & Calendar Integrations Directory"
Cohesion: 0.11
Nodes (18): IntegrationsContent(), metadata, serviceSchema, Channel, ChannelsGrid(), getHoverClass(), CrmPartner, CrmPartnersSection() (+10 more)

### Community 4 - "Package Dependencies & Production Tooling"
Cohesion: 0.08
Nodes (24): name, overrides, postcss, sharp, private, scripts, build, dev (+16 more)

### Community 5 - "Dynamic Industry Verticals Routing"
Cohesion: 0.13
Nodes (12): dynamicParams, Home(), caseStudyFor(), industryIcons, IndustryPageContent(), IndustryCarousel(), caseStudies, bookACallFaqs (+4 more)

### Community 6 - "AI Front Desk Solutions Showcase"
Cohesion: 0.15
Nodes (13): metadata, SolutionsContent(), OutboundSystem(), ReceptionistSystem(), SpeedToLeadSystem(), MOCK_UIS, USE_CASES, UseCase (+5 more)

### Community 7 - "Interactive AI Voice & Chat Demos"
Cohesion: 0.13
Nodes (14): metadata, DEMO_IMAGES, TryOurAiContent(), colVariants, CompareRow, ComparisonTable(), HowItWorks(), StepItem (+6 more)

### Community 8 - "Root App Layout & Typography"
Cohesion: 0.13
Nodes (11): bricolageGrotesque, instrumentSerif, metadata, organizationSchema, Footer(), DropdownItem, Navbar(), NavLink (+3 more)

### Community 9 - "Development Tooling & Linting Config"
Cohesion: 0.11
Nodes (19): babel-plugin-react-compiler, eslint, eslint-config-next, devDependencies, babel-plugin-react-compiler, eslint, eslint-config-next, tailwindcss (+11 more)

### Community 10 - "UI Animation & Icon Dependencies"
Cohesion: 0.13
Nodes (15): lenis, @lobehub/icons, lucide-react, motion, next, dependencies, lenis, @lobehub/icons (+7 more)

### Community 11 - "Partner Logos & Trust Marquee"
Cohesion: 0.19
Nodes (11): ALL_MARQUEE_LOGOS, iconItems, LogoMarqueeProps, PARTNER_LOGOS, partnerLogoItems, cx(), LogoImageItem, LogoItem (+3 more)

### Community 12 - "Machine-Readable LLM Info & Prompts"
Cohesion: 0.27
Nodes (10): CopyRawButton(), getFileContent(), getSectionIcon(), LlmInfoPage(), markdownToSections(), metadata, ParsedSection, parseMarkdownDocument() (+2 more)

### Community 13 - "Core Platform Architecture & Lead Channels"
Cohesion: 0.24
Nodes (11): 12 Inbound Channels (Voice, SMS, Email, Forms, DMs), TCPA, CTIA, DPDP & Legal Compliance Suite, CRM & Scheduling Sync Engine, Dedicated AI Phone Number & Conditional Call Forwarding, Alap Putatunda, Speed-to-Lead Guarantee & Performance SLA, 12 Trade & Local Service Verticals, 17 Public Legal & Compliance Policies (+3 more)

### Community 14 - "Client Case Studies & Proof Points"
Cohesion: 0.32
Nodes (4): CaseStudiesContent(), metadata, CaseStudiesCard(), caseStudiesFaqs

### Community 15 - "Platform Architecture & ROI Engine"
Cohesion: 0.40
Nodes (5): 12 Inbound Channels Bento Grid, 35+ CRM Integration Engine, Lighthouse Scorecard & Optimizations, Interactive ROI Calculator, Zero Headache Marketing Platform

### Community 35 - "Housecall Pro CRM Integration"
Cohesion: 0.67
Nodes (3): CrmPartnersSection, Housecall Pro CRM Integration, Housecall Pro Logo

## Knowledge Gaps
- **149 isolated node(s):** `TrustLineProps`, `FaqSection`, `CompareRow`, `StepItem`, `CurvedLoopProps` (+144 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 195 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `lucide-react` connect `Legal Layout & Navigation Architecture` to `About Page & Company Narrative`, `CRM & Calendar Integrations Directory`, `Package Dependencies & Production Tooling`, `Dynamic Industry Verticals Routing`, `AI Front Desk Solutions Showcase`, `Interactive AI Voice & Chat Demos`, `Root App Layout & Typography`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Why does `react` connect `Legal Layout & Navigation Architecture` to `About Page & Company Narrative`, `Package Dependencies & Production Tooling`, `Dynamic Industry Verticals Routing`, `Interactive AI Voice & Chat Demos`, `Root App Layout & Typography`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Development Tooling & Linting Config` to `Package Dependencies & Production Tooling`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `TrustLineProps`, `FaqSection`, `CompareRow` to the rest of the system?**
  _149 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `About Page & Company Narrative` be split into smaller, more focused modules?**
  _Cohesion score 0.05605499735589635 - nodes in this community are weakly interconnected._
- **Should `TypeScript Configuration & Compilation` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `Legal Layout & Navigation Architecture` be split into smaller, more focused modules?**
  _Cohesion score 0.1164021164021164 - nodes in this community are weakly interconnected._