# Graph Report - zeroheadache-website  (2026-10-03)

## Corpus Check
- 3 files · ~129,974 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 349 nodes · 881 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- About & Story Pages
- Dependencies & Tooling
- Industries & Case Studies
- Homepage & Multi-Channel Answering
- Navigation & Error Handling
- Pricing & Founding Customer Offer
- Solutions & Lead Automation
- Legal, Privacy & Compliance
- TypeScript Configuration
- Global Layout, Themes & Fonts
- LLM Info & Machine Documentation
- Hero Section & Social Proof
- Platform Architecture Docs
- PostCSS Styling Engine
- Performance & Lighthouse Audit

## God Nodes (most connected - your core abstractions)
1. `next` - 55 edges
2. `react` - 51 edges
3. `lucide-react` - 42 edges
4. `motion` - 39 edges
5. `TestimonialsSection()` - 24 edges
6. `TrustLine()` - 22 edges
7. `DemoCallsModal()` - 22 edges
8. `Faq()` - 21 edges
9. `compilerOptions` - 16 edges
10. `LogoMarquee` - 15 edges

## Surprising Connections (you probably didn't know these)
- `6 Inbound Channels Bento Grid` --references--> `ChannelsGrid()`  [EXTRACTED]
  README.md → components/channels/index.tsx
- `35+ CRM Integration Engine` --references--> `CrmPartnersSection()`  [EXTRACTED]
  README.md → components/crms/index.tsx
- `Live Demo Calls & Transcript System` --conceptually_related_to--> `GradientOrb()`  [INFERRED]
  README.md → components/demo-calls/gradient-orb.tsx
- `Interactive ROI Calculator Model` --references--> `RoiCalculator()`  [EXTRACTED]
  README.md → components/roi-calculator/index.tsx
- `Live Demo Calls & Transcript System` --references--> `DemoCallsModal()`  [EXTRACTED]
  README.md → components/demo-calls/demo-calls-modal.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Marketing & Conversion Funnel** — readme_zeroheadache_platform, readme_interactive_roi_calculator, readme_demo_calls_system [INFERRED 0.85]

## Communities (15 total, 3 thin omitted)

### Community 0 - "About & Story Pages"
Cohesion: 0.08
Nodes (50): ABOUT_IMAGES, AboutContent(), AboutPage(), metadata, BookACallContent(), BookACallPage(), metadata, CaseStudiesContent() (+42 more)

### Community 1 - "Dependencies & Tooling"
Cohesion: 0.04
Nodes (43): SmoothScroll(), raf(), eslintConfig, dependencies, lenis, @lobehub/icons, lucide-react, motion (+35 more)

### Community 2 - "Industries & Case Studies"
Cohesion: 0.08
Nodes (25): CaseStudiesPage(), metadata, dynamicParams, IndustryPage(), AnimatedSection(), caseStudyFor(), industryIcons, IndustryPageContent() (+17 more)

### Community 3 - "Homepage & Multi-Channel Answering"
Cohesion: 0.11
Nodes (20): NotFoundContent(), metadata, NotFound(), metadata, TryOurAiPage(), TryOurAiContent(), callContexts, DemoCallsModal() (+12 more)

### Community 4 - "Navigation & Error Handling"
Cohesion: 0.12
Nodes (22): Home(), serviceSchema, Channel, ChannelsGrid(), getHoverClass(), ComparisonTable(), CrmPartner, CrmPartnersSection() (+14 more)

### Community 5 - "Pricing & Founding Customer Offer"
Cohesion: 0.13
Nodes (17): metadata, PricingPage(), PricingContent(), colVariants, CompareRow, FounderNote(), FounderNoteProps, FoundingOffer() (+9 more)

### Community 6 - "Solutions & Lead Automation"
Cohesion: 0.16
Nodes (17): metadata, SolutionsPage(), SolutionsContent(), OutboundSystem(), ReceptionistSystem(), SpeedToLeadSystem(), MOCK_UIS, USE_CASES (+9 more)

### Community 7 - "Legal, Privacy & Compliance"
Cohesion: 0.09
Nodes (10): metadata, metadata, metadata, LegalLayout(), legalLinks, LegalNavigation(), metadata, metadata (+2 more)

### Community 8 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 9 - "Global Layout, Themes & Fonts"
Cohesion: 0.16
Nodes (8): bricolageGrotesque, instrumentSerif, metadata, organizationSchema, RootLayout(), Footer(), caseStudies, lucide-react

### Community 10 - "LLM Info & Machine Documentation"
Cohesion: 0.26
Nodes (8): CopyRawButton(), getFileContent(), getSectionIcon(), LlmInfoPage(), metadata, ParsedSection, parseMarkdownDocument(), renderFormattedText()

### Community 11 - "Hero Section & Social Proof"
Cohesion: 0.36
Nodes (6): Hero(), TestimonialCard(), TestimonialMarquee, TestimonialMarqueeProps, Testimonial, testimonials

## Knowledge Gaps
- **127 isolated node(s):** `CircularTextProps`, `TallyEmbedProps`, `TrustLineProps`, `TestimonialsSectionProps`, `FaqSection` (+122 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 145 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Solutions & Lead Automation` to `About & Story Pages`, `Dependencies & Tooling`, `Industries & Case Studies`, `Homepage & Multi-Channel Answering`, `Navigation & Error Handling`, `Pricing & Founding Customer Offer`, `Legal, Privacy & Compliance`, `Global Layout, Themes & Fonts`, `LLM Info & Machine Documentation`, `Hero Section & Social Proof`?**
  _High betweenness centrality (0.259) - this node is a cross-community bridge._
- **Why does `react` connect `Legal, Privacy & Compliance` to `About & Story Pages`, `Dependencies & Tooling`, `Industries & Case Studies`, `Homepage & Multi-Channel Answering`, `Navigation & Error Handling`, `Pricing & Founding Customer Offer`, `Solutions & Lead Automation`, `Global Layout, Themes & Fonts`, `LLM Info & Machine Documentation`, `Hero Section & Social Proof`?**
  _High betweenness centrality (0.216) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `Global Layout, Themes & Fonts` to `About & Story Pages`, `Dependencies & Tooling`, `Industries & Case Studies`, `Homepage & Multi-Channel Answering`, `Navigation & Error Handling`, `Pricing & Founding Customer Offer`, `Solutions & Lead Automation`, `Legal, Privacy & Compliance`, `LLM Info & Machine Documentation`, `Hero Section & Social Proof`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **What connects `CircularTextProps`, `TallyEmbedProps`, `TrustLineProps` to the rest of the system?**
  _127 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `About & Story Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.07577639751552795 - nodes in this community are weakly interconnected._
- **Should `Dependencies & Tooling` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Should `Industries & Case Studies` be split into smaller, more focused modules?**
  _Cohesion score 0.07926829268292683 - nodes in this community are weakly interconnected._