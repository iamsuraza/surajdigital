# Suraj Digital Website

Production-ready, frontend-only website for **Suraj Digital** (`Website Development & Digital Solutions`, Nepal), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, ready for Vercel deployment.

- **Tagline:** Affordable Web Solutions. Stronger Online Presence.
- **Website:** https://surajdigital-ten.vercel.app/
- **Email:** surazdigital@gmail.com
- **WhatsApp:** +977 9703022143
- **Facebook:** https://www.facebook.com/surajdigital0/
- **TikTok:** https://www.tiktok.com/@suraj.digital

## Tech Stack

- Next.js 15 (App Router, static prerendering)
- TypeScript (strict mode)
- Tailwind CSS v4
- Lucide React icons
- `next/font/google` (`Plus Jakarta Sans` + `Inter`)
- Frontend-only: no database, backend API, third-party form processors, or analytics/tracking scripts

## Pages (7 Routes)

- `/` — Home (Hero, Featured Services, Why Choose Suraj Digital, 5-Step Process, Pricing Preview, Featured Projects, FAQ Preview, Free `.com.np` Domain Assistance, Final CTA)
- `/about` — About Us (official overview, Mission, Vision, Who We Serve, Approach)
- `/services` — All 6 core services with alternating layouts, custom visuals, disclaimers, and individual WhatsApp inquiry CTAs
- `/pricing` — Basic Website Package (NPR 3,999), Premium Website Package (NPR 12,999), and official pricing clarification note
- `/portfolio` — Client-side category filterable portfolio grid with honest empty state until real projects are added
- `/contact` — Validated inquiry form opening WhatsApp with a prefilled message + official contact channels
- `/faq` — Single-list accessible accordion with 10 FAQs

## Project Structure

```text
src/
├── app/                   # App Router pages, layout, loading, 404, icons, sitemap, robots
├── components/
│   ├── contact/           # WhatsApp-prefilled ContactForm
│   ├── faq/               # Accessible FaqAccordion
│   ├── home/              # Homepage sections
│   ├── layout/            # Navbar, Footer, ScrollProgress, FloatingWhatsApp, BackToTop, ShareButton
│   ├── portfolio/         # Filterable PortfolioGrid
│   ├── services/          # Distinct visuals for each service
│   └── ui/                # Reusable Button, Container, SectionHeading, BrandLogo, Reveal, JsonLd, Icons
├── data/                  # Single source of truth (edit business info, services, pricing, portfolio, FAQ here)
└── lib/                   # WhatsApp URL/message helpers and SEO/JSON-LD builders
public/
└── images/                # Official trimmed logo assets + custom brand visuals
```

## Updating Content

All editable content lives in `src/data/`:

- Business details & social links: `src/data/site.ts`
- Services: `src/data/services.ts`
- Pricing packages & disclaimer: `src/data/pricing.ts`
- Working process & value pillars: `src/data/process.ts`
- FAQ entries: `src/data/faq.ts`
- **Adding real portfolio projects:** Open `src/data/portfolio.ts`, place screenshots inside `public/images/portfolio/`, and append entries to `portfolioProjects` following the documented example interface.

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/).
3. Framework preset is automatically detected as **Next.js**.
4. Leave build command as `npm run build` and output directory as default.
5. No environment variables are required.
6. Click **Deploy**.
