import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { GunthaConverter } from "@/components/tools/GunthaConverter";
import { guides } from "@/content/guides";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Land Buyer's Guide for Maharashtra | 7/12, NA Land, Guntha & Due Diligence | Guntha Mantri",
  description: "Plain-English guides to buying land in Maharashtra: guntha conversion, 7/12 extracts, NA vs agricultural land, titles, zoning, NAINA and Mumbai 3.0.",
  path: "/buyers-guide",
});

export default function GuideIndex() {
  return (
    <>
      <PageHero crumbs={[{ name: "Buyer's Guide", path: "/buyers-guide" }]} eyebrow="Land Buyer's Guide" title="Buy land with your eyes open." lede="Practical guides to Maharashtra land records, classifications and checks, written for buyers and reviewed for accuracy. Not a substitute for independent legal advice." image="/img/photos/development-plots-aerial.jpg" />
      <section className="py-16 sm:py-24">
        <div className="container-lux">
          <GunthaConverter />
          <ul className="mt-16 grid grid-cols-1 gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, k) => (
              <Reveal as="li" key={g.slug} delay={(k % 3) * 0.06} className="bg-warm">
                <Link href={`/buyers-guide/${g.slug}`} className="group flex h-full flex-col p-8 transition-colors duration-500 hover:bg-white">
                  <BookOpen className="h-6 w-6 text-gold-700" aria-hidden strokeWidth={1.4} />
                  <h2 className="mt-6 font-display text-2xl">{g.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{g.description}</p>
                  <span className="mt-6 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-navy">
                    {g.readMinutes} min read <ArrowUpRight className="h-4 w-4 text-gold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
