# Update — April 14, 2026

## Nigeria Payment Links

Updated payment links for all three Nigeria pricing plans:

| Plan    | New Payment Link |
|---------|-----------------|
| Starter | `https://link.nextaflow.net/payment-link/69ddfda8557558e89e51f8a4` |
| Growth  | `https://link.nextaflow.net/payment-link/69ddfe11557558e89e51f8b4` |
| Pro     | `https://link.nextaflow.net/payment-link/69ddfe8380425dc02fbc7d11` |

- Added a separate `paymentLinkNGN` field to each plan in `utils/constant.ts` so Nigeria and USD payment links are independent
- Restored the original USD payment links which had been accidentally overwritten
- Updated `components/ui/pricing.tsx` and `app/pricing/page.tsx` to route Nigeria users to `paymentLinkNGN` and international users to `paymentLink`
- Removed the "Coming Soon" disabled state for Nigeria users — buttons are now active for all regions

## Build Fixes

Resolved 3 build errors that were blocking deployment:

1. **Merge conflicts in `app/pricing/page.tsx`** — two unresolved `<<<<<<< HEAD` conflict markers were left from a previous merge, causing a Turbopack parse failure
2. **Stripe client in `app/api/stripe/checkout/route.ts`** — `new Stripe(...)` was initialised at module level, causing a build-time crash when `STRIPE_SECRET_KEY` is not set; moved inside the request handler
3. **Stripe client in `app/api/stripe/webhook/route.ts`** — same fix as above

All changes committed and pushed to the `develop` branch.

---

# SEO Audit — April 14, 2026

## Summary

The site has minimal SEO infrastructure in place. Compilation and routing work correctly, but nearly all SEO fundamentals are missing. The site is unlikely to rank well or appear with rich results in search engines in its current state.

---

## What Currently Exists

| Item | Status | File |
|------|--------|------|
| Root title tag | Partial — too generic ("NextaFlow") | `app/layout.tsx:21` |
| Root meta description | Partial — truncated, ends with space | `app/layout.tsx:22-23` |
| Favicon | Exists | `app/favicon.ico` |
| Logo image | Exists | `public/images/Nextaflow.png` |
| `next/image` usage | Good — used throughout | All image components |
| Alt text on most images | Good — descriptive | Various components |
| Mobile responsive classes | Good — Tailwind throughout | All components |
| H1 on policy pages | Good | `privacy-policy`, `terms`, `security` |

---

## Critical Gaps

### 1. No Per-Page Metadata (CRITICAL)
Every page — Home, About, Services, Pricing, Contact, and all others — inherits the same generic root title and description. Google sees 10 pages all titled "NextaFlow" with the same description.

**Files affected:** All 10 pages under `app/`

---

### 2. No robots.txt or sitemap.xml (HIGH)
Neither file exists anywhere in the project. Search engines cannot be told which pages to index, which to skip (`/api/`, `/payment/`), or what the crawl priority is. Indexing will be slower and less accurate.

---

### 3. No Open Graph or Twitter Card Tags (HIGH)
When a link to the site is shared on WhatsApp, LinkedIn, Twitter, or Facebook, no preview image, custom title, or description will appear. This significantly reduces click-through from social sharing.

**Missing from `app/layout.tsx`:**
- `openGraph.title`, `openGraph.description`, `openGraph.image`, `openGraph.url`
- `twitter.card`, `twitter.title`, `twitter.image`
- No OG image asset created (should be 1200×630px)

---

### 4. No Structured Data / JSON-LD (HIGH)
Zero structured data found anywhere in the project. This means:
- No rich snippets in Google search results (star ratings, pricing, FAQs)
- No business knowledge panel
- Search engines cannot understand what Nextaflow is, what it offers, or how to contact it

**What should be added:**
- `Organization` schema on every page (name, logo, URL, social links, contact)
- `SoftwareApplication` or `Product` schema on the Pricing page
- `FAQPage` schema if an FAQ section exists or is added

---

### 5. Missing H1 on Key Pages (MEDIUM)
5 of the 10 pages have no `<h1>` tag. Every page should have exactly one h1 that describes the page topic. Currently most pages start with an h2.

| Page | H1 Present |
|------|-----------|
| Home | No |
| About | No |
| Services | No |
| Pricing | No |
| Contact | No |
| Privacy Policy | Yes |
| Terms of Service | Yes |
| Security Policy | Yes |

---

### 6. Duplicate Alt Text on Avatar Images (MEDIUM)
In `components/avatarGroup.tsx` all 6 avatar images use `alt="avatar1"`. Duplicate alt text is flagged by accessibility and SEO audits.

---

### 7. Empty `next.config.ts` (LOW)
No headers, redirects, or image optimisation config defined. Missing opportunity to set security headers and control caching behaviour.

---

## Recommended Actions (Priority Order)

### Tier 1 — Do First
1. **`app/robots.ts`** — create a robots file to allow all pages and block `/api/` and `/payment/` from indexing
2. **`app/sitemap.ts`** — generate an XML sitemap listing all public pages with their URLs
3. **Per-page `metadata` exports** — add a unique title and description to every page file; this alone is the single biggest ranking improvement available
4. **Open Graph tags in `app/layout.tsx`** — add `openGraph` and `twitter` blocks with a dedicated 1200×630 social image

### Tier 2 — Do This Month
5. **Organization JSON-LD schema** — add to `app/layout.tsx` so every page carries business information
6. **Fix heading hierarchy** — add one descriptive `<h1>` to Home, About, Services, Pricing, and Contact pages
7. **Fix avatar alt text** — give each image in `components/avatarGroup.tsx` a unique alt value
8. **SoftwareApplication or Pricing schema** — add to `app/pricing/page.tsx` for rich pricing snippets

### Tier 3 — Enhancement
9. Configure `next.config.ts` with security headers (`X-Frame-Options`, `X-Content-Type-Options`)
10. Add Google Analytics or similar for search performance tracking
11. Add breadcrumb schema to Services and Pricing pages
12. Consider hreflang tags if international targeting (Nigeria vs global) becomes explicit
