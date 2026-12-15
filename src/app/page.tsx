import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Plane, Waves, TrainFront, Route, FileSearch, ShieldCheck, Compass, Handshake,
  Home as HomeIcon, Building2, Sprout, FileCheck2, Factory, Map as MapIcon, TrendingUp,
} from "lucide-react";
import { HeroSlides } from "@/components/home/HeroSlides";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { EnquiryButton } from "@/components/forms/EnquiryButton";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Faq } from "@/components/ui/Faq";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { getFeatured } from "@/content/properties";
import { locationsForHub } from "@/content/locations";
import { categories } from "@/content/categories";
import { homeFaqs } from "@/content/faqs";
import { site, roleCopy } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Guntha Mantri | Land Investment in Mumbai 3.0 & Navi Mumbai",
  description:
    "Land opportunities across Mumbai 3.0 (KSC New Town), Navi Mumbai, Panvel, Uran and Pen. Document-first listings, guided site visits and honest advice.",
  path: "/",
});

const catIcons = { Home: HomeIcon, Building2, Sprout, FileCheck2, Factory, Map: MapIcon, TrendingUp };

const infra = [
  { icon: Plane, title: "Navi Mumbai International Airport", status: "Operational since Dec 2025", text: "Over four million passengers in its first year; international flights since July 2026." },
  { icon: Waves, title: "Atal Setu (MTHL)", status: "Open since Jan 2024", text: "21.8 km sea bridge from Sewri in Mumbai to Chirle in Uran taluka." },
  { icon: TrainFront, title: "Kharkopar–Uran rail", status: "Open since Jan 2024", text: "Suburban services extended to Dronagiri and Uran." },
  { icon: Route, title: "KSC New Town (Mumbai 3.0)", status: "Master plan in preparation", text: "MMRDA as New Town Development Authority; land acquisition began in 2026." },
];

const process = [
  { n: "01", t: "Share your brief", d: "Location, budget, land size and purpose. We ask the questions that narrow the search." },
  { n: "02", t: "Shortlist with documents", d: "Each option comes with its classification, planning authority and the documents available." },
  { n: "03", t: "Guided site visit", d: "Walk the boundaries, see the access road and understand the surroundings first-hand." },
  { n: "04", t: "Independent verification", d: "Your lawyer reviews title and records. We help gather what they ask for." },
  { n: "05", t: "Agreement & registration", d: "Stamp duty, registration and mutation, coordinated step by step." },
];

const why = [
  { icon: FileSearch, t: "Documents before decisions", d: "We show what is verified, what is pending and what is not applicable, listing by listing." },
  { icon: Compass, t: "Local planning knowledge", d: "We explain whether CIDCO, NAINA, MMRDA or the Collector governs a parcel, and why it matters." },
  { icon: ShieldCheck, t: "No inflated promises", d: "No guaranteed returns, no 'zero risk', no approvals we cannot show you." },
  { icon: Handshake, t: "Clear about our role", d: roleCopy[site.role].long },
];

export default function HomePage() {
  const featured = getFeatured().slice(0, 3);
  const m3 = locationsForHub("mumbai-3-0");
  const nm = locationsForHub("navi-mumbai");

  return (
    <>
      {/* HERO */}
      <section className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden text-warm">
        <HeroSlides />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,26,44,.55)_0%,rgba(16,26,44,.25)_35%,rgba(16,26,44,.92)_100%)]" />
        <div className="container-lux pb-28 pt-40 sm:pb-24">
          <p className="animate-fadeup text-[10px] font-bold tracking-[0.22em] text-gold sm:text-[11px] sm:tracking-[0.34em]">MUMBAI 3.0 <span className="mx-2 text-white/40">|</span> NAVI MUMBAI <span className="mx-2 text-white/40">|</span> LAND INVESTMENT</p>
          <h1 className="mt-6 max-w-5xl animate-fadeup font-display text-[2.6rem] leading-[1.02] text-warm [animation-delay:.1s] sm:text-7xl lg:text-[5.6rem]">
            The Future of Land Investment <em className="font-normal text-gold">Starts Here.</em>
          </h1>
          <p className="mt-7 max-w-2xl animate-fadeup text-base leading-relaxed text-white/80 [animation-delay:.2s] sm:text-xl">
            Discover strategic land opportunities across Mumbai 3.0 and Navi Mumbai&apos;s evolving real estate landscape.
          </p>
          <div className="mt-10 flex animate-fadeup flex-col gap-3 [animation-delay:.3s] sm:flex-row">
            <ButtonLink href="/properties">Explore Land Opportunities <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden /></ButtonLink>
            <EnquiryButton variant="outline-light" formType="site-visit">Schedule a Site Visit</EnquiryButton>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 sm:py-32">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="About Guntha Mantri" title={<>Land, understood <em className="text-gold-700">before</em> it is bought.</>} />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <p className="lede">
              Guntha Mantri helps individual buyers, investors, business owners and developers find land in the region being reshaped by the
              Navi Mumbai International Airport, Atal Setu and the planned KSC New Town.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              Our approach is simple: every opportunity is presented with its location, classification, planning authority and the status of its
              documents, so you can judge it on facts. {roleCopy[site.role].long}
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-navy hover:text-gold-700">
              Our approach <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-soft/60 py-24 sm:py-32">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Reveal><SectionHeading eyebrow="Featured opportunities" title="Selected land opportunities" lede="A curated look at parcels across the region. Demonstration records are clearly marked until verified listings are published." /></Reveal>
            <ButtonLink href="/properties" variant="outline-dark" className="shrink-0">View all opportunities</ButtonLink>
          </div>
          <div className="mt-14"><PropertyGrid properties={featured} /></div>
        </div>
      </section>

      {/* HUBS */}
      {[
        { hub: "/mumbai-3-0", eyebrow: "Explore Mumbai 3.0", title: "The next chapter of Mumbai, taking shape in Raigad.", lede: "KSC New Town spans about 323 sq km and 124 villages across Uran, Pen and Panvel talukas. Understand the plan, the authority and the places within it.", img: "/img/photos/farmland-aerial.jpg", alt: "Drone view of farm plots and village roads (representative of the Raigad countryside)", list: m3, dark: true },
        { hub: "/navi-mumbai", eyebrow: "Explore Navi Mumbai", title: "Where the airport, the sea bridge and the nodes meet.", lede: "From Panvel junction to Ulwe, Dronagiri and the NAINA area, Navi Mumbai's southern edge is where most new land activity is happening.", img: "/img/photos/navi-mumbai-airport-view.jpg", alt: "Navi Mumbai skyline with the airport terminal in the distance", list: nm, dark: false },
      ].map((h) => (
        <section key={h.hub} className={`${h.dark ? "grain relative bg-navy text-warm" : "bg-warm"} overflow-hidden py-24 sm:py-32`}>
          <div className={`container-lux grid items-center gap-14 lg:grid-cols-2 ${h.dark ? "" : "lg:[&>*:first-child]:order-2"}`}>
            <Reveal className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src={h.img} alt={h.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[2s] hover:scale-105" />
              {h.dark && <span className="absolute bottom-3 left-3 bg-navy/70 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-white/80">Representative photo</span>}
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeading eyebrow={h.eyebrow} title={h.title} lede={h.lede} tone={h.dark ? "light" : "dark"} />
              <ul className={`mt-10 grid grid-cols-1 border-t sm:grid-cols-2 ${h.dark ? "border-white/15" : "border-navy/10"}`}>
                {h.list.map((l) => (
                  <li key={l.slug} className={`border-b ${h.dark ? "border-white/15" : "border-navy/10"}`}>
                    <Link href={`/locations/${l.slug}`} className={`group flex items-center justify-between py-4 pr-4 font-display text-lg transition-colors hover:text-gold ${h.dark ? "text-warm" : "text-navy"}`}>
                      {l.nav}
                      <ArrowUpRight className="h-4 w-4 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <ButtonLink href={h.hub} variant={h.dark ? "gold" : "navy"} className="mt-10">{h.eyebrow} guide</ButtonLink>
            </Reveal>
          </div>
        </section>
      ))}

      {/* LOCATION ADVANTAGES + INFRA */}
      <section className="bg-soft/60 py-24 sm:py-32">
        <div className="container-lux">
          <Reveal><SectionHeading eyebrow="Infrastructure & connectivity" title="Strategic location advantages, stated as they are." lede="What is operating, what is under way and what is still being planned. Status as reported in December 2026." /></Reveal>
          <ul className="mt-14 grid grid-cols-1 gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
            {infra.map((it, k) => (
              <Reveal as="li" key={it.title} delay={k * 0.07} className="group flex flex-col bg-warm p-8 transition-colors duration-500 hover:bg-navy">
                <it.icon className="h-8 w-8 text-gold-700 transition-colors group-hover:text-gold" aria-hidden strokeWidth={1.3} />
                <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700 group-hover:text-gold">{it.status}</p>
                <h3 className="mt-2 font-display text-xl transition-colors group-hover:text-warm">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted transition-colors group-hover:text-white/70">{it.text}</p>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted">Infrastructure supports access, not guaranteed value. See our <Link href="/disclaimer" className="underline decoration-gold underline-offset-2">disclaimer</Link>.</p>
        </div>
      </section>

      {/* WHY */}
      <section className="py-24 sm:py-32">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><SectionHeading eyebrow="Why Guntha Mantri" title="Trust is built on what we can show you." /></Reveal>
          <ul className="grid gap-10 sm:grid-cols-2 lg:col-span-8">
            {why.map((w, k) => (
              <Reveal as="li" key={w.t} delay={k * 0.07} className="border-t border-gold/50 pt-8">
                <w.icon className="h-7 w-7 text-gold-700" aria-hidden strokeWidth={1.4} />
                <h3 className="mt-5 font-display text-2xl">{w.t}</h3>
                <p className="mt-3 leading-relaxed text-muted">{w.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="grain relative bg-charcoal py-24 text-warm sm:py-32">
        <div className="container-lux">
          <Reveal><SectionHeading tone="light" eyebrow="Land categories" title="Every kind of land, with its rules explained." lede="Different categories carry different legal conditions. We explain them before you shortlist." /></Reveal>
          <ul className="mt-14 grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, k) => {
              const Icon = catIcons[c.icon];
              return (
                <Reveal as="li" key={c.slug} delay={k * 0.05} className="bg-charcoal">
                  <Link href={`/land-categories#${c.slug}`} className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-navy">
                    <Icon className="h-7 w-7 text-gold" aria-hidden strokeWidth={1.3} />
                    <h3 className="mt-6 font-display text-xl text-warm">{c.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{c.short}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                  </Link>
                </Reveal>
              );
            })}
            <li className="flex flex-col justify-center bg-gold p-7 text-navy">
              <p className="font-display text-2xl">Not sure which fits?</p>
              <p className="mt-2 text-sm">Tell us your purpose and we&apos;ll suggest the right category.</p>
              <EnquiryButton variant="navy" className="mt-6" formType="enquiry">Ask an advisor</EnquiryButton>
            </li>
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 sm:py-32">
        <div className="container-lux">
          <Reveal><SectionHeading eyebrow="How it works" title="Our buying & enquiry process" align="center" lede="Five clear steps from first conversation to registered ownership." /></Reveal>
          <ol className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-6">
            {process.map((p, k) => (
              <Reveal as="li" key={p.n} delay={k * 0.08} className="relative md:text-center">
                <span className="font-display text-5xl text-gold/70">{p.n}</span>
                <h3 className="mt-3 font-display text-xl">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-soft/60 py-24 sm:py-32">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions buyers ask us" />
            <Link href="/buyers-guide" className="mt-8 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-navy hover:text-gold-700">Land Buyer&apos;s Guide <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
          <div className="lg:col-span-8"><Faq items={homeFaqs} /></div>
        </div>
      </section>

      {/* SITE VISIT CTA */}
      <section className="grain relative isolate overflow-hidden bg-navy py-24 text-warm sm:py-28">
        <Image src="/img/photos/navi-mumbai-nerul.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="container-lux flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow eyebrow-light">Site visits</p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight text-warm sm:text-5xl">Land is best understood on the ground.</h2>
            <p className="mt-4 max-w-xl text-white/70">Walk the boundaries, check the access road and ask every question, with an advisor beside you.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <EnquiryButton formType="site-visit">Schedule a Site Visit</EnquiryButton>
            <EnquiryButton variant="outline-light" formType="brochure">Download Brochure</EnquiryButton>
          </div>
        </div>
      </section>

      {/* LEAD FORM */}
      <section id="enquire" className="py-24 sm:py-32">
        <div className="container-lux grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Start a conversation" title="Tell us what you're looking for." lede="Share your requirement and an advisor will come back with opportunities that fit, together with their documents." />
            <ul className="mt-10 space-y-4 text-sm text-muted">
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />Your details are used only to respond to your enquiry.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />No spam and no sharing with third parties for marketing.</li>
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="bg-white p-6 shadow-[var(--shadow-card)] sm:p-10 lg:col-span-7">
            <EnquiryForm formType="enquiry" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
