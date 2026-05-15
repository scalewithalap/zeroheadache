# Graph Report - scalewithalap  (2026-05-15)

## Corpus Check
- 41 files · ~25,369 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 74 nodes · 34 edges · 1 communities detected
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]

## God Nodes (most connected - your core abstractions)
1. `generateMetadata()` - 2 edges
2. `getService()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `getService()`  [INFERRED]
  app\services\[slug]\page.tsx → lib\scale-data.ts

## Communities

### Community 0 - "Community 0"
Cohesion: 0.29
Nodes (2): getService(), generateMetadata()

## Knowledge Gaps
- **Thin community `Community 0`** (7 nodes): `page.tsx`, `getCaseStudy()`, `getService()`, `servicesByTier()`, `scale-data.ts`, `generateMetadata()`, `generateStaticParams()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Not enough signal to generate questions. This usually means the corpus has no AMBIGUOUS edges, no bridge nodes, no INFERRED relationships, and all communities are tightly cohesive. Add more files or run with --mode deep to extract richer edges._