# Graph Report - zeroheadache  (2026-08-15)

## Corpus Check
- 159 files · ~128,690 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 358 nodes · 532 edges · 36 communities (12 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.74)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- About Us Page & Story
- TypeScript & Next.js Type Environment
- CRM & Tool Integrations Hub
- Core UI Dependencies & Motion
- Dynamic Industry Verticals & SSG
- Live AI Demo & Interactive Voice Simulator
- Solution Architecture & Landing Pages
- Contact Page & Inbound Form
- React Compiler & Linting Configuration
- Root Layout, Typography & Schema.org
- Footer & Shared Logo Marquee
- Legal & Regulatory Compliance Suite
- LLM Markdown Parser & Knowledge Base
- Core Zero Headache Value Architecture
- Acceptable Use Policy
- Accessibility Compliance (WCAG 2.2)
- AI Transparency & Disclosure Policy
- Call Recording Compliance & Consent
- CCPA Privacy Compliance
- Cookie Policy & Consent
- Data Processing Agreement (DPA)
- DPDP Data Protection Compliance
- GDPR Privacy Compliance
- HIPAA Security Standards
- Privacy Policy Framework
- Refund Policy & Guarantees
- Information Security & Infrastructure
- Service Level Agreement (SLA)
- SMS Terms & TCPA Compliance
- Subprocessors & Third-Party Vendors
- Terms of Service
- WhatsApp Messaging Compliance
- 404 Not Found Handling
- ESLint Configuration
- Next.js Build & Header Config
- PostCSS Styling Config

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `TestimonialsSection()` - 13 edges
3. `Faq()` - 12 edges
4. `TrustLine()` - 12 edges
5. `LogoMarquee` - 8 edges
6. `CircularText()` - 7 edges
7. `industries` - 7 edges
8. `include` - 7 edges
9. `caseStudies` - 5 edges
10. `scripts` - 5 edges

## Surprising Connections (you probably didn't know these)
- `FaqProps` --references--> `FaqItem`  [EXTRACTED]
  components/faq/index.tsx → lib/faqs.ts

## Import Cycles
- None detected.

## Communities (36 total, 24 thin omitted)

### Community 0 - "About Us Page & Story"
Cohesion: 0.06
Nodes (36): ABOUT_IMAGES, CaseStudiesContent(), metadata, ContactContent(), metadata, FaqContent(), metadata, IndustriesContent() (+28 more)

### Community 1 - "TypeScript & Next.js Type Environment"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 2 - "CRM & Tool Integrations Hub"
Cohesion: 0.11
Nodes (17): serviceSchema, metadata, PricingContent(), colVariants, CompareRow, HowItWorks(), StepItem, AnswerAndQualifyVisual() (+9 more)

### Community 3 - "Core UI Dependencies & Motion"
Cohesion: 0.07
Nodes (26): lenis, @lobehub/icons, lucide-react, motion, next, dependencies, lenis, @lobehub/icons (+18 more)

### Community 4 - "Dynamic Industry Verticals & SSG"
Cohesion: 0.11
Nodes (18): Hero(), Footer(), ALL_MARQUEE_LOGOS, iconItems, LogoMarquee, LogoMarqueeProps, PARTNER_LOGOS, partnerLogoItems (+10 more)

### Community 5 - "Live AI Demo & Interactive Voice Simulator"
Cohesion: 0.13
Nodes (15): metadata, SolutionsContent(), FounderNote(), OutboundSystem(), ReceptionistSystem(), SpeedToLeadSystem(), MOCK_UIS, USE_CASES (+7 more)

### Community 6 - "Solution Architecture & Landing Pages"
Cohesion: 0.12
Nodes (15): IntegrationsContent(), metadata, Channel, ChannelsGrid(), getHoverClass(), CrmPartner, CrmPartnersSection(), ProblemTimeline() (+7 more)

### Community 7 - "Contact Page & Inbound Form"
Cohesion: 0.15
Nodes (9): dynamicParams, Home(), caseStudyFor(), industryIcons, IndustryPageContent(), IndustryCarousel(), caseStudies, industries (+1 more)

### Community 8 - "React Compiler & Linting Configuration"
Cohesion: 0.11
Nodes (19): babel-plugin-react-compiler, eslint, eslint-config-next, devDependencies, babel-plugin-react-compiler, eslint, eslint-config-next, tailwindcss (+11 more)

### Community 9 - "Root Layout, Typography & Schema.org"
Cohesion: 0.15
Nodes (10): bricolageGrotesque, instrumentSerif, metadata, organizationSchema, DropdownItem, Navbar(), NavLink, CookieBanner() (+2 more)

### Community 10 - "Footer & Shared Logo Marquee"
Cohesion: 0.53
Nodes (5): getFileContent(), LlmInfoPage(), markdownToSections(), metadata, renderLine()

### Community 11 - "Legal & Regulatory Compliance Suite"
Cohesion: 0.40
Nodes (5): 12 Inbound Channels Bento Grid, 35+ CRM Integration Engine, Lighthouse Scorecard & Optimizations, Interactive ROI Calculator, Zero Headache Marketing Platform

## Knowledge Gaps
- **126 isolated node(s):** `ABOUT_IMAGES`, `metadata`, `metadata`, `metadata`, `metadata` (+121 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Faq()` connect `About Us Page & Story` to `CRM & Tool Integrations Hub`, `Live AI Demo & Interactive Voice Simulator`, `Solution Architecture & Landing Pages`, `Contact Page & Inbound Form`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Why does `TestimonialsSection()` connect `About Us Page & Story` to `CRM & Tool Integrations Hub`, `Live AI Demo & Interactive Voice Simulator`, `Solution Architecture & Landing Pages`, `Contact Page & Inbound Form`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Why does `LogoMarquee` connect `Dynamic Industry Verticals & SSG` to `About Us Page & Story`, `CRM & Tool Integrations Hub`, `Live AI Demo & Interactive Voice Simulator`, `Contact Page & Inbound Form`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **What connects `ABOUT_IMAGES`, `metadata`, `metadata` to the rest of the system?**
  _126 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `About Us Page & Story` be split into smaller, more focused modules?**
  _Cohesion score 0.060515873015873016 - nodes in this community are weakly interconnected._
- **Should `TypeScript & Next.js Type Environment` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `CRM & Tool Integrations Hub` be split into smaller, more focused modules?**
  _Cohesion score 0.11396011396011396 - nodes in this community are weakly interconnected._