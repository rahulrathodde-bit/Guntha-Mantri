import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Route, Building, FileText, CheckCircle2, Clock, MinusCircle, FileQuestion, Download, PlayCircle } from "lucide-react";
import { getAllProperties, getProperty, statusLabel, landUseLabel, propertiesForLocation } from "@/content/properties";
import { locationByKey } from "@/content/locations";
import { categoryBySlug } from "@/content/categories";
import { buildMetadata } from "@/lib/seo";
import { listingSchema } from "@/lib/schema";
import { formatArea, areaEquivalents, formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Gallery } from "@/components/property/Gallery";
import { PriceCta } from "@/components/property/PropertyCard";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { DemoBadge, DemoNotice } from "@/components/ui/DemoBadge";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { ButtonLink } from "@/components/ui/Button";
import { site, whatsappLink } from "@/content/site";
import type { DocItem } from "@/lib/types";

export function generateStaticParams() {
  return getAllProperties().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) return {};
  const loc = locationByKey(p.location);
  return buildMetadata({
    title: `${p.title}${p.isDemo ? " (Demo)" : ""} | ${loc?.nav ?? ""} | Guntha Mantri`,
    description: p.summary.slice(0, 158),
    path: `/properties/${p.slug}`,
    image: p.images[0]?.src,
    noindex: p.isDemo,
  });
}

const docIcon: Record<DocItem["status"], [typeof CheckCircle2, string, string]> = {
  verified: [CheckCircle2, "Verified", "text-emerald-700"],
  "available-on-request": [FileText, "Available on request", "text-navy"],
  pending: [Clock, "Pending", "text-gold-700"],
  "not-applicable": [MinusCircle, "Not applicable", "text-muted"],
};

export default async function PropertyPage({ params }: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) notFound();
  const loc = locationByKey(p.location);
  const related = propertiesForLocation(p.location).filter((x) => x.id !== p.id).slice(0, 3);
  const others = related.length ? related : getAllProperties().filter((x) => x.id !== p.id).slice(0, 3);
  const wa = whatsappLink(`Hello Guntha Mantri, I'm interested in "${p.title}" (Ref ${p.id}). Please share details.`);
  const closed = p.status === "sold" || p.status === "under-offer";
  const brochure = p.brochureUrl || site.brochureUrl;

  const facts: [string, string][] = [
    ["Location", `${p.locality}`],
    ["Land use", landUseLabel[p.landUse]],
    ["Categories", p.categories.map((c) => categoryBySlug(c)?.name).filter(Boolean).join(", ")],
    ["Total land area", `${formatArea(p.totalArea)} (${areaEquivalents(p.totalArea)})`],
    ["Available area", p.availableArea ? `${formatArea(p.availableArea)} (${areaEquivalents(p.availableArea)})` : "On request"],
    ["Availability", statusLabel[p.status]],
    ["Listed", formatDate(p.listedAt)],
    ["Reference", p.id],
  ];

  return (
    <>
      <JsonLd data={listingSchema(p)} />
      <div className="bg-navy pt-28 pb-10 text-warm">
        <div className="container-lux">
          <Breadcrumbs items={[{ name: "Land Opportunities", path: "/properties" }, ...(loc ? [{ name: loc.nav, path: `/locations/${loc.slug}` }] : []), { name: p.title, path: `/properties/${p.slug}` }]} />
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-navy">{statusLabel[p.status]}</span>
            {p.isDemo && <DemoBadge />}
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-warm sm:text-5xl">{p.title}</h1>
          <p className="mt-4 flex items-center gap-2 text-white/70"><MapPin className="h-4 w-4 text-gold" aria-hidden />{p.locality}</p>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="container-lux grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {p.isDemo && <div className="mb-8"><DemoNotice /></div>}
            <Gallery images={p.images} title={p.title} />

            <div className="mt-12">
              <h2 className="font-display text-3xl">Overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{p.summary}</p>
              <div className="prose-lux mt-6">{p.description.map((d) => <p key={d}>{d}</p>)}</div>
            </div>

            <dl className="mt-10 grid grid-cols-1 border-t border-soft sm:grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 border-b border-soft py-4 sm:pr-6">
                  <dt className="label">{k}</dt>
                  <dd className="font-medium text-navy">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="flex items-center gap-3 font-display text-2xl"><Route className="h-5 w-5 text-gold-700" aria-hidden />Access road</h2>
                <p className="mt-3 leading-relaxed text-muted">{p.accessRoad}</p>
              </div>
              <div>
                <h2 className="flex items-center gap-3 font-display text-2xl"><Building className="h-5 w-5 text-gold-700" aria-hidden />Nearby infrastructure</h2>
                <ul className="mt-3 space-y-2 text-muted">{p.nearbyInfrastructure.map((n) => <li key={n} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{n}</li>)}</ul>
              </div>
            </div>

            {p.droneVideoId ? (
              <div className="mt-14">
                <h2 className="font-display text-2xl">Drone footage</h2>
                <div className="relative mt-4 aspect-video bg-navy">
                  <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${p.droneVideoId}`} title={`Drone footage of ${p.title}`} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
              </div>
            ) : (
              <div className="mt-14 flex items-center gap-4 border border-dashed border-navy/20 p-6 text-sm text-muted">
                <PlayCircle className="h-8 w-8 shrink-0 text-gold-700" aria-hidden strokeWidth={1.3} />
                Drone footage for this parcel will be added after the site survey. Ask us for recent photos.
              </div>
            )}

            {/* Legal & documentation – separated from marketing copy */}
            <section aria-labelledby="legal" className="mt-14 border-t-4 border-navy bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <p className="label">Property documentation</p>
              <h2 id="legal" className="mt-2 font-display text-2xl">Legal &amp; planning information</h2>
              <p className="mt-2 text-sm text-muted">This section is factual property information, kept separate from the marketing description above. Verify every item with original documents and independent legal advice.</p>
              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                {[
                  ["Land-use classification", p.landUseClassification],
                  ["Applicable planning authority", p.planningAuthority],
                  ["Survey / Gat numbers", p.surveyNumbers || "Shared after enquiry"],
                  ["Ownership & our role", p.ownershipDisclosure],
                  ["Approvals", p.approvals],
                  ["Registration", p.registration || "Not applicable / none claimed"],
                ].map(([k, v]) => (
                  <div key={k}><dt className="label">{k}</dt><dd className="mt-1 text-sm text-navy">{v}</dd></div>
                ))}
              </dl>
              <h3 className="mt-8 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-navy">Document status</h3>
              {p.documentation.length ? (
                <ul className="mt-3 divide-y divide-soft border-y border-soft">
                  {p.documentation.map((d) => {
                    const [Icon, label, tone] = docIcon[d.status];
                    return (
                      <li key={d.name} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                        <span className="text-navy">{d.name}</span>
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${tone}`}><Icon className="h-4 w-4" aria-hidden />{label}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 flex items-center gap-2 text-sm text-muted"><FileQuestion className="h-4 w-4" aria-hidden />No documents listed.</p>
              )}
              <p className="mt-5 text-xs text-muted">See our <Link href="/buyers-guide/land-due-diligence-checklist" className="underline decoration-gold underline-offset-2">due-diligence checklist</Link> for what to verify.</p>
            </section>

            {p.coordinates && (
              <div className="mt-14">
                <h2 className="font-display text-2xl">Location</h2>
                <div className="mt-4"><MapEmbed lat={p.coordinates.lat} lng={p.coordinates.lng} zoom={13} label={p.locality} approximate={p.coordinates.approximate} /></div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <p className="label">Price</p>
                <p className="mt-2 font-display text-2xl text-navy">Shared on request</p>
                <p className="mt-2 text-sm text-muted">Ask us for the current price, documents and availability for this land.</p>
                <div className="mt-5"><PriceCta p={p} large /></div>
                <div className="mt-6 grid gap-2">
                  <EnquiryButton formType="site-visit" propertyId={p.id} propertyTitle={p.title}>Schedule Site Visit</EnquiryButton>
                  {wa && <ButtonLink href={wa} variant="outline-dark">WhatsApp about this land</ButtonLink>}
                  {brochure ? (
                    <ButtonLink href={brochure} variant="ghost"><Download className="h-4 w-4" aria-hidden />Download brochure</ButtonLink>
                  ) : (
                    <EnquiryButton variant="ghost" formType="brochure" propertyId={p.id} propertyTitle={p.title}><Download className="h-4 w-4" aria-hidden />Request brochure</EnquiryButton>
                  )}
                </div>
              </div>
              <div className="bg-navy p-6 text-warm sm:p-8">
                <p className="eyebrow eyebrow-light">{closed ? "Ask for similar land" : "Enquire about this land"}</p>
                <div className="mt-6"><EnquiryForm tone="light" compact formType="property" propertyId={p.id} propertyTitle={p.title} submitLabel={closed ? "Find similar land" : "Send enquiry"} /></div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-soft/60 py-20">
        <div className="container-lux">
          <h2 className="h-section">{related.length ? `More opportunities in ${loc?.nav}` : "More opportunities"}</h2>
          <div className="mt-10"><PropertyGrid properties={others} /></div>
          {loc && <p className="mt-8 text-sm"><Link href={`/locations/${loc.slug}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">Read our guide to {loc.h1.toLowerCase()}</Link></p>}
        </div>
      </section>
    </>
  );
}
