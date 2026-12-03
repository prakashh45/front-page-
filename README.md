# Tuitx — Interactive Marketing Site

Marketing website for **Tuitx**, the AI-powered quiz & assessment platform for Indian K-12 schools and coaching institutes.

Built with Next.js 16 (App Router, JavaScript), Tailwind CSS v4, Framer Motion, GSAP + ScrollTrigger and Lenis.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Lint: `npm run lint`

## What's inside

| Route | What it is |
|---|---|
| `/` | Hero (animated headline, live quiz card, floating glass chips, flow track), live ticker, count-up stats, **How It Works** and **Features** (pinned scatter → align), Reports, AI, Pricing (monthly/annual), Testimonials, Final CTA |
| `/features` | All 9 features, filter chips (All, AI, Engagement, Security, Platform). `?filter=AI` preselects a chip |
| `/reports` | Report samples with Student / Class / School tabs |
| `/pricing` | Plan cards, 20-row comparison table (sticky header), FAQ accordion |
| `/about` | Mission, values, who it's for, team, company (blog, careers, press kit, contact) |
| `/login`, `/signup` | Glass auth cards with client-side validation (no backend yet) |
| `/legal` | Privacy, terms, refund and cookie policies |
| anything else | Branded 404 |

## Project layout

```
app/                 routes, layout (fonts, theme script, providers, SEO), globals.css, icon, OG image
components/layout    Navbar, MobileMenu, LanguageMenu, Footer, ScrollProgress, CursorGlow, BackToTop, ThemeToggle, Logo
components/sections  Hero, LiveTicker, Stats, HowItWorks, Features, Reports, AISection, Pricing, Testimonials, FinalCTA (+ helpers)
components/ui        Button, Badge, Card/TiltCard, SectionHeading, Pill, Toggle, Tabs, Accordion, Toast, Icon
components/providers ThemeProvider, SmoothScroll (Lenis + ScrollTrigger)
components/pages     FeaturesExplorer, ReportSamples, AuthCard
hooks/               useScatterAlign, useCountUp, useReveal, useMagnetic, useLiveQuiz, useMediaQuery
lib/content.js       ALL copy and data arrays — edit text here
lib/utils.js         helpers (class names, seeded random, ₹ formatting, in-browser PDF builder)
tailwind.config.mjs  design tokens (colours, fonts, radius, shadows, animations)
```

## Editing content

Every piece of text, price, testimonial, feature and link lives in [`lib/content.js`](lib/content.js). Components never hardcode copy.

## Notes

- **Theme**: light/dark toggle, saved in `localStorage`, follows the system preference on first visit (no flash on load).
- **Reduced motion**: with `prefers-reduced-motion`, smooth scroll, scatter, parallax, and float are disabled; content simply fades in.
- **Mobile** (< 960px): the scatter → align is replaced by a light fade + slide; testimonials become a swipeable row; the navbar becomes a full-screen menu.
- **Auth**: `/login` and `/signup` validate in the browser only. Look for `// AUTH:` comments in `components/pages/AuthCard.jsx` to connect the real API and Google OAuth.
- **Download PDF** on the report card generates a real PDF in the browser; **Share WhatsApp** opens a `wa.me` share link.
