# Graph Report - zeroheadache-website  (2026-09-22)

## Corpus Check
- 151 files · ~127,786 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .ico 1, .css 1)

## Summary
- 338 nodes · 733 edges · 15 communities (13 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Industry Detail Pages & Dynamic Routing
- PostCSS Build Pipeline
- Industry Detail Pages & Dynamic Routing
- Package Dependencies & Tooling
- Package Dependencies & Tooling
- Legal & Compliance Documents
- Case Studies Showcase
- Integrations & Channels Hub
- TypeScript Compiler Configuration
- Case Studies Showcase
- LLM Info & Raw Context Exports
- FAQ & Common Inquiries
- ESLint Linting Configuration
- PostCSS Build Pipeline
- Lighthouse 100 Performance System

## God Nodes (most connected - your core abstractions)
1. `next` - 16 edges
2. `compilerOptions` - 16 edges
3. `TestimonialsSection()` - 13 edges
4. `Faq()` - 12 edges
5. `TrustLine()` - 12 edges
6. `CircularText()` - 7 edges
7. `LlmInfoPage()` - 5 edges
8. `scripts` - 5 edges
9. `FounderNote()` - 4 edges
10. `FoundingOffer()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `FaqProps` --references--> `FaqItem`  [EXTRACTED]
  components/faq/index.tsx → lib/faqs.ts

## Import Cycles
- None detected.

## Communities (15 total, 2 thin omitted)

### Community 0 - "Industry Detail Pages & Dynamic Routing"
Cohesion: 0.11
Nodes (37): ABOUT_IMAGES, industryIcons, DEMO_IMAGES, components_faq_index, Faq(), FaqAccordion(), FaqProps, FounderNote() (+29 more)

### Community 1 - "PostCSS Build Pipeline"
Cohesion: 0.05
Nodes (41): dependencies, lenis, @lobehub/icons, lucide-react, motion, next, react, react-dom (+33 more)

### Community 2 - "Industry Detail Pages & Dynamic Routing"
Cohesion: 0.08
Nodes (25): serviceSchema, colVariants, CompareRow, ComparisonTable(), Hero(), HowItWorks(), StepItem, AnswerAndQualifyVisual() (+17 more)

### Community 3 - "Package Dependencies & Tooling"
Cohesion: 0.08
Nodes (25): app_globals, bricolageGrotesque, instrumentSerif, metadata, organizationSchema, Footer(), CookieBanner(), components_shared_logo_marquee (+17 more)

### Community 4 - "Package Dependencies & Tooling"
Cohesion: 0.06
Nodes (16): AboutContent(), metadata, ContactContent(), metadata, FaqContent(), metadata, IndustriesContent(), metadata (+8 more)

### Community 5 - "Legal & Compliance Documents"
Cohesion: 0.08
Nodes (11): metadata, metadata, metadata, legalLinks, LegalNavigation(), metadata, metadata, metadata (+3 more)

### Community 6 - "Case Studies Showcase"
Cohesion: 0.13
Nodes (16): dynamicParams, caseStudyFor(), industryIcons, IndustryPageContent(), DropdownItem, Navbar(), NavLink, lib_case_studies (+8 more)

### Community 7 - "Integrations & Channels Hub"
Cohesion: 0.11
Nodes (17): IntegrationsContent(), metadata, Channel, ChannelsGrid(), getHoverClass(), CrmPartner, CrmPartnersSection(), ProblemTimeline() (+9 more)

### Community 8 - "TypeScript Compiler Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 9 - "Case Studies Showcase"
Cohesion: 0.18
Nodes (9): CaseStudiesContent(), metadata, CaseStudiesCard(), MOCK_UIS, USE_CASES, UseCase, UseCases(), UseCasesProps (+1 more)

### Community 10 - "LLM Info & Raw Context Exports"
Cohesion: 0.24
Nodes (10): CopyRawButton(), getFileContent(), getSectionIcon(), LlmInfoPage(), metadata, ParsedSection, parseMarkdownDocument(), renderFormattedText() (+2 more)

### Community 11 - "FAQ & Common Inquiries"
Cohesion: 0.28
Nodes (5): BookACallContent(), metadata, TallyEmbed(), TallyEmbedProps, bookACallFaqs

### Community 12 - "ESLint Linting Configuration"
Cohesion: 0.40
Nodes (4): eslintConfig, ref_eslint_config, ref_eslint_config_next_core_web_vitals, ref_eslint_config_next_typescript

## Knowledge Gaps
- **121 isolated node(s):** `FoundingOfferProps`, `Plan`, `TrustLineProps`, `TestimonialsSectionProps`, `FaqSection` (+116 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 160 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Package Dependencies & Tooling` to `PostCSS Build Pipeline`, `Package Dependencies & Tooling`, `Case Studies Showcase`, `Integrations & Channels Hub`, `Case Studies Showcase`, `LLM Info & Raw Context Exports`, `FAQ & Common Inquiries`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **What connects `FoundingOfferProps`, `Plan`, `TrustLineProps` to the rest of the system?**
  _121 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Industry Detail Pages & Dynamic Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.10714285714285714 - nodes in this community are weakly interconnected._
- **Should `PostCSS Build Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._
- **Should `Industry Detail Pages & Dynamic Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.07936507936507936 - nodes in this community are weakly interconnected._
- **Should `Package Dependencies & Tooling` be split into smaller, more focused modules?**
  _Cohesion score 0.07862903225806452 - nodes in this community are weakly interconnected._
- **Should `Package Dependencies & Tooling` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._