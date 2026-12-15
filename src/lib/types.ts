export type AreaUnit = "guntha" | "acre" | "sqft";
export type Area = { value: number; unit: AreaUnit };

export type PropertyStatus = "available" | "limited" | "under-offer" | "sold" | "coming-soon";
export type LandUse = "residential" | "commercial" | "agricultural" | "industrial" | "mixed" | "other";

export type DocItem = {
  name: string;
  status: "verified" | "available-on-request" | "pending" | "not-applicable";
  note?: string;
};

export type Property = {
  id: string;
  slug: string;
  title: string;
  /** Demonstration records are labelled everywhere, noindexed, kept out of the sitemap and schema. */
  isDemo: boolean;
  featured?: boolean;
  status: PropertyStatus;
  location: string; // LocationKey
  locality: string;
  categories: string[]; // category slugs
  landUse: LandUse;
  totalArea: Area;
  availableArea?: Area;
  price: {
    onRequest: boolean;
    total?: number; // INR
    perGuntha?: number; // INR
    perSqft?: number; // INR
    note?: string;
  };
  summary: string;
  description: string[];
  images: { src: string; alt: string; isRepresentative?: boolean }[];
  droneVideoId?: string; // YouTube id
  accessRoad: string;
  nearbyInfrastructure: string[];
  landUseClassification: string;
  planningAuthority: string;
  surveyNumbers?: string;
  ownershipDisclosure: string;
  approvals: string;
  registration?: string;
  documentation: DocItem[];
  coordinates?: { lat: number; lng: number; approximate: boolean };
  listedAt: string; // ISO date
  brochureUrl?: string;
};
