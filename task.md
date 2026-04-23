# Nextaflow Website Revamp Tasks

> [!NOTE]
> This task list combines the dark/agentic **Nexux-inspired design changes** with the explicit word-for-word **revenue-focused copy** from the `Nextaflow_Website_Revamp_Strategy.pdf`.

## Phase 1: Global Design System & Core Components
- [x] Update `app/globals.css`:
  - Set background to deep space black (`#03030b`).
  - Introduce brand cyan (`#00B4D8`) alongside existing lime green and indigo.
  - Update typography variables to include Sora (for headings).
- [x] Create `components/SpeedLights.tsx`: Animated fiber-optic streaks component for hero/footer.
- [x] Create `components/CyberGrid.tsx`: Perspective bottom grid for footer.
- [x] Create `components/GlowOrb.tsx`: Absolute positioned radial gradient depth elements.

## Phase 2: Navigation & Hero
- [x] Update `components/ui/navbar.tsx`:
  - Sticky nav with glassmorphism (`backdrop-blur-md`, `bg-[#03030b]/80`).
  - Right CTA to brand cyan: "Start Free — No Card Needed".
- [x] Update `components/ui/hero.tsx`:
  - Integrate `SpeedLights` and material UI design screenshot.
  - Headline: "Your Business Is Losing Money Right Now — And You Don’t Have Time to Chase It."
  - Add Trust Bar (★★★★★ Trusted by 1,000+ service businesses | ✓ Setup in 24 hours | ✓ No contract).
  - Add 3-column stats row: 500+ Leads, 3x More Bookings, Save Over $1,500/Month.
  - Add Primary ("START FREE — BE LIVE IN 24 HOURS") and Secondary ("Watch a 2-Minute Demo") CTAs.

## Phase 3: Problem & Solution (New Sections)
- [ ] Create `components/ui/problem.tsx` (replaces `about.tsx` narrative):
  - Headline: "Running a Business Shouldn’t Feel Like This."
  - 6-icon grid detailing the exact frustrations (e.g., fractured tools, falling leads, missed calls, money drain).
- [ ] Create `components/ui/solution.tsx`:
  - Headline: "One System. Everything Connected. Revenue on Autopilot."
  - 3-step horizontal flow (A lead finds you -> nurtured automatically -> they book, pay, and come back).

## Phase 4: Features Section (Revenue Focused)
- [ ] Update `components/ui/services.tsx` (Features):
  - Headline: "Every Feature Is Designed to Grow Your Revenue".
  - Implement 8 revenue-tied feature cards (CRM, Marketing Automation, Email, Social Planner, Inbox, Booking, Funnels, SMS/WhatsApp).
  - Include specific revenue outcome badges for each (e.g. "Convert more leads. Lose fewer deals.").

## Phase 5: Social Proof (New Section)
- [ ] Create `components/ui/testimonials.tsx`:
  - Headline: "Real Businesses. Real Results. Real Revenue."
  - Implement 3–5 testimonial cards with real result metrics.
  - Add full-width strip of logos below.

## Phase 6: Savings Section
- [ ] Update `components/ui/valueComparison.tsx`:
  - Headline: "Stop Paying $1,600+ a Month for Tools That Don’t Talk to Each Other."
  - Bold number display: "Save up to $1,583 every month".
  - Refine comparison table with Nextaflow highlighted in brand cyan.

## Phase 7: Industry Section
- [ ] Update `components/ui/industry.tsx`:
  - Headline: "Built for Your Industry. Configured for Your Growth."
  - Interactive grid of industries with hover-reveal use-cases and revenue outcomes (Coaches, Medical, Real Estate, etc.).

## Phase 8: Pricing & Wait-for-You Upsell
- [ ] Update `components/ui/pricing.tsx`:
  - Headline: "Choose How Fast You Want to Grow".
  - Reframed copy for Starter, Growth (Most Popular), and Pro plans.
  - Add Done-For-You (from $500) upsell info directly beneath pricing.
  - **Crucial**: Keep all `paymentLink`, `paymentLinkNGN`, and `useIsNigeria` hook logic intact.

## Phase 9: Final Call-To-Action Block
- [ ] Update `components/ui/cta.tsx`:
  - High-contrast dark blue background (`#1E3A5F`).
  - Headline: "Every Day Without Nextaflow Is Revenue You’re Not Collecting."
  - 3-point reassurance list and dual CTAs ("START MY FREE TRIAL" / "Book a Free Demo First").

## Phase 10: Footer
- [ ] Update `components/ui/footer.tsx`:
  - Implement Nexux-exact layout: Pre-footer CTA band, Logo + Mission, standard links.
  - Background features `CyberGrid` and `SpeedLights` components.
