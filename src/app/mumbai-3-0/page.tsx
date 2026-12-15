import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RegionDiagram } from "@/components/ui/RegionDiagram";
import { Faq } from "@/components/ui/Faq";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";
import { locationsForHub } from "@/content/locations";
import { propertiesForLocations } from "@/content/properties";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Mumbai 3.0 Land Investment Guide | Third Mumbai & KSC New Town | Guntha Mantri",
  description:
    "Mumbai 3.0 (Third Mumbai) explained: KSC New Town's 124 villages, MMRDA's role, the master plan, compensation options, infrastructure and land opportunities.",
  path: "/mumbai-3-0",
});

const facts = [
  { v: "≈323", u: "sq km", l: "Planning area of KSC New Town" },
  { v: "124", u: "villages", l: "Across Uran, Pen and Panvel talukas" },
  { v: "≈104", u: "sq km", l: "Reported developable area" },
  { v: "3", u: "options", l: "For landowners: developed land, money or TDR/FSI" },
];

const faqs = [
  { q: "Is Mumbai 3.0 an approved township?", a: "KSC New Town is a notified planning area with MMRDA as the New Town Development Authority. The master plan was still being prepared in 2026. That does not make any particular plotted project inside or near it an approved township; each project needs its own approvals." },
  { q: "What is the difference between Mumbai 3.0 and NAINA?", a: "They are separate planning areas. KSC New Town (Mumbai 3.0) is administered by MMRDA. NAINA, around the airport, is planned by CIDCO as special planning authority. Navi Mumbai's existing nodes are a third context, also under CIDCO." },
  { q: "When will Mumbai 3.0 be built?", a: "New towns take decades. MMRDA has said meaningful returns are unlikely for five to ten years. Timelines depend on approvals, funding and acquisition." },
  { q: "Can my land in a KSC village be acquired?", a: "Land needed for the new town may be acquired or pooled. MMRDA has announced options of 22.5% developed land, monetary compensation, or development rights (TDR/FSI). How these apply depends on the final plan." },
];

export default function Mumbai3Page() {
  const locs = locationsForHub("mumbai-3-0");
  const props = propertiesForLocations(locs.map((l) => l.key));
  return (
    <>
      <PageHero
        size="lg"
        crumbs={[{ name: "Mumbai 3.0", path: "/mumbai-3-0" }]}
        eyebrow="Mumbai 3.0 · Investment & location guide"
        title="Discover the Next Chapter of Mumbai."
        lede="A clear, sourced guide to Mumbai 3.0: what the KSC New Town is, where it is, who plans it and how to think about land in and around it."
        image="/img/photos/atal-setu.jpg"
        imageAlt="Aerial view of Atal Setu, the sea bridge that links Mumbai to the Mumbai 3.0 region"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#opportunities">Explore Land Opportunities</ButtonLink>
          <EnquiryButton variant="outline-light" formType="site-visit">Schedule a Site Visit</EnquiryButton>
        </div>
      </PageHero>

      <section className="border-b border-soft bg-white">
        <dl className="container-lux grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.l} className="border-soft py-10 pr-4 [&:not(:last-child)]:lg:border-r lg:px-8 first:lg:pl-0">
              <dt className="sr-only">{f.l}</dt>
              <dd>
                <span className="font-display text-4xl text-navy sm:text-5xl">{f.v}</span>
                <span className="ml-2 text-sm font-semibold text-gold-700">{f.u}</span>
                <span className="mt-2 block text-sm text-muted">{f.l}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="container-lux pb-6 text-xs text-muted">Figures from public reporting on MMRDA and Government of Maharashtra decisions, 2024–2026. Verify against official notifications.</p>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><SectionHeading eyebrow="What it means" title="Mumbai, Navi Mumbai… and a third city." /></Reveal>
          <Reveal delay={0.1} className="prose-lux lg:col-span-7">
            <p><strong>Mumbai 3.0</strong> is shorthand for a third planned city in the Mumbai region, after Mumbai itself and Navi Mumbai. You will also see it called <strong>Third Mumbai</strong> or <strong>Tisari Mumbai</strong> (Marathi for &ldquo;third&rdquo;).</p>
            <p>Its formal name is the <strong>Karnala–Sai–Chirner (KSC) New Town</strong>, after three places in the area. It covers about 323 sq km and 124 villages in the Uran, Pen and Panvel talukas of Raigad district, south of the new airport and Atal Setu&apos;s landing at Chirle.</p>
            <h3>The planning context</h3>
            <p>The Maharashtra government appointed <strong>MMRDA</strong> as the New Town Development Authority (NTDA) for the area. In 2026 it cleared MMRDA&apos;s proposal to appoint Singapore&apos;s <strong>Surbana Jurong</strong> to prepare the vision document and master plan. Planned uses include residential townships, commercial and employment zones, logistics parks, and land for education, healthcare and technology institutions.</p>
            <p>Land acquisition began in 2026. MMRDA has announced three options for affected landowners: 22.5% of land returned as developed plots, monetary compensation, or development rights in the form of TDR or FSI.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft/60 py-20 sm:py-28">
        <div className="container-lux">
          <Reveal><SectionHeading eyebrow="Map" title="Three planning contexts, side by side." lede="Mumbai 3.0 is not the same as Navi Mumbai's existing nodes, nor the NAINA airport area. Toggle each layer to see how they relate." /></Reveal>
          <div className="mt-12"><RegionDiagram /></div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Infrastructure" title="What connects the region today" />
            <ul className="mt-8 divide-y divide-soft border-y border-soft">
              {[
                ["Atal Setu (MTHL)", "Operational", "21.8 km sea bridge from Sewri to Chirle, opened January 2024."],
                ["Navi Mumbai International Airport", "Operational", "Commercial flights since 25 December 2025; international since July 2026."],
                ["Kharkopar–Uran rail", "Operational", "Suburban services to Dronagiri and Uran since January 2024."],
                ["Mumbai–Goa highway (NH-66)", "Widening in stages", "Runs along the eastern side of the region via Pen."],
                ["Virar–Alibaug Multimodal Corridor", "Planned", "Proposed regional corridor; check alignment and status for any parcel."],
              ].map(([t, s, d]) => (
                <li key={t} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto]">
                  <h3 className="font-display text-xl">{t}</h3>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${s === "Operational" ? "text-emerald-700" : "text-gold-700"}`}>{s}</span>
                  <p className="text-sm text-muted sm:col-span-2">{d}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Investment considerations" title="Think in decades, verify in documents." />
            <ul className="prose-lux mt-8">
              <li><strong>Check inclusion.</strong> Confirm the village is on the official KSC list. &ldquo;Mumbai 3.0&rdquo; in an advert is not proof.</li>
              <li><strong>Understand acquisition.</strong> Land inside the area may be acquired or pooled. Know which compensation option would apply.</li>
              <li><strong>Plans can change.</strong> Until the master plan is final, zones and road alignments may move.</li>
              <li><strong>Long horizons.</strong> MMRDA itself has said meaningful returns are unlikely for five to ten years.</li>
              <li><strong>Classification first.</strong> Much of the land is agricultural, which carries buyer-eligibility and use restrictions.</li>
              <li><strong>No guarantees.</strong> Treat any promise of fixed or guaranteed returns with caution.</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="grain relative bg-navy py-20 text-warm sm:py-28">
        <div className="container-lux">
          <SectionHeading tone="light" eyebrow="Locations to explore" title="Places in and around Mumbai 3.0" />
          <ul className="mt-12 grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {locs.map((l) => (
              <li key={l.slug} className="bg-navy">
                <Link href={`/locations/${l.slug}`} className="group flex h-full flex-col p-8 transition-colors hover:bg-navy-700">
                  <h3 className="font-display text-2xl text-warm">{l.nav}</h3>
                  <p className="mt-2 flex-1 text-sm text-white/65">{l.tagline}</p>
                  <ArrowUpRight className="mt-6 h-5 w-5 text-gold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
            <li className="bg-navy">
              <Link href="/buyers-guide/understanding-mumbai-3-0" className="group flex h-full flex-col p-8 transition-colors hover:bg-navy-700">
                <h3 className="font-display text-2xl text-gold">Guide: Understanding Mumbai 3.0</h3>
                <p className="mt-2 flex-1 text-sm text-white/65">The key facts in five minutes.</p>
                <ArrowUpRight className="mt-6 h-5 w-5 text-gold" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="opportunities" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-lux">
          <SectionHeading eyebrow="Available land opportunities" title="Land opportunities in the Mumbai 3.0 region" />
          <div className="mt-12"><PropertyGrid properties={props} /></div>
        </div>
      </section>

      <section className="bg-soft/60 py-20 sm:py-24">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow="FAQ" title="Mumbai 3.0 questions" /></div>
          <div className="lg:col-span-8"><Faq items={faqs} /></div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading eyebrow="Talk to us" title="Exploring Mumbai 3.0?" lede="Tell us what you want to achieve and we will explain what is realistic, parcel by parcel." /></div>
          <div className="bg-white p-6 shadow-[var(--shadow-card)] sm:p-10 lg:col-span-7"><EnquiryForm formType="location" defaultLocation="Mumbai 3.0 / KSC New Town" /></div>
        </div>
      </section>
    </>
  );
}
