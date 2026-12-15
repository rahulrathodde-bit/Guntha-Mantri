# Guntha Mantri – Website (Next.js)

Premium land-investment website for **Guntha Mantri**, focused on Mumbai 3.0 (KSC New Town region) and Navi Mumbai.

- **Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Lucide icons · Zod
- **Pages:** 69 statically generated routes + 1 API route
- **Docs:** [`docs/`](docs) – research, brand, SEO, testing report, missing business information

> **Honesty rules built into the code.** Contact details are placeholders until supplied. All 8 listings are
> clearly-labelled **demonstration records** (badge on every card, notice on every detail page, `noindex`,
> excluded from the sitemap and from listing schema). No testimonials, returns, approvals, RERA numbers or
> ratings are invented anywhere.

---

## 1. Run locally

```bash
npm install
cp .env.example .env.local      # fill in what you have; everything is optional
npm run dev                      # http://localhost:3000
npm run build && npm start       # production build
```

Node 20.9+ (tested on Node 22).

## 2. Project structure

```
src/
  app/                       routes (App Router)
    page.tsx                 Home (15 sections)
    about/                   About Guntha Mantri
    properties/              Explore Land Opportunities (filters + sort) and [slug] detail pages
    mumbai-3-0/              Mumbai 3.0 investment & location guide
    navi-mumbai/             Navi Mumbai guide
    locations/               Location index and 10 [slug] SEO landing pages
    land-categories/         7 categories with legal considerations
    buyers-guide/            Resource centre + 12 [slug] guides (with guntha converter)
    blog/                    Insights: index, [slug] articles, category/[slug]
    contact/                 Enquiry page
    privacy-policy/ terms/ disclaimer/
    api/enquiry/route.ts     Lead endpoint (validation, spam protection, delivery)
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg apple-icon.png
  components/
    layout/                  Header (mega-responsive nav), Footer, FloatingActions (WhatsApp + mobile bar), Analytics
    forms/                   EnquiryForm, EnquiryModal (one dialog for every CTA), EnquiryButton
    property/                PropertyCard, PropertyGrid, PropertyExplorer (filters), Gallery
    home/                    HeroSlides
    content/                 ArticleBody (TOC, related), PostCard, CategoryNav, LegalPage
    ui/                      Logo, Breadcrumbs (+schema), Faq (+schema), MapEmbed, RegionDiagram, Reveal, RichText…
    tools/                   GunthaConverter
  content/                   ← all editable content lives here
    site.ts                  business config (reads env vars), navigation
    properties.json          listings (the property "database")
    properties.ts            data access helpers (swap to Supabase/CMS here)
    locations.ts             10 location pages (unique copy, FAQs, map coords)
    categories.ts guides.ts blog.ts faqs.ts team.ts
  lib/                       seo.ts, schema.ts (JSON-LD), format.ts (₹/guntha/acre), lead-schema.ts, leads.ts, analytics.ts
public/
  brand/                     logo-main/light/dark (.svg outlined + .png), mark.svg, favicon.svg, icon-512.png
  img/photos/                4K licensed photos (see docs/IMAGE-CREDITS.md)
docs/                        research, brand, SEO, testing, missing info, supabase.sql
```

## 3. Updating content without touching page code

| To change… | Edit |
|---|---|
| Phone, WhatsApp, email, address, hours, socials, business role | Environment variables (see `.env.example`) – no code change |
| Add / edit / remove a property | `src/content/properties.json` (one object per parcel; schema in `src/lib/types.ts`) |
| Hide all demo listings at launch | `NEXT_PUBLIC_SHOW_DEMO_LISTINGS=false` (or delete the records) |
| Property photos | Put files in `public/img/properties/<slug>/…` and reference them in `images` (set `isRepresentative: false` for real photos of that parcel) |
| Drone video | `droneVideoId` = YouTube video id |
| Location page text / FAQs | `src/content/locations.ts` |
| Guides, blog posts | `src/content/guides.ts`, `src/content/blog.ts` |
| Leadership & history (hidden until filled) | `src/content/team.ts` |

**Property record essentials:** `isDemo:false` for real listings, `status` (available · limited · under-offer · sold · coming-soon),
`totalArea`/`availableArea` in guntha/acre/sqft (auto-converted), `price` (`onRequest` or `total`/`perGuntha`/`perSqft`),
`ownershipDisclosure`, `landUseClassification`, `planningAuthority`, `approvals` and `documentation[]` with a status per document.
Real listings automatically get `RealEstateListing` schema (with `Offer` only when a price is supplied), are indexed and appear in the sitemap.

**Moving to a database later:** every page reads listings through `src/content/properties.ts`. Replace `getAllProperties()`
with a Supabase (or Sanity/Strapi) query and add `"use cache"` + `cacheLife("hours")`; nothing else changes.

## 4. Lead generation

Entry points: floating WhatsApp button, sticky mobile Call · WhatsApp · Site Visit bar, header "Site Visit", Book a Site Visit
dialog, Request a Callback, Download Brochure, property-card Enquire / Site visit buttons, property-page enquiry form,
location-page forms, home and contact forms.

Every submission carries `formType`, `sourcePage`, `propertyId`, `propertyTitle` and UTM parameters (persisted per session).

`POST /api/enquiry`:
1. Same-origin check and 20 KB body limit
2. Honeypot field + minimum fill time (bots get a fake success, nothing is delivered)
3. Rate limit: 5 per IP per 10 minutes (in-memory; add Vercel Firewall / Upstash for a global limit)
4. Zod validation (shared with the client), Indian mobile regex `^(?:\+?91|0)?[6-9]\d{9}$`, consent required
5. Optional Cloudflare Turnstile (`TURNSTILE_SECRET_KEY`)
6. Delivery fan-out to whichever is configured: **Supabase** table, **email** (Resend), **webhook** (any CRM, Zapier, Make, n8n,
   Google Sheets via Apps Script, WhatsApp Business API middleware)

If nothing is configured the API answers `mode: "unconfigured"` and the form says plainly that the enquiry was not delivered.
**No integration is live until you add its credentials.**

Analytics: set `NEXT_PUBLIC_GTM_ID` (preferred) or `NEXT_PUBLIC_GA_ID`. Events pushed to `dataLayer`: `generate_lead`,
`cta_click`, `whatsapp_click`, `phone_click` (with `form_type`, `property_id`, `source_page`).

## 5. Deploy

**Vercel (recommended)**
1. Push this folder to a private GitHub repo.
2. vercel.com → Add New → Project → import the repo (framework auto-detected: Next.js).
3. Add environment variables from `.env.example` (Production + Preview). For Preview set `NEXT_PUBLIC_NOINDEX=true`.
4. Deploy. Add your domain under Settings → Domains, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
5. Submit `https://<domain>/sitemap.xml` in Google Search Console.

**Any Node host (Hostinger Node.js, Render, a VPS):** `npm ci && npm run build && npm start` (port via `PORT`).

**Static design preview only:** `./scripts-build-preview.sh` builds an API-less static copy into `out-build/` with forms in demo mode.
Not for production (no lead delivery, no sitemap/robots).

## Technical notes
- **Animation without Framer Motion.** The brief listed Framer Motion. It was removed because its scroll animations hid content until JavaScript ran, which hurts SEO and slow phones. Section reveals now use a small IntersectionObserver component (`src/components/ui/Reveal.tsx`) and CSS: pages are fully visible without JavaScript, and only below-the-fold sections fade in. Framer Motion can be added back later for specific interactions if wanted.
- **Static preview build.** `scripts-build-preview.sh` makes a static export (no API, forms simulated) for quick sharing. The real site should be deployed as a normal Next.js app so the enquiry API works.
- More docs: `docs/SEO.md`, `docs/TESTING.md`, `docs/MISSING-INFORMATION.md`, `docs/BRAND.md`, `docs/supabase.sql`.

## 6. Before launch checklist

See [`docs/MISSING-INFORMATION.md`](docs/MISSING-INFORMATION.md). In short: contact details, legal entity, business role,
real listings + documents, licensed photography/drone footage, lead destination credentials, GA4/GTM, legal review of
Privacy/Terms/Disclaimer and of the buyer's guides, then `NEXT_PUBLIC_SHOW_DEMO_LISTINGS=false`.
