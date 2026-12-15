# SEO implementation summary

## Per-page basics
- Every route sets a unique `title` and `description` (under 160 characters) through `buildMetadata()` in `src/lib/seo.ts`.
- Exactly one `<h1>` per page (checked automatically on 20 pages at 9 widths).
- A canonical URL built from `NEXT_PUBLIC_SITE_URL`, Open Graph and Twitter cards. A generated 1200x630 OG image (`src/app/opengraph-image.tsx`) is used where a page has no photo of its own.
- Breadcrumbs, both visible and as `BreadcrumbList` JSON-LD, on every page below the home page.
- `NEXT_PUBLIC_NOINDEX=true` puts `noindex` on the whole site (for staging).

## Crawl files
- `sitemap.xml` (`src/app/sitemap.ts`) lists every static page, location, category, guide, blog post and blog category. **Demo listings are left out on purpose**, so they never appear as real inventory in search.
- `robots.txt` (`src/app/robots.ts`) blocks `/api/`, points to the sitemap and blocks everything when noindex is on.
- `manifest.webmanifest` and icons.
- Old WordPress-style URLs are 301-redirected in `next.config.ts` (`/property/*`, `/about-us`, `/contact-us`, `/mumbai-3`, `/third-mumbai`, `/guides/*`).

## Structured data (`src/lib/schema.ts`)
| Schema | Where | Note |
|---|---|---|
| Organization + RealEstateAgent | site-wide | Emits only fields that are set in env vars. No ratings, reviews or invented address. |
| WebSite | home | |
| BreadcrumbList | all inner pages | |
| FAQPage | home, locations, Mumbai 3.0, Navi Mumbai, guides | Generated from the same FAQ data that is shown on the page |
| Article | buyer's guide and blog posts | Author is "Guntha Mantri Research Desk" until real authors are confirmed |
| RealEstateListing + Offer | property pages | **Only for real listings.** Demo records emit no listing schema. Offer is added only when a total price exists. |

## Keyword to page map
| Search intent | Page |
|---|---|
| land investment Mumbai 3.0, KSC New Town, Third Mumbai | `/mumbai-3-0`, `/locations/land-opportunities-in-ksc-new-town` |
| land in Navi Mumbai | `/navi-mumbai` |
| land for sale in Panvel / Uran / Pen / Dronagiri / Ulwe / Chirner / Chirle | `/locations/land-for-sale-in-<place>` |
| land near Navi Mumbai airport | `/locations/land-near-navi-mumbai-international-airport` |
| NAINA plots | `/locations/land-opportunities-in-naina` |
| NA plots, agricultural land, farmland, commercial land, industrial land, plotted development, land banking | `/land-categories#<category>` |
| 7/12 extract, NA conversion, title search, guntha to sq ft | `/buyers-guide/<topic>` and the guntha converter on the home page |
| land for sale listings | `/properties` and `/properties/<seo-slug>` |

## Internal linking
- Hub and spoke: the Mumbai 3.0 and Navi Mumbai hubs link to their 5 locations each; every location links back to its hub, to 3 nearby locations, to related guides and to listings in that place.
- Guides and blog posts link to related guides, locations and the enquiry form.
- The footer links every location, category and the main guides.

## Still to do once live
- Set `NEXT_PUBLIC_SITE_URL` to the real domain, then submit the sitemap in Google Search Console.
- Add a Google Business Profile with the real office address, and add `sameAs` social links once confirmed.
- Replace the representative photos with real photos of each listed parcel and location (with descriptive alt text).
