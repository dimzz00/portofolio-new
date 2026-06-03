# Dimas Fiqh Puskoaji — Frontend Developer Portfolio

A premium, production-ready portfolio website built for a luxury fashion e-commerce frontend developer role at Fashion Forth. Demonstrates e-commerce expertise, frontend architecture skills, and production-ready coding standards.

## Features

- Premium luxury design with black/white/gold aesthetic
- 8-feature e-commerce case study deep-dive
- Responsive across all devices (mobile-first)
- Performance optimized (route splitting, lazy loading, async components)
- WCAG 2.1 AA accessible (ARIA landmarks, keyboard nav, skip link)
- SEO optimized (JSON-LD structured data, OG tags, sitemap)
- Smooth scroll-triggered animations
- Contact form with validation
- Scroll spy active section tracking
- Mobile hamburger navigation with Escape key support

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Language | TypeScript (strict mode) |
| Build Tool | Vite 6 |
| State Management | Pinia (Composition API stores) |
| Data Fetching | TanStack Query |
| HTTP Client | Axios |
| Styling | TailwindCSS v4 |
| Testing | Vitest + Vue Test Utils |
| Linting | ESLint 9 (flat config) |
| Formatting | Prettier |
| Deployment | Vercel |

## Architecture

```
Vue 3 SPA
├── Lazy-loaded routes (Vue Router)
├── Pinia stores (UI, Contact)
├── Async page sections (defineAsyncComponent)
├── Composables (scroll spy, intersection observer, meta)
├── Unit tested (23 tests passing)
└── TailwindCSS v4 (utility-first)
```

## Project Structure

```
src/
├── assets/                # Static assets
├── components/            # Vue components
│   ├── ui/               # 9 base UI components
│   ├── layout/           # Header, Footer, MobileNav
│   └── sections/         # 10 page sections
├── composables/           # 5 reusable composables
├── config/               # Site config, SEO, constants
├── layouts/              # DefaultLayout
├── lib/                  # API client, validators, formatters
├── modules/              # Contact module
├── pages/                # HomePage, ProjectDetailPage
├── router/               # Route definitions
├── stores/               # Pinia stores
├── styles/               # TailwindCSS + custom styles
└── types/                # TypeScript type definitions
```

## Installation

```bash
git clone https://github.com/dimasfiqh/e-commerce-portfolio.git
cd e-commerce-portfolio
npm install
```

## Environment Variables

```env
VITE_APP_TITLE=Dimas Fiqh Puskoaji - Frontend Developer
VITE_CONTACT_API=https://api.example.com/contact
```

## Development

```bash
npm run dev       # Start dev server
npm run build     # Type-check + production build
npm run preview   # Preview production build
```

## Testing

```bash
npm run test              # Run all tests
npm run test:coverage     # Run with coverage report
```

23 tests across 4 test files:
- Utility tests (formatters, validators)
- Component tests (AppButton)
- Store tests (contactStore)

## Quality

```bash
npm run lint       # ESLint check
npm run typecheck  # TypeScript type check
npm run format     # Prettier format
```

## Deployment

Deployed on Vercel. Configuration in `vercel.json`:
- SPA rewrites for client-side routing
- Immutable asset caching (1 year)
- Security headers (XSS, clickjacking, MIME sniffing prevention)

## Performance

- Route-based code splitting (lazy routes)
- Async section components (defineAsyncComponent)
- Vendor/Pinia/Router and TanStack Query in separate chunks
- CSS animations (GPU accelerated)
- Passive scroll listeners
- Font preloading with display swap
- Optimized Google Fonts loading (preconnect, preload, dns-prefetch)

## Build Output

```
dist/assets/vendor-DUeI9rx8.js       102 KB  (Vue, Pinia, Router)
dist/assets/query-CAdgH7YR.js         31 KB  (TanStack Query)
dist/assets/index-DzcMTi1q.js         16 KB  (App shell)
dist/assets/HomePage-ZXIGxt-r.js       9 KB  (Hero + About)
dist/assets/ContactSection-BHndQ4Sk.js 7 KB  (Contact form)
dist/assets/CaseStudySection-*.js      3 KB
dist/assets/ProjectsSection-*.js       3 KB
dist/assets/ExperienceSection-*.js     2 KB
dist/assets/SkillsSection-*.js         2 KB
dist/assets/EducationSection-*.js      2 KB
dist/assets/CertificationsSection-*.js 1 KB
```

## Lighthouse Targets

| Category | Target |
|----------|--------|
| Performance | > 90 |
| Accessibility | > 90 |
| Best Practices | > 90 |
| SEO | > 90 |

## Roadmap

See [roadmap.md](./roadmap.md) for complete development phases.

## Changelog

### 0.19.0 — Documentation Finalization

- Complete README with full project documentation
- All documentation files finalized
- Architecture decisions logged

### 0.18.0 — Deployment

- Vercel configuration with SPA rewrites
- Security headers and caching policies

### 0.17.0 — Testing

- 23 tests across 4 test files
- Component, store, and utility tests
- Fixed slugify edge case

### 0.16.0 — Performance Optimization

- Async section components (lazy loaded)
- Font optimization (preload, preconnect, swap)
- CSS/esbuild minification

### 0.15.0 — Accessibility

- Skip-to-content link
- ARIA landmarks and roles
- Keyboard navigation support
- Focus-visible indicators

### 0.14.0 — SEO

- Meta tags, OG, Twitter Card
- JSON-LD structured data (Person schema)
- robots.txt + sitemap.xml

### 0.13.0 — Contact Section

- Contact form with validation
- Success/error states
- Social links integration

### 0.12.0 — Certifications Section

- Professional credentials grid
- Issuer and date display

### 0.11.0 — Education Section

- Academic background with coursework

### 0.10.0 — Work Experience

- Timeline layout with achievements

### 0.9.5 — E-Commerce Case Study

- 8 feature deep-dives with architecture decisions

### 0.9.0 — Projects Section

- Interactive project cards with expand/collapse

### 0.8.0 — Skills Section

- 5 categorized skill groups

### 0.7.0 — About Section

- Professional background with stats

### 0.6.0 — Hero Section

- Premium hero with animations and CTAs

### 0.5.0 — Navigation

- Scroll spy with active section tracking

### 0.4.0 — Layout System

- Header, footer, mobile navigation

### 0.3.0 — Design System

- 9 UI components, 5 shared components
- Typography, animations, accent color

### 0.2.0 — Application Architecture

- Types, stores, API layer, composables

### 0.1.0 — Project Setup

- Vue 3 + TypeScript + Vite initialized
- ESLint, Prettier, Vitest configured

### 0.0.0 — Initial Documentation

- Requirements, architecture, structure, roadmap
