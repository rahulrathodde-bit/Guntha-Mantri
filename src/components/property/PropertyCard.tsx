import Image from "next/image";
import Link from "next/link";
import { MapPin, Maximize2, ArrowUpRight } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatArea, formatINR, num } from "@/lib/format";
import { statusLabel, landUseLabel } from "@/content/properties";
import { locationByKey } from "@/content/locations";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { EnquiryButton } from "@/components/forms/EnquiryButton";

const statusTone: Record<Property["status"], string> = {
  available: "bg-emerald-700/90 text-white",
  limited: "bg-gold text-navy",
  "under-offer": "bg-white/90 text-navy",
  sold: "bg-charcoal text-white",
  "coming-soon": "bg-navy-700 text-gold",
};

export function PriceLine({ p, large = false }: { p: Property; large?: boolean }) {
  if (p.price.onRequest || (!p.price.total && !p.price.perGuntha))
    return <p className={`font-display text-navy ${large ? "text-3xl" : "text-xl"}`}>Price on request</p>;
  return (
    <div>
      {p.isDemo && <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7a2e1f]">Illustrative</p>}
      {p.price.total && <p className={`font-display text-navy ${large ? "text-3xl" : "text-xl"}`}>{formatINR(p.price.total)}</p>}
      <p className="text-xs text-muted">
        {p.price.perGuntha ? `${formatINR(p.price.perGuntha)} / guntha` : ""}
        {p.price.perGuntha && p.price.perSqft ? " · " : ""}
        {p.price.perSqft ? `₹${num(p.price.perSqft)} / sq ft` : ""}
      </p>
    </div>
  );
}

export function PropertyCard({ p, priority = false }: { p: Property; priority?: boolean }) {
  const loc = locationByKey(p.location);
  const img = p.images[0];
  const closed = p.status === "sold" || p.status === "under-offer";
  return (
    <article className="group relative flex h-full flex-col bg-white shadow-[var(--shadow-card)] transition-all duration-500 ease-[var(--ease-lux)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <Link href={`/properties/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-soft" aria-label={p.title}>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width:1280px) 400px, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
          priority={priority}
          unoptimized={img.src.endsWith(".svg")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
        <div className="absolute inset-x-3 top-3 flex flex-wrap gap-2">
          <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${statusTone[p.status]}`}>{statusLabel[p.status]}</span>
          {p.isDemo && <DemoBadge />}
        </div>
        {img.isRepresentative && <span className="absolute bottom-3 right-3 bg-navy/70 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-white/80">Representative photo</span>}
        <span className="absolute bottom-3 left-3 right-40 flex items-center gap-1.5 truncate text-[12px] font-semibold text-white">
          <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden /> {loc?.name ?? p.locality}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-gold-700">{landUseLabel[p.landUse]} · {p.locality}</p>
        <h3 className="mt-2 font-display text-[1.35rem] leading-snug">
          <Link href={`/properties/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:text-gold-700">{p.title}</Link>
        </h3>
        <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-soft py-4 text-sm">
          <div>
            <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-muted"><Maximize2 className="h-3 w-3" aria-hidden />Total area</dt>
            <dd className="mt-1 font-semibold text-navy">{formatArea(p.totalArea)}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Available</dt>
            <dd className="mt-1 font-semibold text-navy">{p.availableArea ? formatArea(p.availableArea) : "On request"}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-1 items-end justify-between gap-4">
          <PriceLine p={p} />
          <ArrowUpRight className="h-5 w-5 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
        </div>
        <div className="relative z-10 mt-5 grid grid-cols-2 gap-2">
          <EnquiryButton variant="navy" className="min-h-11! px-3! text-[10.5px]!" formType="property" propertyId={p.id} propertyTitle={p.title}>
            {closed ? "Similar land" : "Enquire"}
          </EnquiryButton>
          <EnquiryButton variant="outline-dark" className="min-h-11! px-3! text-[10.5px]!" formType="site-visit" propertyId={p.id} propertyTitle={p.title}>
            Site visit
          </EnquiryButton>
        </div>
      </div>
    </article>
  );
}
