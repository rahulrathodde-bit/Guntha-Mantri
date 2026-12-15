import { site } from "@/content/site";
import { absoluteUrl } from "./seo";
import type { Property } from "./types";
import type { Post, Article } from "@/content/types";
import { toSqft } from "./format";

/** Organization / RealEstateAgent. Only verified fields are emitted — no fake address, rating or reviews. */
export function organizationSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Organization", "RealEstateAgent"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/brand/logo-main.png"),
    image: absoluteUrl("/brand/logo-main.png"),
    description: site.description,
    areaServed: ["Navi Mumbai", "Panvel", "Uran", "Pen", "Raigad district", "Mumbai Metropolitan Region"].map((n) => ({ "@type": "Place", name: n })),
  };
  if (site.legalName) org.legalName = site.legalName;
  if (site.contact.phone) org.telephone = site.contact.phone;
  if (site.contact.email) org.email = site.contact.email;
  if (site.contact.address) org.address = { "@type": "PostalAddress", streetAddress: site.contact.address, addressCountry: "IN" };
  if (sameAs.length) org.sameAs = sameAs;
  return org;
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function articleSchema(a: Article | Post, path: string) {
  const author = "author" in a ? a.author : site.name;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: "published" in a ? a.published : a.updated,
    dateModified: a.updated,
    author: { "@type": "Organization", name: author },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl("/opengraph-image"),
    inLanguage: "en-IN",
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/**
 * RealEstateListing + Offer — only for real (non-demo) listings, and the Offer only
 * when an actual price has been supplied.
 */
export function listingSchema(p: Property) {
  if (p.isDemo) return null;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: p.title,
    description: p.summary,
    url: absoluteUrl(`/properties/${p.slug}`),
    datePosted: p.listedAt,
    image: p.images.filter((i) => !i.isRepresentative).map((i) => absoluteUrl(i.src)),
    about: {
      "@type": "Place",
      name: p.locality,
      ...(p.coordinates && !p.coordinates.approximate
        ? { geo: { "@type": "GeoCoordinates", latitude: p.coordinates.lat, longitude: p.coordinates.lng } }
        : {}),
      additionalProperty: { "@type": "PropertyValue", name: "Land area (sq ft)", value: Math.round(toSqft(p.totalArea)) },
    },
    provider: { "@id": `${site.url}/#organization` },
  };
  if (!p.price.onRequest && p.price.total) {
    data.offers = {
      "@type": "Offer",
      price: p.price.total,
      priceCurrency: "INR",
      availability: p.status === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    };
  }
  return data;
}
