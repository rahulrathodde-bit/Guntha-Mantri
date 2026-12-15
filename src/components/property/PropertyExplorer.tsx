"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import type { Property } from "@/lib/types";
import { toGuntha } from "@/lib/format";
import { priceValue } from "@/content/properties";
import { PropertyGrid } from "./PropertyGrid";

type Opt = { value: string; label: string };

const budgets: Opt[] = [
  { value: "", label: "Any budget" },
  { value: "0-5000000", label: "Up to ₹50 L" },
  { value: "5000000-10000000", label: "₹50 L – ₹1 Cr" },
  { value: "10000000-50000000", label: "₹1 Cr – ₹5 Cr" },
  { value: "50000000-", label: "Above ₹5 Cr" },
  { value: "request", label: "Price on request" },
];
const sizes: Opt[] = [
  { value: "", label: "Any size" },
  { value: "0-10", label: "Up to 10 guntha" },
  { value: "10-40", label: "10 guntha – 1 acre" },
  { value: "40-200", label: "1 – 5 acres" },
  { value: "200-", label: "5+ acres" },
];
const availability: Opt[] = [
  { value: "", label: "Any status" },
  { value: "open", label: "Open for enquiry" },
  { value: "available", label: "Available" },
  { value: "limited", label: "Limited availability" },
  { value: "coming-soon", label: "Coming soon" },
  { value: "under-offer", label: "Under offer" },
  { value: "sold", label: "Sold" },
];
const uses: Opt[] = [
  { value: "", label: "All uses" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "agricultural", label: "Agricultural" },
  { value: "other", label: "Other / mixed / industrial" },
];
const sorts: Opt[] = [
  { value: "latest", label: "Latest listings" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "area-desc", label: "Land area: largest" },
  { value: "area-asc", label: "Land area: smallest" },
  { value: "location", label: "Location (A–Z)" },
];

const inRange = (v: number, r: string) => {
  const [a, b] = r.split("-");
  return v >= Number(a || 0) && (b === "" || b === undefined ? true : v < Number(b));
};

export function PropertyExplorer({
  properties,
  locationOptions,
  categoryOptions,
  locationNames,
}: {
  properties: Property[];
  locationOptions: Opt[];
  categoryOptions: Opt[];
  locationNames: Record<string, string>;
}) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const get = (k: string) => sp.get(k) ?? "";

  const set = (k: string, v: string) => {
    const next = new URLSearchParams(sp.toString());
    if (v) next.set(k, v);
    else next.delete(k);
    router.replace(`${pathname}${next.toString() ? `?${next}` : ""}`, { scroll: false });
  };

  const f = { loc: get("location"), cat: get("category"), use: get("use"), budget: get("budget"), size: get("size"), status: get("status"), sort: get("sort") || "latest" };
  const active = Object.entries(f).filter(([k, v]) => v && k !== "sort").length;

  const results = useMemo(() => {
    let r = properties.filter((p) => {
      if (f.loc && p.location !== f.loc) return false;
      if (f.cat && !p.categories.includes(f.cat)) return false;
      if (f.use) {
        if (f.use === "other" ? !["other", "mixed", "industrial"].includes(p.landUse) : p.landUse !== f.use) return false;
      }
      if (f.budget) {
        const pv = priceValue(p);
        if (f.budget === "request") { if (pv !== null) return false; }
        else if (pv === null || !inRange(pv, f.budget)) return false;
      }
      if (f.size && !inRange(toGuntha(p.totalArea), f.size)) return false;
      if (f.status) {
        if (f.status === "open") { if (!["available", "limited"].includes(p.status)) return false; }
        else if (p.status !== f.status) return false;
      }
      return true;
    });
    const pv = (p: Property, dir: 1 | -1) => priceValue(p) ?? (dir === 1 ? Infinity : -Infinity);
    r = [...r].sort((a, b) => {
      switch (f.sort) {
        case "price-asc": return pv(a, 1) - pv(b, 1);
        case "price-desc": return pv(b, -1) - pv(a, -1);
        case "area-desc": return toGuntha(b.totalArea) - toGuntha(a.totalArea);
        case "area-asc": return toGuntha(a.totalArea) - toGuntha(b.totalArea);
        case "location": return (locationNames[a.location] || "").localeCompare(locationNames[b.location] || "");
        default: return b.listedAt.localeCompare(a.listedAt);
      }
    });
    return r;
  }, [properties, f.loc, f.cat, f.use, f.budget, f.size, f.status, f.sort, locationNames]);

  const renderSelect = ({ k, label, opts, value }: { k: string; label: string; opts: Opt[]; value: string }) => (
    <label key={k} className="flex flex-col gap-1.5">
      <span className="label">{label}</span>
      <select value={value} onChange={(e) => set(k, e.target.value)} className="h-12 w-full border border-navy/15 bg-white px-3 text-sm text-navy focus:border-gold focus:outline-none">
        {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );

  return (
    <div>
      <div className="sticky top-[72px] z-30 -mx-5 border-b border-soft bg-warm/95 px-5 py-4 backdrop-blur sm:mx-0 sm:px-0 lg:static lg:border-0 lg:bg-transparent lg:py-0 lg:backdrop-blur-none">
        <details className="group lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-gold-700" aria-hidden /> Filter &amp; sort {active > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1.5 text-[10px] text-navy">{active}</span>}</span>
            <span className="text-xs text-muted">{results.length} result{results.length === 1 ? "" : "s"}</span>
          </summary>
          <div className="mt-4 grid grid-cols-1 gap-4 pb-2 sm:grid-cols-2">
            {renderSelect({ k: "location", label: "Location", opts: locationOptions, value: f.loc })}
            {renderSelect({ k: "category", label: "Category", opts: categoryOptions, value: f.cat })}
            {renderSelect({ k: "use", label: "Land use", opts: uses, value: f.use })}
            {renderSelect({ k: "budget", label: "Budget", opts: budgets, value: f.budget })}
            {renderSelect({ k: "size", label: "Land size", opts: sizes, value: f.size })}
            {renderSelect({ k: "status", label: "Availability", opts: availability, value: f.status })}
            {renderSelect({ k: "sort", label: "Sort by", opts: sorts, value: f.sort })}
          </div>
        </details>
        <div className="hidden gap-4 bg-white p-6 shadow-[var(--shadow-card)] lg:grid lg:grid-cols-7">
          {renderSelect({ k: "location", label: "Location", opts: locationOptions, value: f.loc })}
          {renderSelect({ k: "category", label: "Category", opts: categoryOptions, value: f.cat })}
          {renderSelect({ k: "use", label: "Land use", opts: uses, value: f.use })}
          {renderSelect({ k: "budget", label: "Budget", opts: budgets, value: f.budget })}
          {renderSelect({ k: "size", label: "Land size", opts: sizes, value: f.size })}
          {renderSelect({ k: "status", label: "Availability", opts: availability, value: f.status })}
          {renderSelect({ k: "sort", label: "Sort by", opts: sorts, value: f.sort })}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted" aria-live="polite">
          Showing <strong className="text-navy">{results.length}</strong> of {properties.length} opportunities
        </p>
        {active > 0 && (
          <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gold-700 hover:text-navy">
            <X className="h-3.5 w-3.5" aria-hidden /> Clear filters
          </button>
        )}
      </div>

      <div className="mt-6">
        <PropertyGrid properties={results} />
      </div>
    </div>
  );
}
