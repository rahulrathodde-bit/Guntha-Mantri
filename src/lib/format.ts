import type { Area, AreaUnit } from "./types";

export const SQFT_PER_GUNTHA = 1089;
export const GUNTHA_PER_ACRE = 40;
export const SQFT_PER_ACRE = SQFT_PER_GUNTHA * GUNTHA_PER_ACRE; // 43,560

export function toSqft(a: Area): number {
  if (a.unit === "sqft") return a.value;
  if (a.unit === "guntha") return a.value * SQFT_PER_GUNTHA;
  return a.value * SQFT_PER_ACRE;
}
export const toGuntha = (a: Area) => toSqft(a) / SQFT_PER_GUNTHA;
export const toAcre = (a: Area) => toSqft(a) / SQFT_PER_ACRE;

const nf = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
export const num = (n: number) => nf.format(n);

const unitLabel: Record<AreaUnit, [string, string]> = {
  guntha: ["Guntha", "Guntha"],
  acre: ["Acre", "Acres"],
  sqft: ["sq ft", "sq ft"],
};

export function formatArea(a: Area): string {
  return `${num(a.value)} ${unitLabel[a.unit][a.value === 1 ? 0 : 1]}`;
}

/** Secondary representation, e.g. "≈ 4.5 acres · 1,96,020 sq ft" */
export function areaEquivalents(a: Area): string {
  const parts: string[] = [];
  if (a.unit !== "guntha") parts.push(`${num(toGuntha(a))} guntha`);
  if (a.unit !== "acre" && toAcre(a) >= 0.25) parts.push(`${num(toAcre(a))} acres`);
  if (a.unit !== "sqft") parts.push(`${num(Math.round(toSqft(a)))} sq ft`);
  return parts.join(" · ");
}

/** ₹ in Indian units: ₹45 L, ₹1.75 Cr */
export function formatINR(n: number): string {
  if (n >= 1e7) return `₹${num(+(n / 1e7).toFixed(2))} Cr`;
  if (n >= 1e5) return `₹${num(+(n / 1e5).toFixed(2))} L`;
  return `₹${num(n)}`;
}

export function formatDate(iso: string): string {
  return new Date(iso + (iso.length === 10 ? "T00:00:00+05:30" : "")).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
