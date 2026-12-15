import Link from "next/link";
import type { Article } from "@/content/types";
import { Blocks } from "@/components/ui/RichText";
import { guideBySlug } from "@/content/guides";
import { locationByKey } from "@/content/locations";
import { propertiesForLocations } from "@/content/properties";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import type { ReactNode } from "react";

export function ArticleBody({ a, children, after }: { a: Article; children?: ReactNode; after?: ReactNode }) {
  const relGuides = (a.relatedGuides || []).map(guideBySlug).filter(Boolean);
  const relLocs = (a.relatedLocations || []).map(locationByKey).filter(Boolean);
  const relProps = propertiesForLocations(a.relatedLocations || []).slice(0, 3);
  return (
    <>
      <section className="py-14 sm:py-20">
        <div className="container-lux grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="Table of contents" className="lg:sticky lg:top-28">
              <p className="label">On this page</p>
              <ol className="mt-4 space-y-2 border-l border-gold/50 pl-4 text-sm">
                {a.sections.map((s) => (
                  <li key={s.id}><a href={`#${s.id}`} className="text-muted transition-colors hover:text-navy">{s.heading}</a></li>
                ))}
              </ol>
            </nav>
          </aside>
          <article className="prose-lux max-w-3xl lg:col-span-6">
            {children}
            {a.sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.heading}</h2>
                <Blocks blocks={s.blocks} />
              </section>
            ))}
            <p className="mt-12 border-t border-soft pt-6 text-sm text-muted">
              General information for Maharashtra, not legal advice. Laws and procedures change; consult an independent property lawyer before
              any transaction.
            </p>
            {after}
          </article>
          <aside className="space-y-8 lg:col-span-3">
            <div className="bg-navy p-6 text-warm">
              <p className="font-display text-xl text-warm">Have a question about a specific parcel?</p>
              <p className="mt-2 text-sm text-white/70">Ask an advisor. We&apos;ll point you to the documents that answer it.</p>
              <EnquiryButton className="mt-5 w-full" formType="enquiry">Ask an advisor</EnquiryButton>
            </div>
            {relGuides.length > 0 && (
              <div>
                <p className="label">Related guides</p>
                <ul className="mt-3 space-y-2 text-sm">{relGuides.map((g) => <li key={g!.slug}><Link href={`/buyers-guide/${g!.slug}`} className="font-semibold text-navy hover:text-gold-700">{g!.title}</Link></li>)}</ul>
              </div>
            )}
            {relLocs.length > 0 && (
              <div>
                <p className="label">Related locations</p>
                <ul className="mt-3 space-y-2 text-sm">{relLocs.map((l) => <li key={l!.slug}><Link href={`/locations/${l!.slug}`} className="font-semibold text-navy hover:text-gold-700">{l!.h1}</Link></li>)}</ul>
              </div>
            )}
          </aside>
        </div>
      </section>
      {relProps.length > 0 && (
        <section className="bg-soft/60 py-16 sm:py-20">
          <div className="container-lux">
            <h2 className="h-section">Related land opportunities</h2>
            <div className="mt-10"><PropertyGrid properties={relProps} /></div>
          </div>
        </section>
      )}
    </>
  );
}
