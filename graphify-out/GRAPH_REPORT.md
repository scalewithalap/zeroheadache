# Graph Report - zeroheadache-website  (2026-09-23)

## Corpus Check
- 151 files · ~127,784 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 338 nodes · 726 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Core App Pages & FAQ Data
- Package Dependencies & Scripts
- Conversion Systems & Visuals
- Integrations & CRM Ecosystem
- Legal & Compliance Documents
- Pricing Plans & ROI Calculator
- Dynamic Industry Routing
- TypeScript Compiler Configuration
- About Story & Team Profiles
- Contact Form & Inquiries
- Navigation & Footer Components
- Global Layout & Theme Fonts
- LLM Info & Context Exports
- How It Works Process Flow
- ESLint Tooling Configuration
- PostCSS Build Pipeline
- Lighthouse Performance System

## God Nodes (most connected - your core abstractions)
1. `next` - 16 edges
2. `compilerOptions` - 16 edges
3. `TestimonialsSection()` - 13 edges
4. `Faq()` - 12 edges
5. `TrustLine()` - 12 edges
6. `CircularText()` - 7 edges
7. `industries` - 7 edges
8. `LlmInfoPage()` - 5 edges
9. `scripts` - 5 edges
10. `FounderNote()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `FaqProps` --references--> `FaqItem`  [EXTRACTED]
  components/faq/index.tsx → lib/faqs.ts

## Import Cycles
- None detected.

## Communities (17 total, 2 thin omitted)

### Community 0 - "Core App Pages & FAQ Data"
Cohesion: 0.07
Nodes (28): ABOUT_IMAGES, BookACallContent(), metadata, FaqContent(), metadata, IndustriesContent(), industryIcons, metadata (+20 more)

### Community 1 - "Package Dependencies & Scripts"
Cohesion: 0.05
Nodes (41): dependencies, lenis, @lobehub/icons, lucide-react, motion, next, react, react-dom (+33 more)

### Community 2 - "Conversion Systems & Visuals"
Cohesion: 0.16
Nodes (18): FounderNote(), TrustLineProps, OutboundSystem(), ReceptionistSystem(), SpeedToLeadSystem(), MOCK_UIS, USE_CASES, UseCase (+10 more)

### Community 3 - "Integrations & CRM Ecosystem"
Cohesion: 0.10
Nodes (19): IntegrationsContent(), metadata, serviceSchema, Channel, ChannelsGrid(), getHoverClass(), colVariants, CompareRow (+11 more)

### Community 4 - "Legal & Compliance Documents"
Cohesion: 0.08
Nodes (11): metadata, metadata, metadata, legalLinks, LegalNavigation(), metadata, metadata, metadata (+3 more)

### Community 5 - "Pricing Plans & ROI Calculator"
Cohesion: 0.11
Nodes (18): metadata, PricingContent(), FoundingOffer(), FoundingOfferProps, Plan, Pricing(), TestimonialMarquee, TestimonialMarqueeProps (+10 more)

### Community 6 - "Dynamic Industry Routing"
Cohesion: 0.13
Nodes (11): dynamicParams, caseStudyFor(), industryIcons, IndustryPageContent(), DropdownItem, NavLink, industries, IndustryItem (+3 more)

### Community 7 - "TypeScript Compiler Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "About Story & Team Profiles"
Cohesion: 0.11
Nodes (9): AboutContent(), metadata, metadata, metadata, SolutionsContent(), metadata, TryOurAiContent(), nextConfig (+1 more)

### Community 9 - "Contact Form & Inquiries"
Cohesion: 0.17
Nodes (10): ContactContent(), metadata, ProblemTimeline(), TradeOption, TRADES, CircularText(), CircularTextProps, getRotationTransition() (+2 more)

### Community 10 - "Navigation & Footer Components"
Cohesion: 0.16
Nodes (13): components_shared_logo_marquee, ALL_MARQUEE_LOGOS, iconItems, components_shared_logo_marquee_logomarquee, LogoMarqueeProps, PARTNER_LOGOS, partnerLogoItems, cx() (+5 more)

### Community 11 - "Global Layout & Theme Fonts"
Cohesion: 0.14
Nodes (9): app_globals, bricolageGrotesque, instrumentSerif, metadata, organizationSchema, SmoothScroll(), raf(), lenis (+1 more)

### Community 12 - "LLM Info & Context Exports"
Cohesion: 0.24
Nodes (10): CopyRawButton(), getFileContent(), getSectionIcon(), LlmInfoPage(), metadata, ParsedSection, parseMarkdownDocument(), renderFormattedText() (+2 more)

### Community 13 - "How It Works Process Flow"
Cohesion: 0.27
Nodes (8): HowItWorks(), StepItem, AnswerAndQualifyVisual(), BookAndSyncVisual(), ConnectAndGoLiveVisual(), ProveAndProtectVisual(), CurvedLoop(), CurvedLoopProps

### Community 14 - "ESLint Tooling Configuration"
Cohesion: 0.40
Nodes (4): eslintConfig, ref_eslint_config, ref_eslint_config_next_core_web_vitals, ref_eslint_config_next_typescript

## Knowledge Gaps
- **121 isolated node(s):** `TallyEmbedProps`, `FaqSection`, `LogoMarqueeProps`, `LogoImageItem`, `LogoLoopProps` (+116 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 165 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `About Story & Team Profiles` to `Core App Pages & FAQ Data`, `Package Dependencies & Scripts`, `Integrations & CRM Ecosystem`, `Pricing Plans & ROI Calculator`, `Dynamic Industry Routing`, `Contact Form & Inquiries`, `Global Layout & Theme Fonts`, `LLM Info & Context Exports`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **What connects `TallyEmbedProps`, `FaqSection`, `LogoMarqueeProps` to the rest of the system?**
  _121 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Core App Pages & FAQ Data` be split into smaller, more focused modules?**
  _Cohesion score 0.07474747474747474 - nodes in this community are weakly interconnected._
- **Should `Package Dependencies & Scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._
- **Should `Integrations & CRM Ecosystem` be split into smaller, more focused modules?**
  _Cohesion score 0.09852216748768473 - nodes in this community are weakly interconnected._
- **Should `Legal & Compliance Documents` be split into smaller, more focused modules?**
  _Cohesion score 0.082010582010582 - nodes in this community are weakly interconnected._
- **Should `Pricing Plans & ROI Calculator` be split into smaller, more focused modules?**
  _Cohesion score 0.11384615384615385 - nodes in this community are weakly interconnected._