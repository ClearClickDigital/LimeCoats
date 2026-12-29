# Limecoats — Next.js App Router

Next.js (App Router) port of the Limecoats marketing site (originally TanStack Start + Vite + Nitro).
All copy, imagery, palette, layout and interactions are preserved; the original project in
`../lov-limecoats-v2` was only read, never modified.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Requires Node 20.9+ (built and verified on Node 26).

## Environment

| Variable               | Required   | Description                                                                                                                                                              |
| ---------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | Public origin, no trailing slash, e.g. `https://limecoats.com`. Used for canonical URLs, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml` and `robots.txt`. |

> **Placeholder domain:** no production domain was confirmed, so `src/lib/site.ts` falls back to
> the reserved placeholder `https://YOUR-DOMAIN.example` (RFC 2606). Set `NEXT_PUBLIC_SITE_URL`
> (see `.env.example`) or edit the fallback before going live. It is the single source of truth —
> nothing else hard-codes a domain.

## Scripts

| Script                    | What it does                                                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`             | Next dev server                                                                                                              |
| `npm run build`           | Production build (all pages prerendered as static HTML)                                                                      |
| `npm run start`           | Serve the production build                                                                                                   |
| `npm run lint`            | ESLint 9 (flat config: Next core-web-vitals, TypeScript, React Hooks, Prettier)                                              |
| `npm run typecheck`       | `tsc --noEmit` (strict, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`)                                            |
| `npm run optimize-assets` | Regenerates `public/assets`, `public/og` and `src/lib/finish-images.ts` from the original project's `src/assets` (read-only) |

## Routes

| URL         | File                    | Contents (in DOM order)                                                                                                             |
| ----------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `/`         | `app/page.tsx`          | SiteHeader → Hero → About → Benefits → Finishes → Projects → Testimonials → Reels → SiteFooter                                      |
| `/projects` | `app/projects/page.tsx` | SiteHeader → ProjectsPage (PageBanner + filterable client grid) → SiteFooter                                                        |
| `/about`    | `app/about/page.tsx`    | SiteHeader → PageBanner → AboutStory → AboutPrinciples → HowWeWork → AboutArtisans → TrustedCarousel → SiteFooter (inside `<main>`) |

All three routes are statically prerendered with their full content and metadata in the initial
HTML. `app/sitemap.ts` and `app/robots.ts` emit `/sitemap.xml` and `/robots.txt`; unknown routes
render `app/not-found.tsx` with `noindex`.

The `/about` route mirrors the reworked source page: a banner without an eyebrow label, the story
(±30px scroll drift + 45deg circle rotation), the four principle cards over a masked `project-lines.png`
texture (single `h-15` top fade, bottom stays pure sand), the **HowWeWork** five-step timeline
(`about-us-2.webp` backdrop under a masked navy overlay, `h-32` top fade from sand, `h-20` bottom
fade to background, animated dotted connector measured through the bubble centres on desktop,
vertical connector on smaller screens), the **AboutArtisans** grid (`#artisans`, four arch /
inverted-arch placeholder portraits with wipe reveal, hover/focus/tap note panel, framing CornerArt
accents), and the **TrustedCarousel** marquee of finished spaces (hover/focus pauses, reduced motion
falls back to a static horizontal scroll, cards open the shared `Lightbox`).

## Project structure

```
app/
  layout.tsx            Root layout: next/font (Cardo, Cinzel, Instrument Sans), metadata, JSON-LD
  globals.css           Tailwind v4 tokens/utilities/animations ported from src/styles.css
  page.tsx              Home
  projects/page.tsx     Projects
  about/page.tsx        About
  error.tsx             Route error boundary (client)
  global-error.tsx      Root error boundary (client)
  not-found.tsx         404 page
  robots.ts             /robots.txt
  sitemap.ts            /sitemap.xml
proxy.ts                Next 16 middleware: CSRF origin check + security headers
instrumentation.ts      onRequestError server-side error logging
src/
  components/site/*     22 ported site components ("use client" only where interactive)
  components/TrustedCarousel.tsx  About-page marquee + Lightbox (client)
  lib/site.ts           SITE_URL, absoluteUrl(), pageMetadata()
  lib/site-content.ts   All copy and content lists (files, clients, projects, finishes, reels,
                        testimonials, artisans)
  lib/section-link.ts   useSectionHref() — hash links on "/", "/#section" elsewhere
  lib/finish-images.ts  Generated manifest (folder → texture URLs), replaces import.meta.glob
  lib/useScrollProgress.ts  --p scroll-progress hook (AboutStory, AboutArtisans)
  lib/error-report.ts   Error/cause-chain formatter used by instrumentation.ts
scripts/optimize-assets.mjs  One-off/rerunnable asset pipeline (sharp)
public/assets/**        Optimised images + videos served from /assets/... (incl. artisans/01–04.webp)
public/og/**            1200×630 social cards (home.jpg, projects.jpg, about.jpg)
```

## Port notes (TanStack Start → Next.js)

| Original                                                                       | Next.js port                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/routes/__root.tsx`, `index.tsx`, `projects.tsx`, `about.tsx`              | `app/layout.tsx`, `app/page.tsx`, `app/projects/page.tsx`, `app/about/page.tsx`                                                                                                                                             |
| Route `head()` meta                                                            | `pageMetadata()` in `src/lib/site.ts` → Next `Metadata` (absolute canonical/OG/Twitter URLs)                                                                                                                                |
| `@tanstack/react-router` `Link`, `useRouterState`                              | `next/link`, `usePathname()` (`src/lib/section-link.ts`)                                                                                                                                                                    |
| `src/server.ts` (SSR error wrapper) + `src/start.ts` (error + CSRF middleware) | `app/error.tsx`, `app/global-error.tsx`, `instrumentation.ts` (`onRequestError`), `proxy.ts` (origin check on POST/PUT/PATCH/DELETE + `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) |
| Google Fonts `<link>` in `__root.tsx`                                          | `next/font/google` (Cardo 400/700 + italic, Cinzel 500/600, Instrument Sans 400/500/600) self-hosted, mapped to the existing `--font-display` / `--font-sans` / `--font-wordmark` tokens                                    |
| `src/styles.css`                                                               | `app/globals.css` (same Tailwind v4 `@theme` tokens, utilities, keyframes)                                                                                                                                                  |
| Vite `import.meta.glob("@/assets/textures/*/*")`                               | `src/lib/finish-images.ts` manifest (generated by `scripts/optimize-assets.mjs`)                                                                                                                                            |
| Vite asset imports (`@/assets/...`)                                            | `next/image` with `/assets/...` URLs (`fill` + `sizes`, `quality` 75/82/85; `preload` for Hero/PageBanner)                                                                                                                  |
| React Query (`@tanstack/react-query`)                                          | Removed — nothing in the site used it                                                                                                                                                                                       |
| Unused shadcn `ui/*`, Radix, react-hook-form, etc.                             | Not ported (no references)                                                                                                                                                                                                  |
| `src/server.ts`/`src/start.ts` build tooling (Vite, Nitro, TanStack plugins)   | Removed; Next handles bundling/dev/build/start                                                                                                                                                                              |

### Footer enquiry form

Behaviour matches the source: client-side validation (name required, email required + format,
message required, phone optional), then the browser is handed a
`mailto:connect@limecoats.com?subject=Enquiry from <name>&body=...` link via `window.location.href`
and the button is replaced by a confirmation message. **No backend or form service is invented** —
direct submission from the site would need a form service, exactly as the original on-screen note says.

### Deliberate fixes / small deviations

- **`AboutStory.tsx` ±30px scroll transforms:** the source passed bare numbers (`translate="-30"`)
  into `translateY(calc(var(--p, 0) * -30))`, which is invalid CSS, so those two images never
  moved. The port adds `asLength()` which appends `px` to bare numbers, so the documented ±30px
  effect (and the 45deg circle rotation, unchanged from the source) now actually apply, as specified.
- `<main>` landmark wraps the About page sections (the home and projects routes already had one)
  for accessibility; no visual change.
- `Testimonials.tsx` stores `touchStartX` in a `useRef` instead of a render-scoped `let` (same
  behaviour, satisfies React Hooks lint rules).
- The original `projects` and `about` routes are wrapped by `SiteFooter`/`SiteHeader` identically.
- **About-page rework (copied from the updated source):**
  - `PageBanner`'s `label` is now optional; `/projects` still passes `label="Our projects"`, and
    `/about` omits it like the source (no eyebrow above "About Us").
  - `AboutStory` circle rotation is 45deg (the source replaced 20deg).
  - `AboutPrinciples` / `PrincipleIcons`: the line texture is masked with its own vertical
    `linear-gradient` so its edges fade to pure sand (one `h-15` top fade instead of top+bottom
    `h-20` fades), CornerArt sits in fixed `h-7 w-9` wrappers, and the Trust icon is the new
    interlocked-rings-with-arcs drawing. No other route imports these.
  - `HowWeWork` was fully replaced by the animated timeline. Only Next adaptations: `"use client"`,
    public texture URL `/assets/about-us-2.webp`, and the unused fourth Catmull-Rom control point
    (`p3`) dropped to satisfy lint — the generated SVG path is identical.
  - `AboutArtisans` (new, client): public texture URLs for the placeholder silhouettes, `next/image`
    for the portraits, an explicit fallback texture for strict indexed access, and the
    reduced-motion / no-`IntersectionObserver` reveal is deferred with `setTimeout(…, 0)` so it
    does not call `setState` synchronously inside the effect (lint rule); the cards still appear
    immediately. Artisan names, roles, notes and portraits are the **placeholders shipped in the
    source** ("Artisan name" ×4, "Short introduction to be supplied.", the four
    `company-employees` PNGs) and are meant to be replaced with real team details.
  - `TrustedCarousel` (new, client, `src/components/TrustedCarousel.tsx`): `next/image` for the
    marquee cards, shared `Lightbox` for the gallery; repeated-card logic matches the source
    (11 interactive cards followed by 33 `aria-hidden` / `tabindex="-1"` copies that keep the
    `-50%` loop seamless and are hidden under reduced motion).
  - `artisans` type + list added to `src/lib/site-content.ts`.

## Assets

`scripts/optimize-assets.mjs` reads the original `src/assets` (read-only) and writes
`public/assets/**`, `public/og/*.jpg` and `src/lib/finish-images.ts`. Output is committed so the
project is self-contained and Vercel-ready (the script itself is only needed to regenerate from
the original folder).

| Group                                                   | Source                                 | Output                                                                     |
| ------------------------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------- |
| Top-level images (20 WebP + 2 PNG)                      | 14.5 MB                                | 2.5 MB                                                                     |
| Team portraits (`artisans/01.webp`–`04.webp`, 4 files)  | 7.2 MB (4 PNGs, 864×1152)              | 0.24 MB (251 KB; native 864×1152, WebP q80)                                |
| Client galleries + 6 generic shots (`projects/**`)      | 166.5 MB                               | 6.8 MB (74 gallery images 6.4 MB + 6 generic 0.4 MB; max 1800px, WebP q80) |
| Finish textures (`textures/**`, 65 files in 10 folders) | 10.5 MB                                | 8.1 MB (max 1400px, WebP q80)                                              |
| Reel covers (10)                                        | 0.4 MB                                 | 0.2 MB (158 KB; max 640px, WebP q78)                                       |
| Testimonial videos (12 mp4)                             | 85.3 MB                                | 85.3 MB (copied byte-for-byte 1:1)                                         |
| Social cards (3 JPEG 1200×630)                          | —                                      | 0.3 MB (270 KB)                                                            |
| **Total `public/`**                                     | **284.4 MB source assets (196 files)** | **103.4 MB (197 files: 18.1 MB images + 85.3 MB video)**                   |

Examples: `about_us_1.png` 8,838 KB → `about-us-1.webp` 162 KB · `about_us_2.png` 1,801 KB →
36 KB · `cta-footer.webp` 1,049 KB → 140 KB · `silver-silk.jpg` 240 KB → 62 KB ·
`project-lines.png` 96 KB → 36 KB · `limecoats-mark.png` 119 KB → 25 KB ·
`company-employees/Gemini_Generated_Image_2f44929968271340.png` 1,811 KB → `artisans/01.webp` 58 KB
(the four `company-employees` PNGs map in natural order to `artisans/01`–`04.webp`, the order of
the `artisans` list in `site-content.ts`). Filenames are normalised to URL-safe lowercase slugs
(`projects/<slug>/01.webp`, `videos/<slug>.mp4`, `textures/<Folder>/01.webp`, `artisans/0N.webp`).
`hero.webp` was already an optimised WebP and is re-encoded at 1344px/q84 (185 KB → 204 KB).

The pipeline is deterministic and wipes/regenerates `public/assets`, `public/og` and
`src/lib/finish-images.ts` from the read-only source; after adding the `artisanFiles` list it was
rerun once and produced 193 files under `public/assets` (65 textures, 80 project images,
22 top-level images, 12 videos, 10 reel covers, 4 artisan portraits) plus 3 OG cards.

All `next/image` sizes/`sizes`/`quality` were kept equivalent to the source layout; Next resizes on
demand and serves WebP (AVIF is not enabled, JPEG is the fallback for clients that do not accept
WebP). CSS mask/background usages (`project-lines.png`, `silver-silk.webp`, `limecoats-mark.png`)
remain direct `/assets/...` URLs.

## SEO & metadata

- Per-page title/description matching the source copy, canonical URL, `og:url`, `og:title`,
  `og:description`, `og:image` (1200×630, with width/height/alt), `twitter:card` (`summary_large_image`),
  `twitter:image` — all absolute on `SITE_URL`.
- JSON-LD `@graph` (Organization + LocalBusiness) in `app/layout.tsx`, built only from existing
  site-content details.
- `app/sitemap.ts` lists `/`, `/projects`, `/about`; `app/robots.ts` allows all crawlers and points
  at the sitemap (existing intent preserved, now with the absolute sitemap URL).

## Deployment (Vercel)

Import the folder as a Next.js project; no build-time environment variables are needed for the
build itself, but set `NEXT_PUBLIC_SITE_URL` to the production origin before the production build
(it is inlined into metadata, JSON-LD, sitemap and robots). `public/assets` and `public/og` are
committed. `sharp` (a devDependency, used by the asset script) is also the image optimiser Next
uses at runtime; Vercel provides it automatically.

## Verification

Performed against a clean `npm ci` install and `npm run build` + `npm run start`:

- `npm run lint`, `npm run typecheck`, `npm run build` — pass (6 routes: `/`, `/_not-found`, `/about`, `/projects`, `/robots.txt`, `/sitemap.xml`, all static; Proxy middleware listed).
- SSR/metadata checks: 200 + expected title/description/canonical/OG/Twitter tags/JSON-LD on all
  three routes, `robots.txt`, `sitemap.xml`, 404 handling, security headers, no `x-powered-by`.
  `/about` keeps the source metadata (`About — Limecoats | Luxury Lime Finishes`, the shorter OG
  title/description, `/og/about.jpg`).
- Structure checks (139 assertions): all specified classes/copy/order on `/about`
  (header → banner → story → principles → how we work → artisans → trusted → footer inside
  `<main>`), the v2 HowWeWork markers (`about-us-2.webp`, masked `bg-[#07204f]/60`, `h-32` fade
  from sand, `h-20` fade from background, zero-padded `01`–`05` bubbles, `.hww-connector`),
  AboutArtisans (`#artisans`, 4 cards, `artisans/01`–`04.webp`, placeholder notes), TrustedCarousel
  (`aria-label="Trusted by"`, 44 cards = 11 interactive + 33 copies, marquee CSS), the updated
  principles (masked `project-lines.png` with `#B8943F`, single `h-15` top fade, fixed `h-7 w-9`
  CornerArt wrappers, new Trust icon), 45deg story rotation, 12 testimonial `<video>`s, 10 reel
  links, finish cards, projects pagination (9 then Load more → 11), footer form fields, and every
  referenced `/assets/...` file existing on disk and served 200.
- Browser checks (222 assertions in the full regression suite at 375×667, 768×1024, 1366×768 and
  1920×1080, plus a dedicated `/about` pass at 375×667, 390×844, 768×1024, 1024×768, 1366×768,
  1440×900 and 1536×900) — no horizontal scroll/overflow, fixed header behaviour, all rendered
  images loaded, no console/page errors, no failed requests; on `/about`: desktop SVG connector measured through
  all five bubbles (≥1024px) vs vertical line on smaller screens, marquee animation running and
  pausing on open lightbox, artisan card toggle (`aria-expanded`, note panel), carousel card → shared
  Lightbox → Escape, all reveals firing, section seam screenshots (sand → navy/texture → cream →
  footer) inspected at 1536 and 390; plus lightboxes, finishes carousel pagination, projects
  filters/Load more, testimonial carousel + video dialog, mobile menu, touch swipe, footer
  validation + mailto hand-off, keyboard focus outlines/focus trap/Arrow keys/Escape, client-side
  navigation + section scrolling, reduced-motion behaviour, scroll-linked transforms.

### Not verified / limitations

- A real mail client hand-off (headless Chromium only reports the `mailto:` navigation; no email
  client was opened) and any server-side form submission (there is none by design).
- Real mobile devices / touch hardware and Safari/Firefox — only Chromium (desktop engine) was
  exercised; `@media (hover: none)` overlays and touch swipes were emulated, not tested on hardware.
- Instagram reel destinations are outbound links with locally stored cover images; the reels
  themselves were not embedded or played.
- Video playback was verified for load/metadata/play state in Chromium, not for full duration or
  codec support on other browsers/devices; the 85 MB of videos are unchanged from the source.
- Real Lighthouse/Core Web Vitals scores were not measured; OG/Twitter cards were validated as tags
  and served JPEGs, not previewed in social debuggers (which need the real public domain).
- The placeholder `https://YOUR-DOMAIN.example` must be replaced before launch.
