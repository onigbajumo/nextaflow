# Nextaflow Website Revamp — Nexux-Inspired Dark Agentic Theme

## Overview

A full visual revamp of the Nextaflow marketing site, shifting from the current dark-green `#0f1b19` palette to the deep space black (`#03030b`) aesthetic of the Nexux theme — dark, agentic, speed-light backgrounds, electric purple/cyan accents, and minimal gradients. The revamp preserves all functional logic (payment flow, pricing, Nigeria detection, contact form, Stripe integration) while completely overhauling the visual layer.

---

## User Review Required

> [!IMPORTANT]
> The current primary brand color is **lime-green `#d4fe13`**. The Nexux theme uses **electric purple/indigo**. Since `#6366f1` (indigo) is already used as an accent throughout the existing code, I propose:
> - **Keep `#d4fe13`** as the CTA/primary accent (it's distinctive and already on buttons, badges, icons)
> - **Shift the background to deep space black `#03030b`**
> - **Use `#6366f1` as secondary accent** (headlines, borders, glows)
> - This creates a dark space look with a neon green "spark" for CTAs — very agentic.
>
> **Please confirm if you want to keep lime-green OR switch fully to purple/cyan.**

> [!IMPORTANT]
> The PDF in `/material/Nextaflow_Website_Revamp_Strategy.pdf` likely contains content/copy updates. Since I cannot read PDFs directly, I will copy the structure from existing components. **Please share any specific copy changes from the PDF.**

> [!WARNING]
> The material JPEG images (`Dashboard overview UI.jpeg`, `CRM Sales Pipeline UI.jpeg`, etc.) are product screenshots. The plan includes using them as UI mockup images in the hero/features sections to replace or supplement the current `/images/sales2.png` and `/images/crm*.png` files. Confirm if that's desired.

---

## Design System Changes

### Color Palette
| Token | Current | New |
|-------|---------|-----|
| `--bg-primary` | `#0f1b19` (dark green) | `#03030b` (deep space black) |
| `--bg-secondary` | implicit | `#070714` (slightly lifted) |
| `--primary` (CTA) | `#d4fe13` (lime) | `#d4fe13` (kept — distinctive) |
| `--accent` | `#6366f1` (indigo) | `#6366f1` (indigo, more prominent) |
| `--accent-glow` | none | `rgba(99,102,241,0.15)` |
| `--tertiary` (text) | `#f3f4f6` | `#f1f5f9` (same) |
| `--muted` | `#a0a0a0` | `#8b8fa8` |

### Typography
- Add **Sora** (Google Font) for headings — same font as Nexux
- Keep **Inter** for body text
- Larger, bolder heading weights (700–800)

### Signature Visual Elements (Nexux-inspired)
1. **Speed Light / Fiber Optic SVG** — animated flowing streaks via CSS `@keyframes` or a Canvas component. Will be generated as a reusable `<SpeedLights />` component
2. **Perspective Cyber Grid** — CSS perspective grid for footer background (exact Nexux footer style)
3. **Radial Glows** — soft `radial-gradient` orbs placed absolutely behind hero, CTA, and footer sections
4. **Glassmorphism Cards** — `backdrop-blur + border border-white/10 + bg-white/5` for all cards
5. **Floating badge glow** — pill badges with a subtle inner glow pulse

---

## Proposed Changes

### 1. Design Foundation

---

#### [MODIFY] [globals.css](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/app/globals.css)
- Change `background-color` from `#0f1b19` → `#03030b`
- Add CSS custom properties: `--accent-glow`, `--bg-secondary`, `--muted`
- Add `@import` for Sora font
- Add `@keyframes` for: `speed-light`, `glow-pulse`, `grid-fade-in`, `float`
- Add reusable utility classes: `.glow-text`, `.glow-border`, `.cyber-grid`

#### [NEW] [SpeedLights.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/SpeedLights.tsx)
A Canvas/SVG-based component that draws animated speed-light streaks — curved, glowing fiber-optic ribbons in indigo and lime. Accepts `color`, `count`, and `opacity` props. Used in the hero and footer.

#### [MODIFY] [layout.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/app/layout.tsx)
- Add `Sora` font import alongside Inter
- Apply `--font-sora` CSS variable to body

---

### 2. Navbar

---

#### [MODIFY] [navbar.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/navbar.tsx)
- Background: `#03030b` → change from `#0f1b19`
- Add a subtle bottom border glow: `border-b border-white/5`
- Add `backdrop-blur-md` with `bg-[#03030b]/80` for scroll-aware glassmorphism effect
- Active link: keep `bg-[var(--primary)]` pill style but add a `shadow-[0_0_10px_var(--primary)]`
- Mobile menu: same deep space background

---

### 3. Hero Section

---

#### [MODIFY] [hero.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/hero.tsx)
- Full-width section with `<SpeedLights />` as absolute background overlay
- Large Sora heading (text-5xl/6xl, font-bold) with a subtle gradient on "Nextaflow" word: indigo → lime
- Badge: update styling with glow pulse animation
- Replace right-side `sales2.png` with a layered stack of the material UI screenshots (`Dashboard overview UI.jpeg`) with a floating `box-shadow` glow effect
- Add a soft radial purple glow behind the heading text
- Stats bar gets a glassmorphism treatment

---

### 4. About Section

---

#### [MODIFY] [about.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/about.tsx)
- Left content: update heading color to use the indigo gradient
- Right image: replace `crm7.png` with `Another dashboard overview UI.jpeg` from material, wrapped in a glowing border `border border-[#6366f1]/30 shadow-[0_0_40px_rgba(99,102,241,0.2)]`
- Add a floating dot grid decoration behind the image (pure CSS)
- Checklist icons: add subtle glow on `--primary` color

---

### 5. Services Section

---

#### [MODIFY] [services.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/services.tsx)
- Card background: `bg-white/3` → `bg-[#070714] border border-white/8`
- Add hover: `hover:border-[#6366f1]/40 hover:shadow-[0_0_25px_rgba(99,102,241,0.15)]`
- Service images: use the available material JPEGs (Automation Workflow, CRM Sales Pipeline, etc.)
- Add a numbered badge (01, 02...) in the top-left of each card, styled in indigo

---

### 6. Industry / Features Section

---

#### [MODIFY] [industry.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/industry.tsx)
- Replace the white radial glow (looks wrong on dark bg) with an indigo radial glow
- Left image: use `CRMSales Pipeline UI.jpeg` from material
- Industry pill chips: restyle with `bg-[#6366f1]/10 border border-[#6366f1]/20 text-[#f1f5f9]`
- Icons: keep but tint to indigo

---

### 7. Value Comparison Section

---

#### [MODIFY] [valueComparison.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/valueComparison.tsx)
- Table: `border border-white/10 bg-[#070714]` base
- Header row: subtle `bg-white/3`
- Row hover: `hover:bg-[#6366f1]/5`
- Checkmarks use `--primary` (lime) — keep as-is, consistent with brand
- Add a glowing bottom-left badge: "Save $1,500/mo with Nextaflow"

---

### 8. Pricing Section

---

#### [MODIFY] [pricing.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/pricing.tsx)
- **Preserve all payment logic** (Nigeria detection, `paymentLinkNGN`, `paymentLink`, Stripe routing)
- Card redesign: `bg-[#070714] border border-[#6366f1]/30`
- Featured/middle card gets a `bg-[#6366f1]/5` glow treatment and a "Most Popular" badge
- Price number: large Sora font, `text-[var(--primary)]`
- CTA button on cards: use `variant="primary"` (lime) for featured, `variant="outline"` for others
- Checkmark icons: switch to lime `--primary` color

---

### 9. Connect / Done-For-You Section

---

#### [MODIFY] [connect.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/connect.tsx)
- Outer card: `bg-[#070714] border border-white/8`
- Inner right card: `bg-[#6366f1]/5 border border-[#6366f1]/20`
- Badge: flip from `bg-[#415211]` (olive) to `bg-[#6366f1]/15 border-[#6366f1] text-[#6366f1]` — more on-brand for dark space
- Setup price text: keep indigo `text-[#6366f1]`

---

### 10. CTA Section

---

#### [MODIFY] [cta.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/cta.tsx)
- Replace the `yellow.png` background with: a deep space radial gradient + `<SpeedLights />` overlay
- Add large bold Sora text: "Make your Business Grow at Light Speed"
- Add indigo + lime dual CTA buttons
- The overall look should reference the Nexux pre-footer CTA block (large text centered, glowing behind)

---

### 11. Footer (Nexux-exact style)

---

#### [MODIFY] [footer.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/ui/footer.tsx)
This is the centerpiece of the revamp, replicating the Nexux footer exactly:

**Structure:**
```
┌─────────────────────────────────────────────────┐
│  PRE-FOOTER CTA BAND                            │
│  "Ready to Ignite Real Business Growth?"        │
│  [Get Free Trial]  [Get In Touch]               │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  Logo + Mission Statement   │  Contact Info     │
│  (left)                     │  Email / Phone    │
│                              │  Location (right) │
├─────────────────────────────────────────────────┤
│  ← CYBER PERSPECTIVE GRID LINE BACKGROUND →    │
├─────────────────────────────────────────────────┤
│  Nav links (Privacy | Terms | Security)         │
│  Social icons  ·  © 2026 NextaFlow             │
│  Powered by Edoubleone.net                     │
└─────────────────────────────────────────────────┘
```

**Specific implementations:**
- **Cyber grid**: CSS `perspective` transform with `linear-gradient` grid lines glowing in indigo — placed at the very bottom of the footer as a background element
- **Speed lights**: `<SpeedLights />` flows across the footer background
- **Pre-footer band**: dark `#070714` background with indigo border-top glow
- **Social icons**: restyle to `border border-white/15 rounded-full` with hover `border-[#6366f1] text-[#6366f1]`
- **Bottom bar**: `border-t border-white/8` with copyright and policy links

---

### 12. New Reusable Components

---

#### [NEW] [SpeedLights.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/SpeedLights.tsx)
Canvas-based animation: draws 8–12 curved speed-light streaks that drift across the canvas. Each streak is a bezier curve with a glowing gradient (indigo → transparent). Streaks travel at varying speeds, creating depth. Uses `requestAnimationFrame` for 60fps. Accepts `className` for positioning.

#### [NEW] [CyberGrid.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/CyberGrid.tsx)
Pure CSS component rendering a perspective grid — rows of lines converging to a horizon point. Lines glow in `rgba(99,102,241,0.3)`. Used in the footer background.

#### [NEW] [GlowOrb.tsx](file:///c:/Users/user/Desktop/Edoubleone%20Project/nextaflowFrontend/components/GlowOrb.tsx)
Reusable absolutely-positioned radial gradient orb. Props: `color`, `size`, `opacity`, `x`, `y`. Used throughout as background depth elements.

---

### 13. Material Images Integration

Copy material JPEGs to `public/images/material/`:
- `Dashboard overview UI.jpeg` → hero right panel
- `Another dashboard overview UI.jpeg` → about section
- `CRMSales Pipeline UI.jpeg` → industry section left
- `Automation Workflow UI.jpeg` → services card
- `Funnel Builder UI.jpeg` → services card
- `CalendarBooking UI.jpeg` → services card
- `Conversations Inbox UI.jpeg` → connect section

---

## Verification Plan

### Automated
- `npm run build` — confirm no TypeScript errors
- Check all pricing buttons still route correctly (Nigeria vs USD)

### Manual UI Checks
- Cross-browser: Chrome, Edge
- Responsive: 375px mobile, 768px tablet, 1280px+ desktop
- Speed lights animation performance (target 60fps)
- Cyber grid perspective effect renders correctly in footer
- All existing links intact (payment, booking, social, policy pages)

### Visual Acceptance
- Dark background is consistently `#03030b` site-wide (no green leaking through)
- Footer matches Nexux layout and cyber grid style
- Speed lights visible in hero and footer
- Pricing cards maintain Nigeria/USD switching

---

## What's NOT Changing
- All payment links (`paymentLink`, `paymentLinkNGN`)
- Nigeria detection hook (`useIsNigeria`)
- Stripe webhook/checkout API routes
- Contact form logic and email routing
- Booking links
- SEO metadata (will leave for a separate SEO pass per `update.md`)
- Social links in footer
- Legal pages (Privacy, Terms, Security)
