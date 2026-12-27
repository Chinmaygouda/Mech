# Mechanic Labs Website Rebuild

Corporate and technical catalog web application for **Mechanic Labs (MLabs)** (`www.mechaniclabs.in`), an ISO 9001:2015 certified and MSME-registered engineering manufacturer in Pune, India specializing in automated test rigs, testing fixtures, passive safety laboratory hardware, and special purpose machines.

## Tech Stack

- **Framework:** React `19` (`react`, `react-dom`) + TypeScript (`strict: true`)
- **Routing:** React Router `v7` (`react-router-dom`)
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/vite`) with CSS custom properties in `src/styles/tokens.css`
- **Icons:** `lucide-react`
- **Build Tool:** Vite `7` with split `react` and `icons` manual vendor chunks

## Design Tokens & Visual System

Built around the corporate `mechaniclabs.in` dark steel and amber palette:

- **Primary Canvas & Surfaces:** `#222222` (`--ml-canvas`), `#2c2c2c` (`--ml-surface`), `#333333` (`--ml-surface-elevated`), `#3a3a3a` (`--ml-surface-steel`)
- **Primary Accents:** `#fcb80b` (`--ml-accent`), `#fcb900` (`--ml-accent-bright`), `#ca9409` (`--ml-accent-hover`) with `#111111` high-contrast foreground ink (`--ml-accent-ink`)
- **Typography:** `Noto Sans SC` (`--font-display`) for headings and `Open Sans` (`--font-body`) for body copy

## Site Structure & Routes

The application implements `24` routed views matching the 8-item primary navigation menu and secondary project/support pages:

### Primary Menu Routes
- **`/`**: 16-section Home page (dual-video CAD Bracket & Crash Sled hero banner, company metrics deck, engineering pillars, 4 product cards, 4 service cards, sectors served, compliance standards, 6-step process grid, 3 case studies + 8 delivered project showcases, why Mechanic Labs, SABO & Winsure partners, interactive 9-quote customer testimonials carousel with 6-logo quick-select bar, workshop & team overview, resources, careers callout, and Pune engineering desk + enquiry form)
- **`/products`**: Products overview catalog
  - `/products/automated-test-rigs`
  - `/products/testing-fixtures`
  - `/products/passive-safety-lab` (includes responsive Winsure High-Speed LED spec cards/table)
  - `/products/special-purpose-machines`
- **`/services`**: 2x2 grid covering Mechanical CAD Design & Drafting, Annual Maintenance Contracts (AMC), Installation & Commissioning, Technical Consultation, plus NABL ISO/IEC 17025 readiness consultation
- **`/train-your-workforce`**: 4 industrial training modules and delivery formats
- **`/partners`**: Global Partners overview
  - `/partners/sabo` (SABO Madrid Machinery capabilities, systems, and 4 downloadable brochures)
  - `/partners/winsure` (Winsure Optical Sciences catalog, India support desk, and 5 downloadable brochures)
- **`/resources`**: Company capability request, 4 application guides, 9 downloadable technical PDFs, and equipment demonstration previews
- **`/events`**: 3 technical briefing and workshop tracks
- **`/about-us`**: Company profile, Vision, Mission, Values, facility summary, Pune Google Map embed, and quick contact form

### Secondary Routes
- **`/projects/:slug`**: 8 engineering project showcase detail pages:
  - `brick-stack-grapple-machine`
  - `bundle-wrapping-machine`
  - `durability-and-endurance-fixtures`
  - `switch-testing-solutions`
  - `crash-simulation-system`
  - `static-airbag-deployment-pyros`
  - `vibration-fixtures`
  - `static-deployment-lab-fixtures`
- **`/careers`**: 6-month Mechanical Engineering internship overview and application links (`Moshi, Pune`)
- **`/contact`**: Pune Engineering Office details, location map embed, and validated enquiry form

## Project Directory Structure

```text
.
├── index.html                        # Root HTML entry, Google Fonts & dark theme bootstrap
├── package.json                      # Scripts and dependencies
├── tsconfig.json                     # Strict TypeScript configuration
├── vite.config.ts                    # Vite + Tailwind CSS v4 + manualChunks config
├── public/
│   ├── .htaccess                     # Apache HTTPS force, legacy 301 redirects, SPA fallback & cache rules
│   ├── contactform-request.php       # PHP multipart form handler (<= 10 MB attachment support)
│   ├── robots.txt                    # Crawler rules & sitemap pointer
│   ├── sitemap.xml                   # XML sitemap for static routes
│   └── media/
│       ├── images/                   # 63 compressed WebP/PNG/JPG site, partner & client assets
│       ├── pdf/                      # 9 SABO & Winsure product brochures
│       ├── video/                    # 2 local MP4 clips (Bracket CAD & Crash Sled Lab)
│       └── manifest.json             # Media asset manifest
└── src/
    ├── App.tsx                       # Route definitions and scroll-to-top / hash manager
    ├── index.css                     # Tailwind CSS v4 import and utility styles
    ├── main.tsx                      # React 19 entry point
    ├── components/
    │   ├── hero/HeroBanner.tsx       # Home hero banner with dual sequential CAD & crash videos + switcher
    │   ├── layout/                   # Navbar (utility bar, dropdowns, mobile drawer) & Footer
    │   ├── shared/                   # PageHero, ContactFormCard, TestimonialCarousel
    │   └── ui/SkeletonImage.tsx      # Aspect-ratio-locked image loader with shimmer & fallback
    ├── context/ThemeContext.tsx      # Dark theme provider
    ├── data/                         # Structured content, product tables, partner catalogs & SEO metadata
    ├── hooks/usePageMeta.ts          # Per-route document title, meta tags, canonical & JSON-LD injector
    ├── pages/                        # 14 page components covering all 24 routed views
    ├── styles/tokens.css             # CSS custom properties palette
    └── types/site.ts                 # Shared TypeScript interfaces
```

## Getting Started

### Prerequisites
- **Node.js** `20+` (verified locally with Node `v26.15.1` and npm `11.21.3`)

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Typecheck, Build & Preview

```bash
npm run typecheck
npm run build
npm run preview
```

`npm run build` validates TypeScript with `tsc --noEmit` and compiles the production static bundle into `dist/`.

## Deployment & Contact Form Notes

- **Apache Hosting:** Upload the contents of `dist/` to your web root. `public/.htaccess` is copied into `dist/` automatically during build to handle HTTPS enforcement, legacy `.html`/WordPress 301 redirects, SPA routing fallback to `index.html`, and static asset caching.
- **Enquiry Form (`ContactFormCard.tsx`):** Posts `multipart/form-data` (fields `fname`, `company`, `email`, `mobile_num`, `message_txt`, honeypot `website`, and optional `attachment` up to `10 MB` for `.pdf`, `.step`, `.stp`, `.iges`, `.igs`, `.dwg`, `.dxf`, `.zip`, Office documents, or images) to `/contactform-request.php`. On static/dev hosts without PHP mail configured, the UI presents validated `mailto:` and WhatsApp fallback buttons automatically.

## Contact Details Referenced on Site

- **Email:** `marketing@mechaniclabs.in`
- **Phone / WhatsApp:** `+91 95383 94613`
- **Facility Address:** Gat No.209/212, Swaraj Residency Flat D-505, Moshi, Pune-412105, Maharashtra, India
