# Graph Report - zeroheadache-website  (2026-10-01)

## Corpus Check
- 167 files · ~129,938 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 349 nodes · 896 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.86)
- Token cost: 1,200 input · 600 output

## Community Hubs (Navigation)
- Case Studies & Integrations
- Industry Verticals & Playbooks
- About & Founder Story
- Dependencies & Build Tools
- Legal & Compliance Policies
- FAQs & Knowledge Base
- Solution Systems & Features
- Interactive Demo Calls & Audio
- TypeScript Configuration
- Contact & Problem Discovery
- LLM Agent Knowledge Endpoints
- Booking Flow & Calendar Forms
- Platform Architecture & Documentation
- Styling & PostCSS Setup
- Performance & Lighthouse Audits

## God Nodes (most connected - your core abstractions)
1. `next` - 55 edges
2. `react` - 51 edges
3. `lucide-react` - 42 edges
4. `motion` - 39 edges
5. `TestimonialsSection()` - 26 edges
6. `DemoCallsModal()` - 23 edges
7. `Faq()` - 23 edges
8. `TrustLine()` - 23 edges
9. `LogoMarquee` - 16 edges
10. `compilerOptions` - 16 edges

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

### Community 0 - "Case Studies & Integrations"
Cohesion: 0.08
Nodes (36): CaseStudiesContent(), CaseStudiesPage(), metadata, IntegrationsContent(), IntegrationsPage(), metadata, Home(), serviceSchema (+28 more)

### Community 1 - "Industry Verticals & Playbooks"
Cohesion: 0.08
Nodes (25): dynamicParams, IndustryPage(), bricolageGrotesque, instrumentSerif, metadata, organizationSchema, RootLayout(), AnimatedSection() (+17 more)

### Community 2 - "About & Founder Story"
Cohesion: 0.11
Nodes (28): ABOUT_IMAGES, AboutContent(), AboutPage(), metadata, metadata, PricingPage(), PricingContent(), FounderNote() (+20 more)

### Community 3 - "Dependencies & Build Tools"
Cohesion: 0.05
Nodes (40): eslintConfig, dependencies, lenis, @lobehub/icons, lucide-react, motion, next, react (+32 more)

### Community 4 - "Legal & Compliance Policies"
Cohesion: 0.08
Nodes (18): metadata, metadata, metadata, LegalLayout(), legalLinks, LegalNavigation(), metadata, metadata (+10 more)

### Community 5 - "FAQs & Knowledge Base"
Cohesion: 0.11
Nodes (23): FaqContent(), SectionIcon(), FaqPage(), metadata, AnimatedSection(), IndustriesContent(), industryIcons, IndustriesPage() (+15 more)

### Community 6 - "Solution Systems & Features"
Cohesion: 0.16
Nodes (17): metadata, SolutionsPage(), SolutionsContent(), OutboundSystem(), ReceptionistSystem(), SpeedToLeadSystem(), MOCK_UIS, USE_CASES (+9 more)

### Community 7 - "Interactive Demo Calls & Audio"
Cohesion: 0.14
Nodes (17): NotFoundContent(), metadata, NotFound(), callContexts, DemoCallsModal(), DemoCallsModalProps, GradientOrb(), GradientOrbProps (+9 more)

### Community 8 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 9 - "Contact & Problem Discovery"
Cohesion: 0.21
Nodes (11): ContactContent(), ContactPage(), metadata, ProblemInteractive(), ProblemTimeline(), TradeOption, TRADES, CircularText() (+3 more)

### Community 10 - "LLM Agent Knowledge Endpoints"
Cohesion: 0.26
Nodes (8): CopyRawButton(), getFileContent(), getSectionIcon(), LlmInfoPage(), metadata, ParsedSection, parseMarkdownDocument(), renderFormattedText()

### Community 11 - "Booking Flow & Calendar Forms"
Cohesion: 0.33
Nodes (6): BookACallContent(), BookACallPage(), metadata, TallyEmbed(), TallyEmbedProps, bookACallFaqs

## Knowledge Gaps
- **127 isolated node(s):** `ABOUT_IMAGES`, `metadata`, `metadata`, `metadata`, `metadata` (+122 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 142 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Solution Systems & Features` to `Case Studies & Integrations`, `Industry Verticals & Playbooks`, `About & Founder Story`, `Dependencies & Build Tools`, `Legal & Compliance Policies`, `FAQs & Knowledge Base`, `Interactive Demo Calls & Audio`, `Contact & Problem Discovery`, `LLM Agent Knowledge Endpoints`, `Booking Flow & Calendar Forms`?**
  _High betweenness centrality (0.263) - this node is a cross-community bridge._
- **Why does `react` connect `Legal & Compliance Policies` to `Case Studies & Integrations`, `Industry Verticals & Playbooks`, `About & Founder Story`, `Dependencies & Build Tools`, `FAQs & Knowledge Base`, `Solution Systems & Features`, `Interactive Demo Calls & Audio`, `Contact & Problem Discovery`, `LLM Agent Knowledge Endpoints`, `Booking Flow & Calendar Forms`?**
  _High betweenness centrality (0.209) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `Industry Verticals & Playbooks` to `Case Studies & Integrations`, `About & Founder Story`, `Dependencies & Build Tools`, `Legal & Compliance Policies`, `FAQs & Knowledge Base`, `Solution Systems & Features`, `Interactive Demo Calls & Audio`, `Contact & Problem Discovery`, `LLM Agent Knowledge Endpoints`, `Booking Flow & Calendar Forms`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **What connects `ABOUT_IMAGES`, `metadata`, `metadata` to the rest of the system?**
  _127 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Case Studies & Integrations` be split into smaller, more focused modules?**
  _Cohesion score 0.08067375886524823 - nodes in this community are weakly interconnected._
- **Should `Industry Verticals & Playbooks` be split into smaller, more focused modules?**
  _Cohesion score 0.08282828282828283 - nodes in this community are weakly interconnected._
- **Should `About & Founder Story` be split into smaller, more focused modules?**
  _Cohesion score 0.11382113821138211 - nodes in this community are weakly interconnected._