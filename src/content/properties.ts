import raw from "./properties.json";
import type { Property } from "@/lib/types";
import { site } from "./site";
import { toSqft } from "@/lib/format";

/**
 * Property data source.
 * Today: content/properties.json (edit and redeploy).
 * Later: swap getAllProperties() to read from Supabase / a headless CMS — every page
 * reads through these helpers, so no page code has to change.
 */
const all = raw as Property[];

export function getAllProperties(): Property[] {
  return all
    .filter((p) => site.showDemoListings || !p.isDemo)
    .sort((a, b) => b.listedAt.localeCompare(a.listedAt));
}

export const getProperty = (slug: string) => getAllProperties().find((p) => p.slug === slug);
export const getFeatured = () => getAllProperties().filter((p) => p.featured && p.status !== "sold");
export const propertiesForLocation = (key: string) => getAllProperties().filter((p) => p.location === key);
export const propertiesForLocations = (keys: string[]) => getAllProperties().filter((p) => keys.includes(p.location));
export const propertiesForCategory = (slug: string) => getAllProperties().filter((p) => p.categories.includes(slug));

export const statusLabel: Record<Property["status"], string> = {
  available: "Available",
  limited: "Limited availability",
  "under-offer": "Under offer",
  sold: "Sold",
  "coming-soon": "Coming soon",
};

export const landUseLabel: Record<Property["landUse"], string> = {
  residential: "Residential",
  commercial: "Commercial",
  agricultural: "Agricultural",
  industrial: "Industrial",
  mixed: "Mixed use",
  other: "Other",
};

export function priceValue(p: Property): number | null {
  if (p.price.onRequest) return null;
  if (p.price.total) return p.price.total;
  if (p.price.perGuntha) return p.price.perGuntha * (toSqft(p.availableArea ?? p.totalArea) / 1089);
  return null;
}
