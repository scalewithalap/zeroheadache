# Channel Detail Pages — "Learn more" Button Implementation

Each of the 10 channel cards in `ChannelsGrid` has a non-functional "Learn more" button. This plan adds dedicated detail pages for every channel, accessed via a dynamic `/channels/[slug]` route.

## Proposed Changes

### Data Layer

#### [NEW] [channels-data.ts](file:///c:/Users/alapp/Desktop/scalewithalap/lib/channels-data.ts)

A single data file exporting a `channelPages` map keyed by slug (e.g. `phone-voice`, `sms-text`, `email`, …). Each entry will contain:

| Field | Type | Purpose |
|---|---|---|
| `slug` | `string` | URL slug, also used as the map key |
| `name` | `string` | Channel name (reused from existing data) |
| `eyebrow` | `string` | Category label |
| `iconName` | `string` | Icon identifier (lucide name or custom logo path) |
| `tagline` | `string` | Short one-liner for the hero |
| `description` | `string` | Extended description |
| `bgImage` | `string` | Background image URL (reused from existing data) |
| `gradient` | `string` | Tailwind gradient classes (reused) |
| `howItWorks` | `{ step: string; title: string; description: string }[]` | 3–4 step workflow |
| `features` | `{ title: string; description: string }[]` | 4–6 features/benefits |
| `useCase` | `{ title: string; story: string }` | A relatable scenario |
| `faqs` | `{ question: string; answer: string }[]` | 3–5 channel-specific FAQs |

Production-quality copy will be generated for all 10 channels, tailored to the ScaleWithAlap brand (AI-powered lead qualification & booking for service businesses).

The existing channel data in `ChannelsGrid.tsx` will also get a `slug` field added to each item.

---

### Routing & Page

#### [NEW] [page.tsx](file:///c:/Users/alapp/Desktop/scalewithalap/app/channels/[slug]/page.tsx)

A dynamic Next.js route that:

1. Imports `channelPages` from the data file.
2. Uses `generateStaticParams()` to statically generate all 10 pages at build time.
3. Exports `generateMetadata()` for per-channel SEO (title, description, OG tags).
4. Renders the page with **Header** and **Footer** (matching other pages like `/about`).

**Page sections** (top to bottom):

| # | Section | Description |
|---|---|---|
| 1 | **Hero** | Full-width banner with the channel's `bgImage`, gradient overlay, icon, name, and tagline. Includes a "Book a Call" CTA button linking to `/book-a-call`. |
| 2 | **How It Works** | Numbered step-by-step cards showing the channel's workflow. |
| 3 | **Features / Benefits** | Grid of feature cards with icons. |
| 4 | **Use Case Scenario** | A narrative story card showing a real-world example. |
| 5 | **FAQs** | Expandable accordion with channel-specific FAQs. |
| 6 | **CTA** | Final call-to-action section with a "Book a Call" button. |

Visual style: dark-themed, matching the existing site. The channel's gradient colors will be used as accents throughout the page.

---

### ChannelsGrid Update

#### [MODIFY] [ChannelsGrid.tsx](file:///c:/Users/alapp/Desktop/scalewithalap/components/ChannelsGrid.tsx)

Two changes:

1. **Add `slug` to each channel object** in the `channels` array (e.g. `slug: "phone-voice"`).
2. **Wrap the "Learn more" button** in a Next.js `<Link href={/channels/${channel.slug}}>` so it navigates to the detail page.

---

### Sitemap

#### [MODIFY] [sitemap.ts](file:///c:/Users/alapp/Desktop/scalewithalap/app/sitemap.ts)

Add entries for all 10 `/channels/[slug]` URLs to the sitemap for SEO.

---

## Verification Plan

### Automated Tests
- `npm run build` — confirms all 10 static pages generate without errors.

### Manual Verification
- Click "Learn more" on each channel card → verify navigation to the correct `/channels/[slug]` page.
- Verify page content, layout, and styling match the site's aesthetic.
- Verify Header and Footer render correctly.
- Test responsive behavior on mobile viewport.
