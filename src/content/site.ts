/**
 * Central business configuration.
 *
 * Everything here that is marked "UNVERIFIED" must be confirmed by Guntha Mantri
 * before launch. Contact details are read from environment variables so they can be
 * changed on the host (e.g. Vercel → Settings → Environment Variables) without code changes.
 * Empty values render as clearly-labelled placeholders and the related buttons fall back
 * to the on-site enquiry form, so nothing points to a fake number.
 */

export type BusinessRole = "advisor" | "owner" | "developer" | "aggregator" | "intermediary";

const env = (v: string | undefined) => (v && v.trim().length > 0 ? v.trim() : "");

export const site = {
  name: "Guntha Mantri",
  legalName: env(process.env.NEXT_PUBLIC_LEGAL_NAME), // UNVERIFIED – e.g. registered company / firm name
  tagline: "Land · Investment · Advisory",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) || "https://www.gunthamantri.com").replace(/\/$/, ""),
  locale: "en_IN",
  description:
    "Guntha Mantri helps buyers, investors and developers discover land opportunities across Mumbai 3.0 (KSC New Town region) and Navi Mumbai, with document-first due diligence and guided site visits.",

  /**
   * How the company participates in a transaction. Copy across the site adapts to this.
   * Do not set "owner" or "developer" unless that is legally accurate for the listed parcels.
   */
  role: (env(process.env.NEXT_PUBLIC_BUSINESS_ROLE) as BusinessRole) || "advisor",

  contact: {
    phone: env(process.env.NEXT_PUBLIC_PHONE), // e.g. +91 9XXXXXXXXX
    whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP) || "919763094046", // digits only incl. country code; confirmed by the owner 17 Dec 2026
    email: env(process.env.NEXT_PUBLIC_EMAIL) || "rathodkrishna759@gmail.com", // confirmed by the owner 18 Dec 2026
    address: env(process.env.NEXT_PUBLIC_ADDRESS),
    hours: env(process.env.NEXT_PUBLIC_BUSINESS_HOURS),
    mapQuery: env(process.env.NEXT_PUBLIC_MAP_QUERY), // address or "lat,lng" for the Google Map embed
  },

  /** MahaRERA agent registration – show only once a valid number is issued. */
  reraAgentNumber: env(process.env.NEXT_PUBLIC_RERA_AGENT_NO),

  social: {
    instagram: env(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    facebook: env(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
    youtube: env(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
    linkedin: env(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    x: env(process.env.NEXT_PUBLIC_SOCIAL_X),
  },

  brochureUrl: env(process.env.NEXT_PUBLIC_BROCHURE_URL), // PDF link; if empty the CTA collects a lead instead
  showDemoListings: env(process.env.NEXT_PUBLIC_SHOW_DEMO_LISTINGS) !== "false",
  copyrightYear: 2026,
} as const;

export const roleCopy: Record<BusinessRole, { short: string; long: string }> = {
  advisor: {
    short: "land advisory and sales",
    long: "We work as a land advisory and sales partner. Each listing states who the seller is and in what capacity we act.",
  },
  intermediary: {
    short: "land sales facilitation",
    long: "We facilitate land transactions between owners and buyers. Each listing states the seller and our role in that transaction.",
  },
  aggregator: {
    short: "land aggregation and sales",
    long: "We aggregate land parcels and present them to qualified buyers. Ownership status is disclosed for each listing.",
  },
  owner: {
    short: "land ownership and sales",
    long: "Selected parcels are held directly by the company. Ownership status is disclosed listing by listing.",
  },
  developer: {
    short: "land development and sales",
    long: "We plan and develop land. Approvals and registrations are disclosed project by project.",
  },
};

/** Desktop header shows `primary` items; the mobile menu shows all. */
export const nav = [
  { label: "About", href: "/about" },
  { label: "Land Opportunities", href: "/properties" },
  { label: "Mumbai 3.0", href: "/mumbai-3-0" },
  { label: "Navi Mumbai", href: "/navi-mumbai" },
  { label: "Locations", href: "/locations" },
  { label: "Categories", href: "/land-categories", mobileOnly: true },
  { label: "Buyer's Guide", href: "/buyers-guide" },
  { label: "Insights", href: "/blog" },
] as { label: string; href: string; mobileOnly?: boolean }[];

export const tel = () => (site.contact.phone ? `tel:${site.contact.phone.replace(/[^\d+]/g, "")}` : "");

/** WhatsApp number formatted for display, e.g. "+91 97630 94046". */
export function whatsappDisplay() {
  const d = (site.contact.whatsapp || "").replace(/\D/g, "");
  if (!d) return "";
  const local = d.length > 10 ? d.slice(-10) : d;
  const cc = d.length > 10 ? d.slice(0, d.length - 10) : "91";
  return `+${cc} ${local.slice(0, 5)} ${local.slice(5)}`;
}

/** Founder named in the footer and About page. */
export const founderName = "Dr. Shrikrishna Rathod";

export function whatsappLink(message: string) {
  if (!site.contact.whatsapp) return "";
  const n = site.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}

/**
 * Inbox that receives every website enquiry (via FormSubmit.co, no API key needed).
 * The first enquiry triggers a one-time "Activate form" email to this address that must be confirmed.
 * Set NEXT_PUBLIC_LEAD_EMAIL="off" to disable.
 */
export const leadEmail = (() => {
  const v = env(process.env.NEXT_PUBLIC_LEAD_EMAIL);
  return v === "off" ? "" : v || "rathodkrishna759@gmail.com";
})();

export const PLACEHOLDER = "To be confirmed";
