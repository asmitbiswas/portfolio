# Portfolio Rebuild Plan — Asmit Biswas

**Reference Design:** [Personal Portfolio Framer Website (Dribbble Shot #27497608)](https://dribbble.com/shots/27497608-Personal-Portfolio-Framer-Website) by Sk Nahid Hasan  
**Target Stack:** Astro (v5) + Tailwind CSS v4 (`@tailwindcss/vite`) + Lenis + GSAP (`ScrollTrigger`) / Vanilla `motion`  
**Status:** Planning Complete (Awaiting build command)

---

## 1. Visual & Design System

### Color Palette
- **Base & Surfaces**
  - `--bg-base`: `#090809` (Deep obsidian black — primary page canvas)
  - `--bg-elevated`: `#110F10` (Card & section surface)
  - `--bg-surface-2`: `#181415` (Hover / nested bento surface)
  - `--bg-glass`: `rgba(17, 15, 16, 0.72)` (Floating nav & overlay pills)
  - `--border-subtle`: `rgba(237, 237, 238, 0.08)` (1px hairline dividers & card borders)
  - `--border-warm`: `rgba(249, 87, 32, 0.28)` (Active / featured card & badge borders)
- **Typography & Foreground**
  - `--text-primary`: `#EDEDEE` (Off-white primary headings & body)
  - `--text-secondary`: `#BBB2A8` (Muted warm gray — subtitles, metadata, body copy)
  - `--text-muted`: `#7A726A` (Captions, timestamps, footer copyright)
- **Brand & Gradient Accents**
  - `--accent-orange`: `#F95720` (Primary CTA, active highlights, badge dot, glow core)
  - `--accent-red`: `#ED1A09` (Secondary gradient stop, hover states)
  - `--accent-crimson`: `#A10806` (Deep radial falloff)
  - `--tone-umber`: `#5D3736` (Warm supportive tint for secondary cards/tags)
  - `--tone-ochre`: `#A59B53` (Subtle status/year highlight & warm contrast)
- **Gradients**
  - **Hero Glow:** `radial-gradient(ellipse 80% 55% at 50% 18%, rgba(249, 87, 32, 0.42), rgba(237, 26, 9, 0.22) 45%, rgba(161, 8, 6, 0.08) 70%, transparent 85%)`
  - **Accent Text:** `linear-gradient(110deg, #EDEDEE 15%, #F95720 65%, #ED1A09 100%)`
  - **CTA Card Glow:** `radial-gradient(circle at 80% 20%, rgba(249, 87, 32, 0.35), rgba(161, 8, 6, 0.2) 50%, #110F10 85%)`

### Typography Scale
- **Display & UI Sans:** `Inter Tight` (weights `400`, `500`, `600`, `700`)
- **Handwritten Signature Accent:** `Caveat` (`600`) for *"Keep coding."*
- **Fluid Type Scale (`clamp()`):**
  - Hero `h1`: `clamp(3.25rem, 9.5vw, 7.75rem)` | `line-height: 0.94` | `letter-spacing: -0.04em`
  - Section `h2`: `clamp(2.25rem, 5vw, 4rem)` | `line-height: 1.05` | `letter-spacing: -0.03em`
  - Card `h3`: `clamp(1.375rem, 2.2vw, 1.875rem)` | `line-height: 1.2` | `letter-spacing: -0.02em`
  - Body Large: `clamp(1.0625rem, 1.4vw, 1.25rem)` | `line-height: 1.6` | `#BBB2A8`
  - Label / Eyebrow: `0.8125rem` (`13px`) | `letter-spacing: 0.06em` | `uppercase`

### Spacing, Radii & Glassmorphism
- **Container:** `max-width: 1180px`, horizontal padding `clamp(20px, 4vw, 48px)`
- **Section Rhythm:** `padding-block: clamp(72px, 10vw, 128px)`
- **Radii:** `--radius-card: 24px`, `--radius-inner: 16px`, `--radius-pill: 9999px`
- **Glass Surface:** `background: rgba(17, 15, 16, 0.72); backdrop-filter: blur(16px) saturate(140%); border: 1px solid rgba(237, 237, 238, 0.1);`

---

## 2. Existing Personal Content & Assets (Preserved)

- **Name:** Asmit Biswas
- **Age & Location:** 13 yr old, based in India
- **Role / Tagline:** Frontend developer, UI/UX enthusiast and creator
- **Availability:** `Open to new projects`
- **Bio:** *"A young developer with big dreams. I’m 13 yr old Asmit, a developer, designer and creator based in India. I love building things for the web, learning new technologies, and exploring code, design and music."*
- **Skills:** `Next.js`, `React`, `JavaScript`, `CSS`, `Linux`, `Git`
- **Projects:**
  1. **NEXUS** — *"A premium productivity platform for developers (Under Construction)."*
  2. **DevVault** — *"A modern developer reference hub (Under Construction)."*
- **Journey:**
  - `2025 to now` — *Developer and designer* — Building real projects and improving every day.
  - `2024 to 2025` — *Freelance frontend developer* — Worked on client projects.
  - `2023 to 2024` — *Started learning development* — Exploring code and design.
  - Closing note: *"Keep coding."*
- **GitHub:** `asmitbiswas` (existing GraphQL endpoint in `app/api/contributions/route.ts`, fallback count `634`)
- **Email:** `asmitbiswas1308@gmail.com`
- **Photo Asset:** `public/WhatsApp Image 2026-09-14 at 11.58.20 PM.jpeg`
  - *Note:* Currently `738x1600` with top/bottom black letterbox bars. Plan: move/copy to `src/assets/asmit-portrait.jpg` (or crop bars) and render via Astro `<Image />` in a `4:5` rounded container with `object-cover` so the letterbox bars are eliminated.

---

## 3. Section-by-Section Layout Plan

1. **Floating Glass Navbar (`Navbar.astro`):**
   - Centered sticky pill (`top: 16px`), left monogram (`AB`), anchor links (`Work`, `Capabilities`, `About`, `Journey`), and right high-contrast CTA (`Let's Chat` → `#contact`).
2. **Hero Section (`Hero.astro`, `100svh`):**
   - Deep `#090809` canvas + subtle radial-masked grid + animated orange-red atmospheric glow.
   - Hierarchy: Pulsing `#F95720` availability badge → Eyebrow → Bold 2-line display headline → Subtitle → Dual CTAs (`View Work` + `Let's Chat`).
3. **Work Showcase (`Work.astro`, `#work`):**
   - Stacked large split feature cards (`1.25fr` visual preview well + `1fr` copy) for **NEXUS** and **DevVault**, with `"Under Construction"` status pills, tech tags, and `"View Work ↗"` triggers.
4. **Capabilities & Stack (`Capabilities.astro`, `#capabilities`):**
   - 3-column bento grid (*Frontend Engineering*, *UI/UX & Motion Design*, *Developer Tooling & Linux*) + interactive tech stack strip (`Next.js`, `React`, `JavaScript`, `CSS`, `Linux`, `Git`).
5. **About & GitHub Activity (`About.astro`, `#about`):**
   - 2-column asymmetric bento (`1fr 1.35fr`):
     - Left: Cropped `4:5` portrait card with warm dark bottom vignette + `"India · 13 y/o"` caption.
     - Right: Bio copy + GitHub Contributions card displaying total contributions (`634` fallback) and `https://ghchart.rshah.org/F95720/asmitbiswas` (re-themed from `#2f6b4a` green to `#F95720` orange) inside a scrollable dark container.
6. **Journey (`Journey.astro`, `#journey`):**
   - 3-column horizontal progression grid (`2025 to now` highlighted with warm `#F95720` border glow; `2024 to 2025` and `2023 to 2024` in `#110F10`) + handwritten `Caveat` *"Keep coding."* sign-off.
7. **Closing CTA & Footer (`Contact.astro` & `Footer.astro`, `#contact`):**
   - Full-width rounded banner with `--grad-cta-card` glow, `"Let's Create Together"` headline, `"Let's Chat Now"` (`mailto:asmitbiswas1308@gmail.com`) + one-click copy-email button.
   - Minimal footer with watermark, quick links, GitHub link, and `© 2026 Asmit Biswas`.

---

## 4. Astro Architecture

```text
src/
├── assets/
│   └── asmit-portrait.jpeg     # Cropped/optimized via Astro <Image />
├── data/
│   ├── profile.ts              # Name, bio, availability, email, social links
│   ├── projects.ts             # NEXUS, DevVault (status, tags, accent, links)
│   ├── skills.ts               # Capabilities + tech stack pills
│   └── journey.ts              # Timeline entries (2023–now)
├── layouts/
│   └── Layout.astro            # HTML shell, <ClientRouter />, Google Fonts, Lenis init
├── components/
│   ├── Navbar.astro
│   ├── Hero.astro
│   ├── Work.astro
│   ├── Capabilities.astro
│   ├── About.astro
│   ├── Journey.astro
│   ├── Contact.astro
│   └── Footer.astro
├── pages/
│   ├── index.astro             # Main portfolio composition
│   └── api/
│       └── contributions.ts    # Migrated GitHub GraphQL endpoint (prerender = false)
└── styles/
    └── global.css              # Tailwind v4 (@import "tailwindcss"; @theme { ... })
```

---

## 5. Animation & Interaction Spec

- **Astro View Transitions:** `<ClientRouter />` in `Layout.astro` for smooth transitions and persistent state.
- **Smooth Scroll:** `Lenis` (`lerp: 0.085`, `smoothWheel: true`) initialized on load and `astro:page-load`, disabled when `prefers-reduced-motion: reduce`.
- **Scroll & Hero Choreography (GSAP + ScrollTrigger _or_ Vanilla `motion`):**
  - Staggered hero entrance (`badge` → `eyebrow` → `h1` → `subtitle` → `actions`, `60ms` stagger, `cubic-bezier(0.22, 1, 0.36, 1)`).
  - Slow `12s` infinite alternate ambient drift on the orange-red hero glow.
  - Scroll-triggered section & bento card reveals (`once: true`).
- **Micro-Interactions:**
  - Project cards: `translateY(-4px)` lift, border shift to `rgba(249, 87, 32, 0.38)`, `"View Work ↗"` arrow shift `(3px, -3px)`.
  - Tech pills: `#F95720` border & `rgba(249, 87, 32, 0.12)` background on hover.
  - CTA buttons: `scale(1.02)` + soft orange glow on hover; `scale(0.98)` on `:active`.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables Lenis, freezes ambient glow, and renders all reveals immediately at full opacity.

---

## 6. Responsive Breakpoints

- **Desktop (`>= 1024px`):** `1180px` max-width; Work split `1.25fr 1fr`; Capabilities `3-col`; About+GitHub `1fr 1.35fr`; Journey `3-col`.
- **Tablet (`768px – 1023px`):** Work `1fr 1fr`; Capabilities `2-col`; About+GitHub `1-col`; compact floating nav.
- **Mobile (`< 768px`):** All grids collapse to `1-col`; floating nav keeps key links + `Let's Chat` CTA; GitHub chart wrapped in `overflow-x: auto`.

---

## 7. Open Decisions Before Building

1. **Project Location:** Replace the current Next.js files in `/home/asmitbiswas/Desktop/protfoliio/portfolio` with Astro, or scaffold in a subfolder?
2. **Animation Library:** **GSAP + ScrollTrigger + Lenis** or **Vanilla `motion` + Lenis**?
3. **Deployment Target (for `/api/contributions`):** **Vercel**, **Node**, or **Static** (build-time fetch)?
4. **Optional Sections & Links:** Include placeholder **Testimonials / Blog** sections or keep focused on real data? Any additional social links (X, LinkedIn, Instagram, Discord) or live/repo URLs for **NEXUS** and **DevVault**?
