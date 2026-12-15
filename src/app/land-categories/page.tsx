import Link from "next/link";
import { Home, Building2, Sprout, FileCheck2, Factory, Map, TrendingUp, Scale } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/content/categories";
import { propertiesForCategory } from "@/content/properties";
import { guideBySlug } from "@/content/guides";
import { buildMetadata } from "@/lib/seo";
import { EnquiryButton } from "@/components/forms/EnquiryButton";

export const metadata = buildMetadata({
  title: "Land Categories: Residential, Commercial, Agricultural & NA Plots | Guntha Mantri",
  description: "Residential plots, commercial, agricultural and industrial land, NA plots, large parcels and investment land, with the legal considerations for each.",
  path: "/land-categories",
});

const icons = { Home, Building2, Sprout, FileCheck2, Factory, Map, TrendingUp };

export default function CategoriesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Land Categories", path: "/land-categories" }]} eyebrow="Land categories" title="The right land starts with the right category." lede="Each category has its own permitted uses and legal conditions. Agricultural land, in particular, cannot simply be built on." image="/img/photos/paddy-field.jpg" />
      <nav aria-label="Categories" className="sticky top-[72px] z-20 border-b border-soft bg-warm/95 backdrop-blur">
        <ul className="container-lux flex gap-6 overflow-x-auto py-4 text-[12px] font-semibold tracking-wide whitespace-nowrap">
          {categories.map((c) => <li key={c.slug}><a href={`#${c.slug}`} className="text-muted hover:text-navy">{c.name}</a></li>)}
        </ul>
      </nav>
      <div className="container-lux py-16 sm:py-24">
        <div className="space-y-6">
          {categories.map((c, k) => {
            const Icon = icons[c.icon];
            const n = propertiesForCategory(c.slug).length;
            const g = guideBySlug(c.guide);
            return (
              <Reveal as="section" key={c.slug} delay={0.02 * k} className="scroll-mt-36 bg-white p-7 shadow-[var(--shadow-card)] sm:p-12" >
                <div id={c.slug} className="grid scroll-mt-36 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <Icon className="h-9 w-9 text-gold-700" aria-hidden strokeWidth={1.3} />
                    <h2 className="mt-5 font-display text-3xl sm:text-4xl">{c.name}</h2>
                    <p className="mt-3 text-lg text-muted">{c.short}</p>
                    <h3 className="label mt-8">Intended use</h3>
                    <p className="mt-2 leading-relaxed text-ink/85">{c.intendedUse}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link href={`/properties?category=${c.slug}`} className="text-[12px] font-bold uppercase tracking-[0.18em] text-navy underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-700">
                        {n ? `View ${n} listing${n > 1 ? "s" : ""}` : "Browse listings"}
                      </Link>
                    </div>
                  </div>
                  <div className="border-t border-soft pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                    <h3 className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-navy"><Scale className="h-4 w-4 text-gold-700" aria-hidden />Legal considerations</h3>
                    <ul className="prose-lux mt-4">{c.legal.map((l) => <li key={l}>{l}</li>)}</ul>
                    {g && <p className="text-sm">Read: <Link href={`/buyers-guide/${g.slug}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">{g.title}</Link></p>}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-soft pt-12 md:flex-row md:items-center">
          <p className="max-w-2xl text-sm text-muted">This page is general information. Permitted use depends on the specific parcel&apos;s records and the applicable plan. Take independent legal advice.</p>
          <EnquiryButton formType="enquiry">Ask which category fits</EnquiryButton>
        </div>
      </div>
    </>
  );
}
