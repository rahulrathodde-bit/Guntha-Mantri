import type { Post } from "./types";

export const blogCategories = [
  { slug: "mumbai-3-0-updates", name: "Mumbai 3.0 Updates" },
  { slug: "navi-mumbai-real-estate", name: "Navi Mumbai Real Estate" },
  { slug: "land-investment", name: "Land Investment" },
  { slug: "infrastructure-updates", name: "Infrastructure Updates" },
  { slug: "property-buying-guides", name: "Property Buying Guides" },
  { slug: "maharashtra-land-information", name: "Maharashtra Land Information" },
] as const;

/** Author names are placeholders until Guntha Mantri confirms who writes and reviews posts. */
const AUTHOR = "Guntha Mantri Research Desk";

export const posts: Post[] = [
  {
    slug: "navi-mumbai-airport-first-year-land-buyers",
    title: "Navi Mumbai Airport's First Year: What Land Buyers Should Take From It",
    seoTitle: "Navi Mumbai Airport First Year: Lessons for Land Buyers | Guntha Mantri",
    description: "Over four million passengers and 44 destinations in year one. What NMIA's opening year does and does not tell land buyers in the region.",
    category: "infrastructure-updates",
    author: AUTHOR,
    published: "2026-12-13",
    updated: "2026-12-13",
    readMinutes: 5,
    image: "/img/photos/navi-mumbai-airport-view.jpg",
    imageAlt: "Navi Mumbai skyline with the airport terminal and hills in the distance",
    sections: [
      {
        id: "numbers",
        heading: "The first-year numbers",
        blocks: [
          "Navi Mumbai International Airport began commercial operations on 25 December 2025. By December 2026 it had handled more than four million passengers and built a network of 44 destinations, according to reporting on its first year. International flights began in July 2026.",
          "The airport is designed for about 20 million passengers a year in its first phase, with later phases planned up to 90 million.",
        ],
      },
      {
        id: "what-it-means",
        heading: "What it means for land",
        blocks: [
          "An operating airport is no longer a promise, which changes how buyers and businesses look at the surrounding area. Hotels, logistics, offices and housing follow airports, but they follow them unevenly and over many years.",
          "For land, the more useful questions are local: which planning authority governs the parcel, whether it is in NAINA and at what town-planning stage, and whether aviation height limits or noise zones affect it.",
        ],
      },
      {
        id: "caution",
        heading: "A note of caution",
        blocks: [
          "Airport growth does not make every nearby parcel valuable. Legal access, permitted use and title still decide what land is worth. See our page on [land near Navi Mumbai International Airport](/locations/land-near-navi-mumbai-international-airport).",
        ],
      },
    ],
    relatedLocations: ["nmia", "ulwe", "naina"],
    relatedGuides: ["understanding-naina-and-planning-authorities"],
  },
  {
    slug: "mumbai-3-0-2026-master-plan-acquisition-compensation",
    title: "Mumbai 3.0 in 2026: Master Planner, Acquisition and Three Compensation Options",
    seoTitle: "Mumbai 3.0 2026 Update: Master Plan & Compensation | Guntha Mantri",
    description: "Where KSC New Town stands in 2026: Surbana Jurong's appointment, land acquisition and the three options MMRDA offers landowners.",
    category: "mumbai-3-0-updates",
    author: AUTHOR,
    published: "2026-09-02",
    updated: "2026-12-10",
    readMinutes: 6,
    image: "/img/photos/western-ghats-lohagad.jpg",
    imageAlt: "Green hills and a lake in the Western Ghats of Maharashtra (representative landscape)",
    sections: [
      {
        id: "where",
        heading: "Where things stand",
        blocks: [
          "KSC New Town, popularly called Mumbai 3.0, covers about 323 sq km and 124 villages in Uran, Pen and Panvel talukas. In 2026 the Maharashtra government cleared MMRDA's proposal to appoint Singapore's Surbana Jurong to prepare the master plan, and land acquisition began in parts of the region.",
        ],
      },
      {
        id: "compensation",
        heading: "The three compensation options",
        blocks: [
          { type: "ul", items: [
            "**Developed land**: 22.5% of the land returned as developed plots.",
            "**Monetary compensation**.",
            "**Development rights**: transferable development rights (TDR) or additional FSI.",
          ] },
          "Reports in 2026 noted that some villages opposed the acquisition, which slowed parts of the survey work.",
        ],
      },
      {
        id: "buyers",
        heading: "What buyers should do",
        blocks: [
          "Before buying land in any KSC village, check the official village list, the draft plan status for the survey number, and how the compensation options would apply. MMRDA has said meaningful returns are likely to take five to ten years.",
          "Read our [Mumbai 3.0 guide](/mumbai-3-0) and [KSC New Town page](/locations/land-opportunities-in-ksc-new-town).",
        ],
      },
    ],
    relatedLocations: ["ksc", "pen", "uran"],
    relatedGuides: ["understanding-mumbai-3-0"],
  },
  {
    slug: "atal-setu-how-the-sea-bridge-changed-the-land-map",
    title: "Atal Setu: How the Sea Bridge Changed the Land Map",
    seoTitle: "Atal Setu & Land Around Chirle, Ulwe and Uran | Guntha Mantri",
    description: "Atal Setu brought South Mumbai within easy reach of Chirle, Ulwe and Uran. How the bridge reshaped interest in land, and what still needs checking.",
    category: "navi-mumbai-real-estate",
    author: AUTHOR,
    published: "2026-11-05",
    updated: "2026-11-05",
    readMinutes: 5,
    image: "/img/photos/atal-setu.jpg",
    imageAlt: "Aerial view of Atal Setu, the Mumbai Trans Harbour Link, crossing Mumbai harbour",
    sections: [
      {
        id: "bridge",
        heading: "The bridge",
        blocks: [
          "Atal Setu, the Mumbai Trans Harbour Link, runs 21.8 km from Sewri in Mumbai to Chirle in Uran taluka. It opened in January 2024, the same month suburban rail services were extended to Uran.",
        ],
      },
      {
        id: "effect",
        heading: "What changed",
        blocks: [
          "Before the bridge, reaching Uran or Pen from South Mumbai meant a long road trip around the harbour. The bridge put Chirle, Ulwe, Dronagiri and the northern part of the KSC New Town region much closer in travel time, and land interest followed.",
        ],
      },
      {
        id: "check",
        heading: "What still needs checking",
        blocks: [
          "Proximity to an interchange is only valuable with legal access. Roadside land can be affected by widening or acquisition lines. See [land for sale in Chirle](/locations/land-for-sale-in-chirle) and [Uran](/locations/land-for-sale-in-uran).",
        ],
      },
    ],
    relatedLocations: ["chirle", "uran", "ulwe"],
  },
  {
    slug: "infrastructure-is-not-a-guarantee",
    title: "Infrastructure Is Not a Guarantee: A Realistic Way to Think About Land",
    seoTitle: "Land Investment Near New Infrastructure: A Realistic View | Guntha Mantri",
    description: "Airports, bridges and new towns can support land demand, but they do not guarantee returns. A practical framework for long-term land buyers.",
    category: "land-investment",
    author: AUTHOR,
    published: "2026-10-14",
    updated: "2026-10-14",
    readMinutes: 5,
    image: "/img/photos/farmland-aerial.jpg",
    imageAlt: "Drone view of farm plots and village roads (representative)",
    sections: [
      {
        id: "why",
        heading: "Why people buy land near infrastructure",
        blocks: [
          "New infrastructure changes how accessible a place is, and access is one of the things land buyers pay for. That logic is sound. The mistake is assuming the effect is automatic, quick or the same for every parcel.",
        ],
      },
      {
        id: "framework",
        heading: "A simple framework",
        blocks: [
          { type: "ol", items: [
            "**Status**: is the project operating, under construction, approved, or only proposed?",
            "**Fit**: does the parcel's permitted use benefit from that project?",
            "**Title**: is ownership clean enough to sell later?",
            "**Time**: can you hold the land for ten years or more if needed?",
            "**Cost**: what will you pay in stamp duty, fees, taxes and upkeep while you hold?",
          ] },
        ],
      },
      {
        id: "no-guarantees",
        heading: "No guarantees",
        blocks: [
          "Any offer of guaranteed or fixed returns on land should be treated with caution. Guntha Mantri does not promise returns or appreciation.",
        ],
      },
    ],
    relatedGuides: ["important-checks-before-buying-land", "land-due-diligence-checklist"],
  },
  {
    slug: "nri-buying-land-near-mumbai-questions",
    title: "Buying Land Near Mumbai as an NRI: The Questions to Ask First",
    seoTitle: "Can NRIs Buy Land Near Mumbai? Key Rules & Questions | Guntha Mantri",
    description: "NRIs can buy residential and commercial land in India but not agricultural land, plantations or farmhouses. Key questions before buying near Mumbai.",
    category: "property-buying-guides",
    author: AUTHOR,
    published: "2026-08-20",
    updated: "2026-08-20",
    readMinutes: 4,
    image: "/img/photos/development-plots-aerial.jpg",
    imageAlt: "Drone view of farmland beside a laid-out plotted development (representative)",
    sections: [
      {
        id: "rules",
        heading: "The basic rule",
        blocks: [
          "Under India's foreign-exchange rules, non-resident Indians and overseas citizens of India may buy residential and commercial property, including land, but not agricultural land, plantation property or farmhouses, except by inheritance.",
        ],
      },
      {
        id: "questions",
        heading: "Questions to ask",
        blocks: [
          { type: "ul", items: [
            "Is the land agricultural on the 7/12? If so, it is not eligible.",
            "Is there an NA order for residential or commercial use?",
            "Will payment come through proper banking channels?",
            "Who will hold the power of attorney for site visits and registration, and how narrow is it?",
          ] },
          "Read [NA land vs agricultural land](/buyers-guide/na-land-vs-agricultural-land) before shortlisting.",
        ],
      },
    ],
    relatedGuides: ["na-land-vs-agricultural-land", "how-to-buy-land-in-maharashtra"],
  },
  {
    slug: "maharashtra-digital-land-records-explained",
    title: "Maharashtra's Digital Land Records: 7/12, e-Ferfar and Registered Documents",
    seoTitle: "Maharashtra Online Land Records Explained | Guntha Mantri",
    description: "How to use Maharashtra's online land records: 7/12 and 8A extracts, digitally signed copies, mutation entries and searches of registered documents.",
    category: "maharashtra-land-information",
    author: AUTHOR,
    published: "2026-07-08",
    updated: "2026-07-08",
    readMinutes: 4,
    image: "/img/photos/paddy-field.jpg",
    imageAlt: "Green paddy field under monsoon clouds (representative)",
    sections: [
      {
        id: "records",
        heading: "What you can see online",
        blocks: [
          { type: "ul", items: [
            "7/12 and 8A extracts through the Mahabhumi land records portal.",
            "Digitally signed 7/12 copies that are valid for official use.",
            "Mutation (Ferfar) applications and status.",
            "Searches of registered documents through the Registration and Stamps department (IGR Maharashtra).",
          ] },
        ],
      },
      {
        id: "limits",
        heading: "The limits",
        blocks: [
          "Online records are a starting point, not the whole story. Older documents, unregistered agreements and court matters may not appear. A lawyer's title search and a physical survey remain essential.",
          "See [Understanding the 7/12 extract](/buyers-guide/understanding-7-12-extract).",
        ],
      },
    ],
    relatedGuides: ["understanding-7-12-extract", "understanding-land-titles"],
  },
];

export const postBySlug = (s: string) => posts.find((p) => p.slug === s);
export const categoryName = (s: string) => blogCategories.find((c) => c.slug === s)?.name ?? s;
export const sortedPosts = () => [...posts].sort((a, b) => b.published.localeCompare(a.published));
