# Graph Report - scalewithalap  (2026-07-15)

## Corpus Check
- 77 files · ~138,763 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 133 nodes · 59 edges · 2 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 4|Community 4]]

## God Nodes (most connected - your core abstractions)
1. `generateStaticParams()` - 2 edges
2. `generateMetadata()` - 2 edges
3. `getRotationTransition()` - 2 edges
4. `getTransition()` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Communities

### Community 1 - "Community 1"
Cohesion: 0.4
Nodes (2): generateMetadata(), generateStaticParams()

### Community 4 - "Community 4"
Cohesion: 0.67
Nodes (2): getRotationTransition(), getTransition()

## Knowledge Gaps
- **Thin community `Community 1`** (6 nodes): `page.tsx`, `page.tsx`, `ChannelPage()`, `generateMetadata()`, `generateStaticParams()`, `IndustryPage()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 4`** (4 nodes): `circular-text.tsx`, `CircularText()`, `getRotationTransition()`, `getTransition()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Not enough signal to generate questions. This usually means the corpus has no AMBIGUOUS edges, no bridge nodes, no INFERRED relationships, and all communities are tightly cohesive. Add more files or run with --mode deep to extract richer edges._