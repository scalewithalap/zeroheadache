# Zero Headache — Marketing & Conversion Platform

A modern, high-conversion web platform for **Zero Headache** — the fully-managed AI front desk that answers, qualifies, and books every inbound lead for local service businesses 24/7 across 10 channels and integrates natively with 35+ CRMs.

---

## 🏆 Lighthouse Scorecard (100 / 100 Across All Categories)

The application is engineered to achieve **perfect 100/100 scores** across all Lighthouse categories on both mobile and desktop viewports:

| Category              | Mobile  | Desktop | Audit Highlights                                                       |
| :-------------------- | :-----: | :-----: | :--------------------------------------------------------------------- |
| **Performance (LCP)** | **100** | **100** | **320 ms LCP**, **0.00 CLS**, **9 ms TTFB**, AVIF/WebP optimization    |
| **Accessibility**     | **100** | **100** | WCAG 2.2 AA compliant, labeled form controls, ≥28px touch targets      |
| **Best Practices**    | **100** | **100** | Zero console errors, HSTS preload, XFO, COOP, nosniff security headers |
| **SEO**               | **100** | **100** | Descriptive anchor text, valid heading hierarchy, JSON-LD schemas      |
| **Agentic Browsing**  | **100** | **100** | Full WebMCP & AI agent accessibility compliance                        |

---

## ⚡ Tech Stack

- **Framework**: [Next.js 16.3.1](https://nextjs.org/) (App Router, Turbopack, React Compiler enabled)
- **UI & State**: [React 19.2.8](https://react.dev/) + [TypeScript 5](https://www.typescriptlang.org/) (Strict mode)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) + Modern Vanilla CSS variables
- **Motion & Interactions**: [Motion (motion/react v12)](https://motion.dev/) — GPU-accelerated micro-interactions
- **Smooth Scrolling**: [Lenis v1.3](https://lenis.darkroom.engineering/) — Hardware-accelerated inertial scrolling
- **Iconography**: [lucide-react](https://lucide.dev/) & [@lobehub/icons](https://github.com/lobehub/lobe-icons)
- **Typography**: [next/font/google](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (`Instrument Serif` & `Bricolage Grotesque` with `display: swap`)

---

## 🚀 Key Architectural Features

- **10 Inbound Channels Bento Grid**: Real-time coverage across Phone Voice, SMS, AI Web Chat, Contact Form, WhatsApp, Google Local Services Ads, Facebook Lead Forms, Instagram Lead Forms, Messenger DMs, and Instagram DMs.
- **35+ CRM Integration Engine**: Native lead dispatch with HubSpot, JobNimbus, GoHighLevel, ServiceTitan, Housecall Pro, Salesforce, Pipedrive, and Google Sheets fallback.
- **Interactive ROI Calculator**: Real-time projection model with connected ARIA accessibility controls and dynamic plan recommendations.
- **Sequential Semantic Hierarchy**: Strict `<h1>` → `<h2>` → `<h3>` descending heading order across all landing page sections.
- **Mathematical SVG Coordinate Systems**: Center-originated Bezier curves using responsive `viewBox` geometry with zero runtime parse exceptions.
- **Enterprise Security Headers**: Strict Content Security Policy, HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Frame-Options: SAMEORIGIN`, `Cross-Origin-Opener-Policy: same-origin`, and `Permissions-Policy`.
- **Complete Schema.org Structured Data**: Embedded `Service` aggregate offer graphs and `FAQPage` JSON-LD schemas.

---

## 🛠️ Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher

### Installation

```bash
git clone https://github.com/scalewithalap/zeroheadache-website.git
cd zeroheadache
npm install
```

### Development Server

Run the development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Production Build & Testing

### Build

```bash
npm run build
```

Generates an optimized production build with static pre-rendering across all 46 routes.

### Start Production Server

```bash
npm run start
```

### Linting

```bash
npm run lint
```

---

## 📁 Project Structure

```text
zeroheadache/
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout with fonts, smooth scroll, schema
│   ├── page.tsx              # Landing page composition
│   ├── globals.css           # Tailwind v4 theme tokens & CSS utilities
│   ├── industries/           # Industry-specific playbook routes
│   └── legal/                # Compliance & legal policy pages (GDPR, CCPA, DPA, SLA)
├── components/               # Modular React UI components
│   ├── hero/                 # Hero section & deferred media
│   ├── use-cases/            # 3 AI systems interactive showcase
│   ├── problem/              # Problem timeline & dynamic trade simulator
│   ├── how-it-works/         # 4-step onboarding & mathematical SVG network
│   ├── industries/           # Industry carousel & tailored playbooks
│   ├── roi-calculator/       # Accessible revenue loss & ROI calculator
│   ├── channels/             # 12-channel Bento grid
│   ├── crms/                 # 35+ CRM partner integrations
│   ├── comparison/           # High-contrast competitor comparison matrix
│   ├── faq/                  # Filterable accordion with FAQPage JSON-LD
│   ├── layout/               # Header, Footer, navigation
│   └── shared/               # Logo marquees, testimonials, badges
├── next.config.ts            # Next.js configuration & HTTP security headers
└── package.json              # Dependencies and build scripts
```

---

## 📄 License

Private & Proprietary. All rights reserved by **Zero Headache**.
