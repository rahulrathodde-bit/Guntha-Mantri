export type Category = {
  slug: string;
  name: string;
  short: string;
  intendedUse: string;
  legal: string[];
  icon: "Home" | "Building2" | "Sprout" | "FileCheck2" | "Factory" | "Map" | "TrendingUp";
  guide: string;
};

export const categories: Category[] = [
  {
    slug: "residential-plots",
    name: "Residential Plots",
    short: "Plots meant for homes, bungalows or small residential projects.",
    intendedUse:
      "Building a home or bungalow, or a small residential building where the plan allows. Residential plots may be standalone parcels or part of an approved layout.",
    legal: [
      "The land must be lawfully non-agricultural (NA) for residential use, or fall in a residential zone of a development plan that permits building.",
      "If the plot is part of a layout, ask for the approved layout plan and check that roads and open spaces match it.",
      "A plotted project by a promoter may need MahaRERA registration. Ask for the registration number and check it on the MahaRERA website.",
    ],
    icon: "Home",
    guide: "na-land-vs-agricultural-land",
  },
  {
    slug: "commercial-land",
    name: "Commercial Land",
    short: "Land for shops, offices, hospitality, showrooms or services.",
    intendedUse:
      "Retail, offices, hotels, fuel stations, showrooms and service businesses, depending on what the zoning allows.",
    legal: [
      "Commercial use must be permitted by the zone in the applicable development plan, and usually requires NA permission for commercial use.",
      "Road width and frontage affect what can be built. Check road-widening lines and setbacks.",
      "Specific uses (for example fuel stations or hotels) need separate licences beyond land permissions.",
    ],
    icon: "Building2",
    guide: "understanding-land-zoning",
  },
  {
    slug: "agricultural-land",
    name: "Agricultural Land",
    short: "Farmland recorded for cultivation on the 7/12 extract.",
    intendedUse:
      "Farming, orchards and plantation. It is not automatically usable for houses, farmhouses or commercial buildings.",
    legal: [
      "Agricultural land cannot be used for residential, commercial or industrial building without conversion and the required permissions.",
      "Maharashtra law places restrictions on who may buy agricultural land. Buyers who are not agriculturists should take legal advice on eligibility before agreeing to buy.",
      "Check the 7/12 for crop entries, tenancy entries, loans and rights of others.",
    ],
    icon: "Sprout",
    guide: "na-land-vs-agricultural-land",
  },
  {
    slug: "na-plots",
    name: "NA Plots",
    short: "Land already converted to a non-agricultural use.",
    intendedUse:
      "Building for the specific non-agricultural use stated in the NA order: residential, commercial or industrial.",
    legal: [
      "Ask for the NA order (or the deemed-NA record where applicable) and check which use it permits. 'NA' alone does not mean any use is allowed.",
      "Check that NA charges and conversion fees have been paid.",
      "Building still needs plan approval from the competent planning authority.",
    ],
    icon: "FileCheck2",
    guide: "na-land-vs-agricultural-land",
  },
  {
    slug: "industrial-land",
    name: "Industrial Land",
    short: "Land for manufacturing, warehousing and logistics.",
    intendedUse: "Factories, warehouses, logistics parks and related uses, typically near ports, highways and industrial estates.",
    legal: [
      "Industrial use requires the correct zoning and NA (industrial) permission, or allotment in an industrial estate such as MIDC.",
      "MIDC plots are leasehold and transfers need MIDC approval.",
      "Environmental clearances and pollution-control consents may be needed depending on the activity.",
    ],
    icon: "Factory",
    guide: "understanding-land-zoning",
  },
  {
    slug: "large-land-parcels",
    name: "Large Land Parcels",
    short: "Contiguous holdings of several acres for developers and institutions.",
    intendedUse: "Townships, logistics parks, institutional campuses, or long-term holdings.",
    legal: [
      "Large parcels often combine several survey numbers and many co-owners. Every owner's consent and clear title is needed.",
      "Check for acquisition notifications, forest and CRZ boundaries, and public rights of way across the land.",
      "Ceiling, tenancy and other restrictions may apply to large agricultural holdings. Take legal advice.",
    ],
    icon: "Map",
    guide: "land-due-diligence-checklist",
  },
  {
    slug: "investment-land",
    name: "Investment Land",
    short: "Land bought mainly to hold, in regions where infrastructure is changing.",
    intendedUse:
      "A long-term holding. Investment land can be any category above, so the legal checks of that category apply.",
    legal: [
      "Returns are never guaranteed. Planned infrastructure can be delayed, re-routed or cancelled.",
      "Understand whether the land could be acquired or pooled under a planning scheme, and what compensation would apply.",
      "Keep a long time horizon and budget for holding costs, legal fees and taxes.",
    ],
    icon: "TrendingUp",
    guide: "important-checks-before-buying-land",
  },
];

export const categoryBySlug = (s: string) => categories.find((c) => c.slug === s);
