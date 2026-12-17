import Image from "next/image";
import { Eye, Target, Scale, Search, Users, Clock3, FileCheck2, MessageSquareText } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";
import { leaders, milestones } from "@/content/team";
import { site, roleCopy } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Guntha Mantri | Land Advisory for Mumbai 3.0 & Navi Mumbai",
  description: "Who we are, our vision and mission, our values and our document-first approach to land investment in the Mumbai 3.0 and Navi Mumbai region.",
  path: "/about",
});

const values = [
  { icon: Scale, t: "Integrity", d: "We say what we know, mark what we don't, and never trade accuracy for a sale." },
  { icon: Search, t: "Diligence", d: "Every parcel is examined through its records before it is presented." },
  { icon: Eye, t: "Transparency", d: "Our role, the seller and the document status are disclosed for each opportunity." },
  { icon: Users, t: "Respect", d: "For buyers' money and time, and for the communities whose land changes hands." },
  { icon: Clock3, t: "Long-term thinking", d: "Land is a long decision. We advise accordingly, not for this quarter." },
];

const commitments = [
  { icon: FileCheck2, t: "Documents first", d: "We share the 7/12, mutation entries and other records available for a parcel before asking for any commitment." },
  { icon: MessageSquareText, t: "Plain language", d: "Planning authorities, classifications and restrictions explained without jargon or spin." },
  { icon: Scale, t: "Marketing kept separate", d: "Our listings separate descriptive copy from legal and planning facts, so you can tell them apart." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "About", path: "/about" }]} eyebrow="About Guntha Mantri" title="Land advice built on records, not rhetoric." lede="Guntha Mantri helps people find and evaluate land in the region shaped by Navi Mumbai's new airport, Atal Setu and the planned KSC New Town." image="/img/photos/konkan-village-hills.jpg" />

      <section className="bg-soft/60 py-20 sm:py-28">
        <div className="container-lux">
          <SectionHeading eyebrow="Leadership" title="Meet our founder" />
          {leaders.length ? (
            <div className="mt-12 space-y-16">
              {leaders.map((l) => (
                <article key={l.name} className="grid items-center gap-10 bg-white shadow-[var(--shadow-card)] lg:grid-cols-12">
                  {l.photo && (
                    <div className="relative aspect-[4/5] lg:col-span-5">
                      <Image src={l.photo} alt={`Portrait of ${l.name}, ${l.role}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-top" />
                    </div>
                  )}
                  <div className="p-8 sm:p-12 lg:col-span-7 lg:pl-4">
                    <p className="eyebrow">{l.role}</p>
                    <h3 className="mt-4 font-display text-4xl leading-tight text-navy sm:text-5xl">{l.name}</h3>
                    <p className="mt-6 text-lg leading-relaxed text-muted">{l.bio}</p>
                    <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-soft pt-8">
                      <div><dt className="label">Experience</dt><dd className="mt-1 font-display text-3xl text-gold-700">15 years</dd></div>
                      <div><dt className="label">Based in</dt><dd className="mt-1 font-display text-3xl text-gold-700">Mumbai</dd></div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-8 max-w-2xl border-l-2 border-gold pl-5 text-muted">Leadership profiles, company history and experience will be published here once each detail has been confirmed.</p>
          )}
          {milestones.length > 0 && (
            <ol className="mt-14 border-l border-gold/60 pl-8">{milestones.map((m) => <li key={m.year} className="mb-6"><p className="font-display text-2xl text-gold-700">{m.year}</p><p className="text-muted">{m.text}</p></li>)}</ol>
          )}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><SectionHeading eyebrow="Who we are" title="A land-focused team for a region in transition." /></Reveal>
          <Reveal delay={0.1} className="prose-lux lg:col-span-7">
            <p>The name says what we do. A <strong>guntha</strong> is the unit Maharashtra&apos;s land is measured in; a <strong>mantri</strong> is an adviser. Guntha Mantri exists to give buyers clear, informed advice on land.</p>
            <p>We work with individual buyers, high-net-worth and long-term investors, business owners, builders and developers looking at plots, farmland, commercial land and large parcels across Mumbai 3.0 and Navi Mumbai.</p>
            <p>{roleCopy[site.role].long}</p>
          </Reveal>
        </div>
      </section>

      <section className="grain relative bg-navy py-20 text-warm sm:py-28">
        <div className="container-lux grid gap-px bg-white/10 md:grid-cols-2">
          <div className="bg-navy p-10 sm:p-14">
            <Eye className="h-8 w-8 text-gold" aria-hidden strokeWidth={1.3} />
            <h2 className="mt-6 font-display text-4xl text-warm">Vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">To be the most trusted name for land in the Mumbai 3.0 and Navi Mumbai region: the first call buyers make, because they know they will get the facts.</p>
          </div>
          <div className="bg-navy p-10 sm:p-14">
            <Target className="h-8 w-8 text-gold" aria-hidden strokeWidth={1.3} />
            <h2 className="mt-6 font-display text-4xl text-warm">Mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">To match buyers with land that fits their purpose, presented with its documents, its planning context and its risks, and to guide every transaction through to registration.</p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <SectionHeading eyebrow="Core values" title="What we hold ourselves to" />
          <ul className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, k) => (
              <Reveal as="li" key={v.t} delay={k * 0.06} className="border-t border-gold/50 pt-6">
                <v.icon className="h-6 w-6 text-gold-700" aria-hidden strokeWidth={1.4} />
                <h3 className="mt-4 font-display text-xl">{v.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-soft/60 py-20 sm:py-28">
        <div className="container-lux grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden">
            <Image src="/img/photos/development-plots-aerial.jpg" alt="Drone view of a plotted development beside farmland (representative)" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Our approach" title="How we approach land investment" />
            <ol className="prose-lux mt-8">
              <li><strong>Purpose first.</strong> Residential, commercial, agricultural or long-term holding: the purpose decides the right category and the checks that matter.</li>
              <li><strong>Place, then parcel.</strong> We explain the planning authority and infrastructure status before discussing a specific plot.</li>
              <li><strong>Records before price.</strong> Classification, ownership and restrictions come before negotiation.</li>
              <li><strong>Independent verification.</strong> We encourage, and help with, review by your own lawyer.</li>
              <li><strong>Through to mutation.</strong> We stay involved until the records show the new owner.</li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <SectionHeading eyebrow="Our commitment to transparency" title="What you can expect from us" align="center" />
          <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {commitments.map((c, k) => (
              <Reveal as="li" key={c.t} delay={k * 0.08} className="bg-white p-8 shadow-[var(--shadow-card)]">
                <c.icon className="h-7 w-7 text-gold-700" aria-hidden strokeWidth={1.4} />
                <h3 className="mt-5 font-display text-2xl">{c.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.d}</p>
              </Reveal>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">We do not promise guaranteed returns or appreciation, and we do not describe land as &ldquo;approved&rdquo; or &ldquo;legal&rdquo; without the specific document that shows it.</p>
        </div>
      </section>

      <section className="grain relative bg-navy py-20 text-warm sm:py-24">
        <div className="container-lux flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow eyebrow-light">Why work with us</p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight text-warm sm:text-5xl">Fewer surprises. Better decisions.</h2>
            <p className="mt-4 max-w-xl text-white/70">Local planning knowledge, documents up front and guidance through to registration.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/properties">Explore Land Opportunities</ButtonLink>
            <EnquiryButton variant="outline-light" formType="site-visit">Schedule a Site Visit</EnquiryButton>
          </div>
        </div>
      </section>
    </>
  );
}
