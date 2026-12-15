import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { locations } from "@/content/locations";
import { propertiesForLocation } from "@/content/properties";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Land Locations in Mumbai 3.0 & Navi Mumbai | Guntha Mantri",
  description: "Location guides for Panvel, Uran, Pen, Ulwe, Dronagiri, Chirner, Chirle, the airport region, KSC New Town and NAINA, each with planning context and listings.",
  path: "/locations",
});

export default function LocationsPage() {
  const groups = [
    { title: "Mumbai 3.0 region", hub: "/mumbai-3-0", items: locations.filter((l) => l.hub === "mumbai-3-0") },
    { title: "Navi Mumbai region", hub: "/navi-mumbai", items: locations.filter((l) => l.hub === "navi-mumbai") },
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "Locations", path: "/locations" }]} eyebrow="Location guides" title="Know the place before you choose the plot." lede="Each guide explains the planning authority, connectivity and checks specific to that area, with any listings there." image="/img/photos/farmland-aerial.jpg" />
      {groups.map((g) => (
        <section key={g.title} className="py-16 sm:py-24 even:bg-soft/60">
          <div className="container-lux">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="h-section">{g.title}</h2>
              <Link href={g.hub} className="text-[12px] font-bold uppercase tracking-[0.2em] text-gold-700 hover:text-navy">Regional guide →</Link>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((l, k) => {
                const n = propertiesForLocation(l.key).length;
                return (
                  <Reveal as="li" key={l.slug} delay={k * 0.05}>
                    <Link href={`/locations/${l.slug}`} className="group relative block aspect-[4/5] overflow-hidden bg-navy text-warm">
                      <Image src={l.image} alt={l.imageAlt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover opacity-80 transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-7">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">{n ? `${n} listing${n > 1 ? "s" : ""}` : "Guide"}</p>
                        <h3 className="mt-2 font-display text-2xl text-warm">{l.h1}</h3>
                        <p className="mt-2 text-sm text-white/70">{l.tagline}</p>
                        <ArrowUpRight className="mt-5 h-5 w-5 text-gold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
