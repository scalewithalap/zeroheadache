# Graph Report - scalewithalap  (2026-07-29)

## Corpus Check
- 86 files · ~140,019 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 154 nodes · 71 edges · 2 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 5|Community 5]]

## God Nodes (most connected - your core abstractions)
1. `scrollToCard()` - 3 edges
2. `getRotationTransition()` - 2 edges
3. `getTransition()` - 2 edges
4. `goPrev()` - 2 edges
5. `goNext()` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Communities

### Community 2 - "Community 2"
Cohesion: 0.6
Nodes (3): goNext(), goPrev(), scrollToCard()

### Community 5 - "Community 5"
Cohesion: 0.67
Nodes (2): getRotationTransition(), getTransition()

## Knowledge Gaps
- **Thin community `Community 5`** (4 nodes): `circular-text.tsx`, `CircularText()`, `getRotationTransition()`, `getTransition()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Not enough signal to generate questions. This usually means the corpus has no AMBIGUOUS edges, no bridge nodes, no INFERRED relationships, and all communities are tightly cohesive. Add more files or run with --mode deep to extract richer edges._