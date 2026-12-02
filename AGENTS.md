# Counter Promotional Website

## Overview & Purpose

- **Website Idea**: Promotional, conversion-focused multi-page website for **Counter** by **Axis Lab**, designed to explain the app's value proposition, showcase its interactive home screen widgets, volume-button pocket mode, shared counters, and tactile design, and drive downloads on Google Play and the Apple App Store.
- **Target Audience**: Everyday users, fitness enthusiasts, event staff/ushers, store/warehouse teams, teachers, gamers, and habit trackers looking for a fast, 100% free, ad-free tally & click counter on iOS and Android.
- **Production URL**: `https://counter-app.eu/`
- **Supported Languages**: English (`en`, default) at `/` and Spanish from Spain (`es-ES`) at `/es/`.
- **App Store Links**:
  - Android (Google Play): `https://play.google.com/store/apps/details?id=com.axislabs.counter`
  - iOS (App Store): `https://apps.apple.com/app/id6819355505`
- **Promotional Videos**:
  - English: `https://www.youtube.com/watch?v=RvqCQKURz6o`
  - Spanish: `https://www.youtube.com/watch?v=3-H1Y6SVTg4`
- **Support & Donations**:
  - Support Email: `drodriguez.apps@gmail.com`
  - Buy Me a Coffee: `https://buymeacoffee.com/drodriguezz`

## Source App Project

- **Local App Repository Path**: `/Users/dani/repos/counter`
- **Source Documentation & Theme**:
  - App overview & features: `/Users/dani/repos/counter/AGENTS.md`
  - ASO store metadata: `/Users/dani/repos/counter/keywords.md`
  - Theme & color palette source: `/Users/dani/repos/counter/lib/theme/theme.dart`
  - Copied assets origin: `/Users/dani/repos/counter/assets/` (icon, header, Quicksand font) and store badges (`store_android.avif`, `store_ios.avif`).

## Architecture & Pages (Real MPA, Non-SPA)

- Built with **Vue 3 + TypeScript + Vite MPA + build-time SSR pre-rendering** (`vue/server-renderer`), producing static HTML files per route and language (no client-only SPA shell).
- Navigation uses standard `<a href="...">` links; Vue hydrates interactive controls (`createSSRApp`) on each page.
- **Localized Page Map**:
  - Home: `/` (`en`) | `/es/` (`es-ES`)
  - Features & Use Cases: `/features/` (`en`) | `/es/funciones/` (`es-ES`)
  - FAQ & Guide: `/faq/` (`en`) | `/es/preguntas-frecuentes/` (`es-ES`)
  - Privacy Policy: `/privacy-policy/` (`en`) | `/es/politica-de-privacidad/` (`es-ES`)
  - Terms of Service: `/terms-of-service/` (`en`) | `/es/terminos-de-uso/` (`es-ES`)

## Project Structure

```text
.
├── .github/workflows/       # CI (PRs & main) and GitHub Pages CD (on main)
├── index.html               # English home entry
├── features/index.html      # English features entry
├── faq/index.html           # English FAQ entry
├── privacy-policy/          # English privacy policy entry
├── terms-of-service/        # English terms of service entry
├── es/                      # Spanish (es-ES) MPA HTML entries
├── public/                  # Static files: CNAME, robots.txt, sitemap.xml, llms.txt, fonts/, og-image.png
├── scripts/
│   ├── prerender.mjs        # Build-time Vue SSR pre-renderer for all MPA HTML files
│   └── verify_seo_build.mjs # Post-build HTML, hreflang, canonical, and landmark validator
└── src/
    ├── __tests__/           # Vitest unit & component tests
    ├── assets/              # App icon, header banner, store_android.avif, store_ios.avif
    ├── components/
    │   ├── layout/          # SiteHeader, SiteFooter, LanguageSwitcher
    │   ├── sections/        # HomeLanding, FeaturesPage, FaqPage, LegalPage
    │   └── shared/          # StoreButtons, ImagePlaceholder, AccordionItem
    ├── composables/         # useLocale (browser detection + URL switching)
    ├── content/             # Typed EN and es-ES marketing copy, FAQ, and legal texts
    ├── styles/              # tokens.scss (from theme.dart), base.scss, _mixins.scss
    ├── types/               # Shared TypeScript interfaces
    ├── views/               # PageRoot
    ├── entry-server.ts      # SSR render helper
    └── main.ts              # Client hydration entry
```

## Design Tokens & Accessibility

- `src/styles/tokens.scss` mirrors `/Users/dani/repos/counter/lib/theme/theme.dart` brand palette (`#1E5BB5` primary, `#00796B` secondary, `#3BB5FE` sky accent, `#F8F9FA` soft surface, `#1A1A1A` ink), typography (`Quicksand`), and border radii, verified for WCAG 2.1 AA+ contrast (`>= 4.5:1` body, `>= 3:1` large text/UI).
- Semantic landmarks (`<header>`, `<nav>`, `<main id="main-content">`, `<footer>`), skip link, single `<h1>` per page, keyboard-accessible menus/accordions, `>= 44x44px` touch targets, and `prefers-reduced-motion` support.

## Commands & Verification

```bash
npm run dev           # Local Vite dev server
npm run format:check  # Prettier formatting check
npm run lint          # ESLint + Oxlint
npm run type-check    # vue-tsc strict type check
npm run test:ci       # Vitest unit tests
npm run build         # Vite MPA build + SSR pre-rendering
npm run verify:seo    # Validate static HTML, hreflang, canonicals, sitemap, robots.txt
```

## Deployment & Maintenance Rules

- **Branching & PRs**: Work in small, focused feature branches merged into `main`; delete feature branches after merging.
- **CI/CD**: `.github/workflows/ci.yml` runs on all PRs and pushes to `main`. `.github/workflows/deploy-gh-pages.yml` deploys to GitHub Pages on every merge to `main` only after all tests and SEO checks pass.
- **Keep `AGENTS.md` Updated**: Whenever pages, routes, services, assets, or build scripts change, update this `AGENTS.md` in the same commit/PR.
