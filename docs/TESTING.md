# Testing report (14 Dec 2026)

## Build and types
- `npx next typegen && npx tsc --noEmit`: no errors.
- `npx next build` (Next.js 16.5, Turbopack): passed. 69 static pages plus the dynamic `/api/enquiry` route.

## Layout, responsive and accessibility checks (Playwright, Chromium)
20 pages (home, about, properties, 2 property pages, Mumbai 3.0, Navi Mumbai, 4 locations, categories, guide index and a guide, blog index, a post and a category, contact, legal, 404) at **360, 375, 390, 430, 768, 1024, 1366, 1440 and 1920px**.

| Check | Result |
|---|---|
| Horizontal overflow | None at any width (a 4px overflow at 360px from the map button was found and fixed) |
| Exactly one H1 | Pass on every page |
| Images without alt text | None |
| Console errors | None, apart from the expected 404 on the not-found test URL |
| Title and canonical present and unique | Pass |
| Meta description length | All under 160 characters (6 long ones were shortened) |
| Content visible without JavaScript | Pass (reveal animation only hides below-the-fold content after the page has loaded) |

Issues found and fixed during testing: desktop menu wrapping at 1440px, header "Site Visit" button showing on mobile, mobile menu not clickable (header blur effect trapped the fixed panel), card labels overlapping the "Illustration" tag, hero label letter-spacing on small phones.

## Lead form and API (`/api/enquiry`)
| Case | Expected | Result |
|---|---|---|
| Valid enquiry, nothing configured | 200, `mode: "unconfigured"`, form shows an honest note | Pass |
| Invalid fields | 422 with field errors; all 4 client errors shown | Pass |
| Honeypot filled | Silent fake 200, nothing delivered | Pass |
| Sent faster than 2.5s | Silent fake 200 | Pass |
| Cross-origin POST | 403 | Pass |
| 6th post in 10 minutes from one IP | 429 | Pass |
| GET | 405 | Pass |
| Webhook delivery (local test receiver) | Payload includes form type, source page, property ID and title, UTM values, mobile as +91XXXXXXXXXX | Pass |

## Interaction checks
- Enquiry modal opens from property page buttons and pre-fills the property.
- Filters on Explore Land Opportunities (location, category, status, budget, area) update results and the URL; sorting by price, area and location works; empty state shows.
- Mobile menu opens, navigates and closes.
- Floating WhatsApp and the mobile call bar fall back to the enquiry form when no number is configured.

## Not tested yet (needs real setup)
- Delivery to real Supabase, Resend email and a CRM webhook (needs credentials).
- Turnstile with real keys, GA4/GTM events in a real property.
- Lighthouse on the production host and real devices (Safari iOS, Samsung Internet).
