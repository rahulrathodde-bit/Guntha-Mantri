import Link from "next/link";
import { ArrowUpRight, Plane, Waves, TrainFront, Building2, Anchor } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RegionDiagram } from "@/components/ui/RegionDiagram";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Faq } from "@/components/ui/Faq";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { ButtonLink } from "@/components/ui/Button";
import { locationsForHub } from "@/content/locations";
import { propertiesForLocations } from "@/content/properties";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Land for Sale in Navi Mumbai | Airport, Atal Setu, Panvel & Ulwe | Guntha Mantri",
  description:
    "Navi Mumbai land guide: the new international airport, Atal Setu, Panvel, Ulwe, Dronagiri and NAINA. Planning context, connectivity and opportunities.",
  path: "/navi-mumbai",
});

const pillars = [
  { icon: Plane, t: "Navi Mumbai International Airport", d: "Opened for commercial flights on 25 December 2025. Over four million passengers and 44 destinations in its first year; international flights since July 2026.", href: "/locations/land-near-navi-mumbai-international-airport" },
  { icon: Waves, t: "Atal Setu", d: "The 21.8 km Mumbai Trans Harbour Link from Sewri lands at Chirle, next to Ulwe, since January 2024.", href: "/locations/land-for-sale-in-chirle" },
  { icon: TrainFront, t: "Panvel", d: "Rail junction and the start of the Mumbai–Pune Expressway; municipal, CIDCO and NAINA land all meet here.", href: "/locations/land-for-sale-in-panvel" },
  { icon: Building2, t: "Ulwe", d: "The CIDCO node between the runway and the sea bridge. Mostly leasehold plots inside the node.", href: "/locations/land-for-sale-in-ulwe" },
  { icon: Anchor, t: "Dronagiri", d: "CIDCO's port-side node next to JNPA, now on the suburban rail network.", href: "/locations/land-for-sale-in-dronagiri" },
];

const faqs = [
  { q: "Who plans land in Navi Mumbai?", a: "CIDCO planned and developed Navi Mumbai's nodes and is the special planning authority for NAINA. The Navi Mumbai and Panvel municipal corporations govern land within their limits. Outside these, the Collector and other authorities apply." },
  { q: "Is Navi Mumbai land freehold?", a: "Most plots in CIDCO nodes are leasehold, with CIDCO transfer rules. Land in revenue villages around the nodes is generally freehold and recorded on 7/12 extracts." },
  { q: "How is NAINA different from Navi Mumbai?", a: "NAINA is a separate notified area around the airport, developed through town planning schemes rather than CIDCO's earlier acquire-and-allot model." },
];

export default function NaviMumbaiPage() {
  const locs = locationsForHub("navi-mumbai");
  const props = propertiesForLocations(locs.map((l) => l.key));
  return (
    <>
      <PageHero
        size="lg"
        crumbs={[{ name: "Navi Mumbai", path: "/navi-mumbai" }]}
        eyebrow="Navi Mumbai · Property & land guide"
        title="Navi Mumbai, at the Edge of What's Next."
        lede="The airport is open, the sea bridge is built and the southern nodes are filling in. Here is how the region works for land buyers."
        image="/img/photos/navi-mumbai-airport-view.jpg"
        imageAlt="Navi Mumbai skyline with the airport terminal and hills in the distance"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#opportunities">Explore Land Opportunities</ButtonLink>
          <EnquiryButton variant="outline-light" formType="site-visit">Schedule a Site Visit</EnquiryButton>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><SectionHeading eyebrow="Overview" title="A planned city entering its next phase." /></Reveal>
          <Reveal delay={0.1} className="prose-lux lg:col-span-7">
            <p>Navi Mumbai was planned from the 1970s by CIDCO as a twin city across the harbour from Mumbai, built as a chain of nodes such as Vashi, Nerul, Belapur, Kharghar, Kamothe, Ulwe and Dronagiri.</p>
            <p>Its southern edge has changed fastest in recent years. The <strong>Navi Mumbai International Airport</strong> now operates beside Ulwe and Panvel, <strong>Atal Setu</strong> links the area directly to South Mumbai, and rail services reach Uran. Around the airport, the <strong>NAINA</strong> area is being planned through town planning schemes, and to the south lies the separate <strong>KSC New Town (Mumbai 3.0)</strong> region.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft/60 py-20 sm:py-28">
        <div className="container-lux">
          <SectionHeading eyebrow="Key places" title="Airport, bridge and the nodes around them" />
          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, k) => (
              <Reveal as="li" key={p.t} delay={k * 0.06}>
                <Link href={p.href} className="group flex h-full flex-col bg-white p-8 shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <p.icon className="h-8 w-8 text-gold-700" aria-hidden strokeWidth={1.3} />
                  <h3 className="mt-6 font-display text-2xl">{p.t}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.d}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-navy group-hover:text-gold-700">Location guide <ArrowUpRight className="h-4 w-4" aria-hidden /></span>
                </Link>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.3}>
              <Link href="/locations/land-opportunities-in-naina" className="group flex h-full flex-col bg-navy p-8 text-warm shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1">
                <h3 className="font-display text-2xl text-gold">Airport influence region (NAINA)</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">CIDCO&apos;s town planning schemes around the airport, and what they mean for buyers.</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Read the guide <ArrowUpRight className="h-4 w-4" aria-hidden /></span>
              </Link>
            </Reveal>
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lux">
          <SectionHeading eyebrow="Regional connectivity" title="How the planning areas fit together" lede="Navi Mumbai's nodes, NAINA and KSC New Town are separate planning contexts. Distances and drive times are shared per parcel after a site survey rather than estimated here." />
          <div className="mt-12"><RegionDiagram /></div>
          <div className="mt-14">
            <h3 className="font-display text-2xl">Interactive map</h3>
            <div className="mt-5"><MapEmbed lat={18.99} lng={73.07} zoom={11} label="Navi Mumbai International Airport area" /></div>
          </div>
        </div>
      </section>

      <section id="opportunities" className="scroll-mt-24 bg-soft/60 py-20 sm:py-28">
        <div className="container-lux">
          <SectionHeading eyebrow="Available land opportunities" title="Land opportunities in Navi Mumbai" />
          <div className="mt-12"><PropertyGrid properties={props} /></div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow="FAQ" title="Navi Mumbai questions" /></div>
          <div className="lg:col-span-8"><Faq items={faqs} /></div>
        </div>
      </section>

      <section className="grain relative bg-navy py-20 text-warm sm:py-24">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading tone="light" eyebrow="Enquire" title="Looking in Navi Mumbai?" lede="Share your requirement and we will come back with suitable opportunities and their documents." /></div>
          <div className="lg:col-span-7"><EnquiryForm tone="light" formType="location" /></div>
        </div>
      </section>
    </>
  );
}
