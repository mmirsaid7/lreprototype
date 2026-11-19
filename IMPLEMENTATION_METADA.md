# Website Metadata & Social Preview Modernization Plan

> **Goal**: Replace generic/Bolt link preview images with an authentic, high-resolution snapshot (og:image) of the website, and configure complete, robust metadata in `app/layout.tsx` across Open Graph, Twitter/X Cards, Canonical URLs, Robots, Favicons, and Search Engine indexing without breaking existing functionality.

---

## 1. Executive Strategy & Technical Architecture

### 1.1 Root Metadata Framework
- **Engine**: Next.js App Router Metadata API (`Metadata` and `Viewport` types) in `app/layout.tsx`.
- **Base URL Resolution**: Define `metadataBase: new URL(...)` pointing to the production deployment domain (with fallback to `process.env.NEXT_PUBLIC_SITE_URL` and `localhost:3000` for development).
- **Format Consistency**: Maintain strict adherence to Open Graph protocol (1200x630px, aspect ratio 1.91:1) and Twitter `summary_large_image` standards.

### 1.2 Snapshot Image (OG Image) Strategy
- **Resolution**: 1200 x 630 px (standard high-DPI social preview format for iMessage, WhatsApp, Slack, LinkedIn, Twitter/X, and Facebook).
- **Asset Placement**: `public/og-image.jpg` (or `public/og-image.png`) with static caching.
- **Generation Method**:
  1. Capture a clean snapshot of the live Hero & headline viewport at 1200x630 using a headless browser (Puppeteer / Playwright) or high-fidelity render pipeline.
  2. Alternatively, generate a static high-resolution composite combining the authentic twilight estate backdrop, brand typography ("Aurelia & Vance Private Estates"), key metrics, and architectural framing to guarantee zero blur and optimal readability on mobile cards.
  3. Support standard Next.js file-based Open Graph routing (`app/opengraph-image.tsx` or static `public/og-image.jpg`).

---

## 2. Complete Metadata Specifications

### 2.1 Core Search Metadata
- **Title**: `Aurelia & Vance Private Estates | Architectural & Waterfront Properties`
  - Template support: `%s | Aurelia & Vance Private Estates`
- **Description**: `Discreet representation for extraordinary homes. Bespoke architectural storytelling, confidential private-client advisory, and quiet off-market transactions led personally by Julian Vance.`
- **Keywords**:
  - `Architectural Real Estate`, `Waterfront Estates`, `Private Client Advisory`, `Julian Vance`, `Luxury Homes`, `Beverly Hills Real Estate`, `Montecito Architecture`, `Off-Market Properties`, `Whisper Mandate`, `Trophy Estates`
- **Authors & Publisher**: `Aurelia & Vance Private Estates`
- **Application Name**: `Aurelia & Vance`

### 2.2 Open Graph (Facebook, LinkedIn, iMessage, WhatsApp, Slack)
- `og:type`: `website`
- `og:locale`: `en_US`
- `og:url`: Canonical site URL
- `og:site_name`: `Aurelia & Vance Private Estates`
- `og:title`: `Aurelia & Vance Private Estates | Architectural & Waterfront Properties`
- `og:description`: `Discreet representation for extraordinary homes. Bespoke architectural storytelling and confidential private-client advisory.`
- `og:image`:
  - URL: `/og-image.jpg`
  - Width: `1200`
  - Height: `630`
  - Alt: `Aurelia & Vance Private Estates — Discreet Representation for Extraordinary Homes`
  - Type: `image/jpeg`

### 2.3 Twitter / X Cards
- `twitter:card`: `summary_large_image`
- `twitter:title`: `Aurelia & Vance Private Estates | Architectural & Waterfront Properties`
- `twitter:description`: `Discreet representation for extraordinary homes. Bespoke architectural storytelling and confidential private-client advisory.`
- `twitter:images`: `['/og-image.jpg']`
- `twitter:creator`: `@aureliavance` (optional brand handle)

### 2.4 Icons, Favicons & PWA
- Standard icons: `/icon-light-32x32.png`, `/icon-dark-32x32.png`, `/icon.svg`
- Apple Touch Icon: `/apple-icon.png` (180x180)
- Shortcut icon: `/icon.svg`

### 2.5 Canonical, Robots & Theme Settings
- **Canonical URL**: `alternates: { canonical: '/' }`
- **Robots Directive**:
  - `index: true`, `follow: true`
  - `googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 }`
- **Theme Color & Viewport**:
  - Light mode: `#FAF9F6`
  - Dark mode: `#141414`
  - Color scheme: `light`

---

## 3. Implementation Checklist & Tracking

### Phase 1: Snapshot & Social Preview Asset Creation
- [x] Determine primary site production URL / domain (with Vercel and env fallbacks)
- [x] Create 1200x630 high-resolution snapshot/composite of the actual website (`public/og-image.jpg`)
- [x] Ensure snapshot features authentic hero composition, brand title, and architectural depth
- [x] Optimize image file size (approx. 200KB) for fast social link crawling on mobile networks
- [x] Implement dynamic Open Graph & Twitter image route generation (`app/opengraph-image.tsx` & `app/twitter-image.tsx`)

### Phase 2: Metadata Configuration in `app/layout.tsx`
- [x] Configure `metadataBase` with production fallback URL
- [x] Add comprehensive `title` with template object
- [x] Add robust `description`, `keywords`, `authors`, and `category`
- [x] Configure complete `openGraph` object (title, description, url, siteName, images, locale, type)
- [x] Configure `twitter` object (`card: 'summary_large_image'`, title, description, images)
- [x] Add `robots` specification (index, follow, googleBot directives)
- [x] Set `alternates.canonical` to eliminate duplicate indexing
- [x] Preserve existing analytics (`<Analytics />`, `<SpeedInsights />`) and font variables

### Phase 3: Manifest & Static SEO Artifacts
- [x] Create `app/robots.ts` for clean crawler instructions and sitemap link
- [x] Create `app/sitemap.ts` for automated sitemap generation

### Phase 4: Verification & Validation
- [x] Verify Open Graph tags and Twitter card configuration via Next.js metadata API
- [x] Confirm no hydration warnings or layout breakage
- [x] Check `npx tsc --noEmit` and build integrity (passed with 0 errors)
- [x] Confirm link preview card simulation matches B2B luxury aesthetic
