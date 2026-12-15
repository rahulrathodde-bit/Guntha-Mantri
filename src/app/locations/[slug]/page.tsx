import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { locations, locationBySlug, locationByKey } from "@/content/locations";
import { propertiesForLocation } from "@/content/properties";
import { guideBySlug } from "@/content/guides";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/ui/Faq";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const l = locationBySlug(slug);
  if (!l) return {};
  return buildMetadata({ title: l.seoTitle, description: l.metaDescription, path: `/locations/${l.slug}` });
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const l = locationBySlug(slug);
  if (!l) notFound();
  const props = propertiesForLocation(l.key);
  const hubName = l.hub === "mumbai-3-0" ? "Mumbai 3.0" : "Navi Mumbai";
  const optionName = { nmia: "Near Navi Mumbai Airport", ksc: "Mumbai 3.0 / KSC New Town" }[l.key as string] ?? l.nav;

  return (
    <>
      <PageHero
        crumbs={[{ name: hubName, path: `/${l.hub}` }, { name: l.nav, path: `/locations/${l.slug}` }]}
        eyebrow={`${hubName} · ${l.nav}`}
        title={l.h1}
        lede={l.tagline}
        image={l.image}
        imageAlt={l.imageAlt}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#listings">View opportunities</ButtonLink>
          <EnquiryButton variant="outline-light" formType="site-visit" title={`Schedule a site visit in ${l.nav}`}>Schedule a Site Visit</EnquiryButton>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Introduction</p>
            <h2 className="mt-4 h-section">About {l.name}</h2>
            <div className="prose-lux mt-6">{l.intro.map((p) => <p key={p}>{p}</p>)}</div>
            <h2 className="mt-14 font-display text-3xl">Regional development context</h2>
            <div className="prose-lux mt-5">{l.context.map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="bg-navy p-7 text-warm sm:p-9">
              <h2 className="font-display text-2xl text-warm">Connectivity</h2>
              <dl className="mt-6 divide-y divide-white/10">
                {l.connectivity.map((c) => (
                  <div key={c.label + c.detail} className="py-4">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">{c.label}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-white/75">{c.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-6 border border-navy/10 bg-white p-7">
              <h2 className="font-display text-2xl">Nearby infrastructure</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">{l.infrastructure.map((i) => <li key={i} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{i}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft/60 py-20 sm:py-24">
        <div className="container-lux grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h-section">Location map</h2>
            <div className="mt-8"><MapEmbed lat={l.map.lat} lng={l.map.lng} zoom={l.map.zoom} label={l.map.label} /></div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl">What to check in {l.nav}</h2>
            <ul className="mt-6 space-y-5">
              {l.buyerNotes.map((n, i) => (
                <li key={n} className="flex gap-5 border-b border-navy/10 pb-5">
                  <span className="font-display text-2xl text-gold-700">{String(i + 1).padStart(2, "0")}</span>
                  <span className="leading-relaxed text-ink/85">{n}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <p className="label">Related guides</p>
              <ul className="mt-3 space-y-2">
                {l.guides.map((g) => guideBySlug(g)).filter(Boolean).map((g) => (
                  <li key={g!.slug}><Link href={`/buyers-guide/${g!.slug}`} className="inline-flex items-center gap-2 font-semibold text-navy hover:text-gold-700">{g!.title} <ArrowRight className="h-4 w-4" aria-hidden /></Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="listings" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-lux">
          <h2 className="h-section">Available land opportunities in {l.nav}</h2>
          <p className="lede mt-4 max-w-2xl">Published listings for this area. More opportunities are shared privately after we understand your requirement.</p>
          <div className="mt-10"><PropertyGrid properties={props} empty={`No published listings in ${l.nav} right now.`} /></div>
        </div>
      </section>

      <section className="bg-soft/60 py-20 sm:py-24">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4"><h2 className="h-section">{l.nav}: frequently asked questions</h2></div>
          <div className="lg:col-span-8"><Faq items={l.faqs} /></div>
        </div>
      </section>

      <section className="grain relative bg-navy py-20 text-warm sm:py-24">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow eyebrow-light">Enquire · {l.nav}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-warm">Looking for land in {l.nav}?</h2>
            <p className="mt-4 text-white/70">Tell us your budget and size, or book a site visit. An advisor familiar with {l.nav} will respond.</p>
            <p className="label mt-10 text-white/50!">Nearby areas</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {l.nearby.map((k) => locationByKey(k)).filter(Boolean).map((n) => (
                <li key={n!.slug}><Link href={`/locations/${n!.slug}`} className="inline-block border border-white/20 px-3 py-1.5 text-sm text-white/80 hover:border-gold hover:text-gold">{n!.nav}</Link></li>
              ))}
              <li><Link href={`/${l.hub}`} className="inline-block border border-gold/60 px-3 py-1.5 text-sm text-gold hover:bg-gold hover:text-navy">{hubName} guide</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-7"><EnquiryForm tone="light" formType="location" defaultLocation={optionName} /></div>
        </div>
      </section>
    </>
  );
}
