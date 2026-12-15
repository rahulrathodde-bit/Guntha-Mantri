import { Suspense } from "react";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { PropertyExplorer } from "@/components/property/PropertyExplorer";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { getAllProperties } from "@/content/properties";
import { locations } from "@/content/locations";
import { categories } from "@/content/categories";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Land for Sale in Mumbai 3.0 & Navi Mumbai | Explore Opportunities | Guntha Mantri",
  description:
    "Search land in Panvel, Uran, Pen, Ulwe, Dronagiri, the airport region, KSC New Town and NAINA. Filter by location, budget, size, category and status.",
  path: "/properties",
});

export default function PropertiesPage() {
  const properties = getAllProperties();
  const hasDemo = properties.some((p) => p.isDemo);
  const locationOptions = [{ value: "", label: "All locations" }, ...locations.map((l) => ({ value: l.key, label: l.nav }))];
  const categoryOptions = [{ value: "", label: "All categories" }, ...categories.map((c) => ({ value: c.slug, label: c.name }))];
  const locationNames = Object.fromEntries(locations.map((l) => [l.key, l.nav]));

  return (
    <>
      <PageHero
        crumbs={[{ name: "Land Opportunities", path: "/properties" }]}
        eyebrow="Explore land opportunities"
        title="Land opportunities across Mumbai 3.0 & Navi Mumbai"
        lede="Search by location, budget, size and category. Every listing shows its classification, planning authority and the status of its documents."
        image="/img/photos/navi-mumbai-nerul.jpg"
      />
      <section className="py-14 sm:py-20">
        <div className="container-lux">
          {hasDemo && (
            <div role="note" className="mb-10 border-l-4 border-[#7a2e1f] bg-white p-5 text-sm leading-relaxed text-[#5c2318] shadow-[var(--shadow-card)]">
              <strong>Preview notice:</strong> the listings below are <strong>demonstration records</strong> that show how real opportunities
              will be presented. They are not available inventory, their figures are illustrative, and they are hidden from search engines.
              {site.showDemoListings ? " They will be replaced with verified listings before launch." : ""}
            </div>
          )}
          <Suspense fallback={<PropertyGrid properties={properties} />}>
            <PropertyExplorer properties={properties} locationOptions={locationOptions} categoryOptions={categoryOptions} locationNames={locationNames} />
          </Suspense>
          <div className="mt-20 grid gap-8 border-t border-soft pt-14 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl">Looking for something specific?</h2>
              <p className="mt-3 text-muted">Large parcels and off-market opportunities are often shared privately with qualified buyers.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <EnquiryButton formType="enquiry">Share my requirement</EnquiryButton>
              <EnquiryButton variant="outline-dark" formType="callback">Request a callback</EnquiryButton>
            </div>
          </div>
          <nav aria-label="Browse by location" className="mt-14">
            <h2 className="label">Browse by location</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {locations.map((l) => (
                <li key={l.slug}><Link href={`/locations/${l.slug}`} className="inline-block border border-navy/15 px-4 py-2 text-sm text-navy transition-colors hover:border-gold hover:bg-gold/10">{l.h1}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
