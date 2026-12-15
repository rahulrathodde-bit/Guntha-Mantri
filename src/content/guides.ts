import type { Article } from "./types";

/**
 * Land Buyer's Guide. General information only, written for Maharashtra.
 * Laws and procedures change: have each guide reviewed by a Maharashtra property
 * lawyer before launch and record the review date in `updated`.
 */
export const guides: Article[] = [
  {
    slug: "what-is-one-guntha",
    title: "What Is One Guntha?",
    seoTitle: "What Is One Guntha? Meaning, Size & History | Guntha Mantri",
    description: "One guntha is 1,089 square feet. Learn where the unit comes from, how it relates to acres and hectares, and why land in Maharashtra is still sold in gunthas.",
    updated: "2026-12-10",
    readMinutes: 4,
    image: "/img/photos/development-plots-aerial.jpg",
    imageAlt: "Drone view of farmland beside a laid-out plotted development (representative)",
    sections: [
      {
        id: "definition",
        heading: "The short answer",
        blocks: [
          "One **guntha** is **1,089 square feet**, which is about **101.17 square metres** or **121 square yards**. Forty gunthas make one acre.",
          "The unit is used across Maharashtra, Karnataka, Telangana and parts of Gujarat, especially for agricultural and peri-urban land. On a 7/12 extract, area is often shown in hectares and ares, but buyers and sellers still talk in gunthas.",
        ],
      },
      {
        id: "origin",
        heading: "Where the guntha comes from",
        blocks: [
          "The guntha traces back to the surveyor's chain introduced in the colonial land surveys. A guntha is a square of 33 feet by 33 feet, which is half a surveyor's chain on each side. That is why the number is 1,089 (33 × 33) rather than a round figure.",
        ],
      },
      {
        id: "equivalents",
        heading: "Common equivalents",
        blocks: [
          {
            type: "table",
            head: ["Unit", "Equals"],
            rows: [
              ["1 guntha", "1,089 sq ft · 101.17 sq m · 121 sq yd"],
              ["1 acre", "40 guntha · 43,560 sq ft"],
              ["1 hectare", "about 98.84 guntha · 2.471 acres"],
              ["1 are (on 7/12)", "100 sq m · about 0.99 guntha"],
            ],
          },
          "Use our [guntha to square feet converter](/buyers-guide/guntha-to-square-feet-conversion) for quick calculations.",
        ],
      },
      {
        id: "why-it-matters",
        heading: "Why it matters when you buy",
        blocks: [
          "Prices in the Mumbai 3.0 and Navi Mumbai belt are often quoted per guntha for land and per square foot for plots. Always convert both to the same unit before comparing offers, and confirm the area against the 7/12 extract and a measurement map, not just the brochure.",
        ],
      },
    ],
    relatedGuides: ["guntha-to-square-feet-conversion", "understanding-7-12-extract"],
  },
  {
    slug: "guntha-to-square-feet-conversion",
    title: "Guntha to Square Feet Conversion",
    seoTitle: "Guntha to Square Feet Converter & Table | Guntha Mantri",
    description: "Convert guntha to square feet, acres and square metres instantly, with a ready reference table for common plot sizes.",
    updated: "2026-12-10",
    readMinutes: 3,
    image: "/img/photos/development-plots-aerial.jpg",
    imageAlt: "Drone view of farmland beside a laid-out plotted development (representative)",
    sections: [
      {
        id: "formula",
        heading: "The formula",
        blocks: [
          "**Square feet = guntha × 1,089**. To go the other way, **guntha = square feet ÷ 1,089**. For acres, divide gunthas by 40.",
          { type: "callout", title: "Converter", text: "Use the interactive converter on this page to convert between guntha, square feet, acres, square metres and hectares." },
        ],
      },
      {
        id: "table",
        heading: "Quick reference table",
        blocks: [
          {
            type: "table",
            head: ["Guntha", "Square feet", "Square metres", "Acres"],
            rows: [
              ["1", "1,089", "101.17", "0.025"],
              ["2", "2,178", "202.34", "0.05"],
              ["5", "5,445", "505.86", "0.125"],
              ["10", "10,890", "1,011.71", "0.25"],
              ["20", "21,780", "2,023.43", "0.5"],
              ["40", "43,560", "4,046.86", "1"],
              ["80", "87,120", "8,093.71", "2"],
            ],
          },
        ],
      },
      {
        id: "tips",
        heading: "Conversion tips",
        blocks: [
          { type: "ul", items: [
            "7/12 extracts often show area in hectares (H) and ares (R). 1 hectare = 100 ares = 10,000 sq m.",
            "A price per guntha divided by 1,089 gives the equivalent price per square foot.",
            "Check whether an advertised area is the gross parcel or the net usable area after roads and setbacks.",
          ] },
        ],
      },
    ],
    relatedGuides: ["what-is-one-guntha", "understanding-7-12-extract"],
  },
  {
    slug: "how-to-buy-land-in-maharashtra",
    title: "How to Purchase Land in Maharashtra",
    seoTitle: "How to Buy Land in Maharashtra: Step-by-Step Process | Guntha Mantri",
    description: "A step-by-step overview of buying land in Maharashtra: eligibility, document checks, title search, agreement, stamp duty, registration and mutation.",
    updated: "2026-12-10",
    readMinutes: 7,
    image: "/img/photos/paddy-field.jpg",
    imageAlt: "Green paddy field under monsoon clouds (representative)",
    sections: [
      {
        id: "overview",
        heading: "Overview",
        blocks: [
          "Buying land is mostly about verifying that the seller can legally sell, that the land can be used for your purpose, and that the transfer is properly recorded. The steps below are a general outline. Your lawyer should tailor them to the specific parcel.",
        ],
      },
      {
        id: "steps",
        heading: "The steps",
        blocks: [
          { type: "ol", items: [
            "**Decide the purpose** (home, business, farming, holding). This decides which land category you need. See [land categories](/land-categories).",
            "**Check your eligibility**, especially for agricultural land, which carries purchase restrictions in Maharashtra. NRIs cannot buy agricultural land, plantations or farmhouses under Indian foreign-exchange rules.",
            "**Collect the documents**: current 7/12 extract, mutation entries, 8A extract, NA order if any, measurement map, and previous sale deeds.",
            "**Get a title search** for at least 30 years by an advocate, including searches at the Sub-Registrar's office.",
            "**Verify zoning and authority**: development plan or regional plan zone, and whether CIDCO, MMRDA, a municipal corporation or the Collector governs the land.",
            "**Inspect and measure on site**, ideally with a licensed surveyor, and confirm boundaries and access.",
            "**Publish a public notice** in newspapers inviting objections, if your lawyer advises it.",
            "**Sign the agreement and pay stamp duty** on the market value or consideration, whichever is higher, as per the ready reckoner.",
            "**Register the sale deed** at the Sub-Registrar's office within the time allowed.",
            "**Apply for mutation** so the 7/12 shows you as the new owner.",
          ] },
        ],
      },
      {
        id: "costs",
        heading: "Costs to budget",
        blocks: [
          "Stamp duty, registration fees, legal and survey fees, and any conversion charges. Stamp duty and registration rates depend on the area and change from time to time, so check current rates on the IGR Maharashtra website before finalising your budget.",
          { type: "callout", title: "Independent legal advice", text: "This guide is general information, not legal advice. Engage an independent property lawyer for every purchase." },
        ],
      },
    ],
    relatedGuides: ["land-due-diligence-checklist", "understanding-7-12-extract", "understanding-land-titles"],
  },
  {
    slug: "understanding-7-12-extract",
    title: "Understanding the 7/12 Extract",
    seoTitle: "7/12 Extract (Satbara Utara) Explained | Guntha Mantri",
    description: "What the 7/12 extract (Satbara Utara) shows, how to read Form VII and Form XII, where to get it online and what red flags to look for.",
    updated: "2026-12-10",
    readMinutes: 6,
    image: "/img/photos/paddy-field.jpg",
    imageAlt: "Green paddy field under monsoon clouds (representative)",
    sections: [
      {
        id: "what",
        heading: "What is a 7/12 extract?",
        blocks: [
          "The 7/12 extract, or **Satbara Utara**, is the record of rights for land in rural Maharashtra. It combines **Village Form VII**, which records ownership and rights, and **Village Form XII**, which records cultivation and crops. The village Talathi maintains it under the Maharashtra Land Revenue Code.",
          "You can view it online through the Maharashtra government's Mahabhumi portal, and download digitally signed copies for official use.",
        ],
      },
      {
        id: "read",
        heading: "How to read it",
        blocks: [
          { type: "ul", items: [
            "**Survey or Gat number** and sub-division (Hissa number): identifies the parcel.",
            "**Area** in hectares and ares, and any pot-kharaba (uncultivable) area.",
            "**Holder's name(s)**: everyone listed must join the sale or have their share accounted for.",
            "**Other rights**: loans, mortgages, tenancy, government dues, restrictions and court matters.",
            "**Mutation entry numbers**: point to the Ferfar register showing how ownership changed.",
            "**Form XII**: crops and cultivation, useful to see how the land has been used.",
          ] },
        ],
      },
      {
        id: "red-flags",
        heading: "Red flags",
        blocks: [
          { type: "ul", items: [
            "A seller whose name is not on the 7/12, or who shows only a power of attorney.",
            "Pending mutation entries or recent unexplained changes.",
            "Tenancy (kul) entries, 'Class II' or restricted-tenure remarks that need permission to sell.",
            "Bank charges or government dues in the 'other rights' column.",
          ] },
          "Always compare the 7/12 with the mutation entries, the 8A extract and the measurement map. See [the full due-diligence checklist](/buyers-guide/land-due-diligence-checklist).",
        ],
      },
    ],
    relatedGuides: ["understanding-property-cards", "land-due-diligence-checklist"],
  },
  {
    slug: "understanding-property-cards",
    title: "Understanding Property Cards",
    seoTitle: "Property Card (City Survey) Explained | Guntha Mantri",
    description: "In urban Maharashtra, the property card replaces the 7/12 as the record of rights. What it contains, where to get it, and how it differs from the 7/12.",
    updated: "2026-12-10",
    readMinutes: 4,
    image: "/img/photos/navi-mumbai-nerul.jpg",
    imageAlt: "Residential towers of Nerul in Navi Mumbai",
    sections: [
      {
        id: "what",
        heading: "What is a property card?",
        blocks: [
          "In areas that have been through a city survey, ownership is recorded on a **property card** maintained by the City Survey Office of the Land Records department, instead of a 7/12 extract. It identifies the land by its **CTS (City Survey) number**.",
        ],
      },
      {
        id: "contents",
        heading: "What it shows",
        blocks: [
          { type: "ul", items: [
            "CTS number, area and tenure.",
            "Holder's name and how the holding was acquired.",
            "Encumbrances and other rights.",
            "A history of changes in ownership.",
          ] },
        ],
      },
      {
        id: "difference",
        heading: "Property card or 7/12?",
        blocks: [
          "Land usually has one or the other. When land moves from rural to urban survey, the 7/12 may be closed and a property card opened. Check that the two records do not both show conflicting holders, and that the CTS number matches the sale documents.",
        ],
      },
    ],
    relatedGuides: ["understanding-7-12-extract", "understanding-land-titles"],
  },
  {
    slug: "na-land-vs-agricultural-land",
    title: "NA Land vs Agricultural Land",
    seoTitle: "NA Land vs Agricultural Land in Maharashtra | Guntha Mantri",
    description: "What non-agricultural (NA) land is, how it differs from agricultural land, who can buy each, and why agricultural land cannot simply be built on.",
    updated: "2026-12-10",
    readMinutes: 6,
    image: "/img/photos/farmland-aerial.jpg",
    imageAlt: "Drone view of farm plots and village roads (representative)",
    sections: [
      {
        id: "difference",
        heading: "The core difference",
        blocks: [
          "**Agricultural land** is meant for cultivation. **Non-agricultural (NA) land** has been permitted for a specific non-farm use such as residential, commercial or industrial.",
          "Agricultural land cannot be used for building homes, farmhouses or businesses just because it has been bought. The change of use needs permission under the Maharashtra Land Revenue Code, 1966, and building also needs plan approval from the planning authority.",
        ],
      },
      {
        id: "conversion",
        heading: "How conversion works",
        blocks: [
          "Amendments to the Land Revenue Code in recent years simplified conversion, including deemed conversion in areas covered by a final development plan or regional plan, on payment of conversion charges. Whether and how this applies depends on the zone and location of the land. Your lawyer and the Collector's office can confirm the route for a specific parcel.",
        ],
      },
      {
        id: "who-can-buy",
        heading: "Who can buy agricultural land",
        blocks: [
          "Maharashtra's tenancy law restricts the sale of agricultural land to people who are not agriculturists, with specific exceptions and permissions. NRIs and foreign citizens of Indian origin cannot buy agricultural land, plantations or farmhouses under foreign-exchange rules.",
          { type: "callout", title: "Take advice first", text: "Eligibility rules are technical. Ask an independent lawyer to confirm your eligibility before you pay any token amount for agricultural land." },
        ],
      },
      {
        id: "checks",
        heading: "What to check on an NA plot",
        blocks: [
          { type: "ul", items: [
            "The NA order and the use it permits.",
            "Payment of conversion and NA charges.",
            "Layout approval if the plot is part of a sub-division.",
            "That the area in the NA order matches the plot being sold.",
          ] },
        ],
      },
    ],
    relatedGuides: ["understanding-land-zoning", "how-to-buy-land-in-maharashtra"],
    relatedLocations: ["pen", "chirner", "panvel"],
  },
  {
    slug: "understanding-land-titles",
    title: "Understanding Land Titles",
    seoTitle: "Clear Land Title: What It Means & How to Check | Guntha Mantri",
    description: "What a clear and marketable land title means, how a title search works, and the documents that make up the chain of title.",
    updated: "2026-12-10",
    readMinutes: 5,
    image: "/img/photos/development-plots-aerial.jpg",
    imageAlt: "Drone view of farmland beside a laid-out plotted development (representative)",
    sections: [
      {
        id: "meaning",
        heading: "What 'clear title' means",
        blocks: [
          "A title is clear and marketable when the seller's ownership can be traced through a valid, unbroken chain of documents, with no undisclosed claims, charges or legal disputes that would stop a buyer from owning and using the land.",
        ],
      },
      {
        id: "chain",
        heading: "The chain of title",
        blocks: [
          { type: "ul", items: [
            "Previous sale deeds, gift deeds, partition deeds or wills.",
            "Mutation entries recording each change.",
            "Legal heirship documents where land passed by inheritance.",
            "Release deeds from co-owners or family members.",
            "Court orders, if ownership was decided by a court.",
          ] },
        ],
      },
      {
        id: "search",
        heading: "How a title search works",
        blocks: [
          "An advocate reviews the land records and searches the Sub-Registrar's records, usually for at least 30 years, for any registered transaction affecting the land. The result is a **title report** or **title certificate**. A title certificate is the lawyer's opinion. It is valuable, but it is not a government guarantee.",
          "Phrases such as '100% clear title' in advertising are marketing language. Ask to see the title report itself.",
        ],
      },
    ],
    relatedGuides: ["land-due-diligence-checklist", "understanding-7-12-extract"],
  },
  {
    slug: "land-due-diligence-checklist",
    title: "Land Due Diligence Checklist",
    seoTitle: "Land Due Diligence Checklist for Maharashtra | Guntha Mantri",
    description: "A practical due-diligence checklist for buying land in Maharashtra: ownership, zoning, access, encumbrances, acquisition and environmental checks.",
    updated: "2026-12-10",
    readMinutes: 6,
    image: "/img/photos/paddy-field.jpg",
    imageAlt: "Green paddy field under monsoon clouds (representative)",
    sections: [
      {
        id: "ownership",
        heading: "1. Ownership and title",
        blocks: [
          { type: "ul", items: [
            "Current 7/12 or property card, with all holders identified.",
            "Mutation entries and 8A extract.",
            "30-year title search and title report.",
            "Identity of every seller and consent of all co-owners.",
          ] },
        ],
      },
      {
        id: "use",
        heading: "2. Classification and zoning",
        blocks: [
          { type: "ul", items: [
            "Agricultural or NA, and the permitted use.",
            "Zone in the development plan or regional plan.",
            "Planning authority: CIDCO, MMRDA, municipal corporation, Collector, MIDC.",
          ] },
        ],
      },
      {
        id: "physical",
        heading: "3. Physical checks",
        blocks: [
          { type: "ul", items: [
            "Measurement by a licensed surveyor against the official map.",
            "Legal access road and its width.",
            "Encroachments, structures, graves, pipelines or power lines.",
            "Water, electricity and drainage availability.",
          ] },
        ],
      },
      {
        id: "restrictions",
        heading: "4. Restrictions and risks",
        blocks: [
          { type: "ul", items: [
            "Land acquisition notifications for roads, rail, port or new towns.",
            "Forest, eco-sensitive, CRZ and mangrove boundaries.",
            "Aviation height limits near the airport.",
            "Pending litigation, loans or government dues.",
          ] },
        ],
      },
      {
        id: "transaction",
        heading: "5. Transaction safeguards",
        blocks: [
          { type: "ul", items: [
            "Pay through banking channels only, never large cash amounts.",
            "Register the sale deed and apply for mutation promptly.",
            "Keep certified copies of every document.",
          ] },
          { type: "callout", title: "Download-ready", text: "Ask us for this checklist as a PDF when you book a site visit." },
        ],
      },
    ],
    relatedGuides: ["important-checks-before-buying-land", "understanding-land-titles"],
  },
  {
    slug: "understanding-land-zoning",
    title: "Understanding Land Zoning",
    seoTitle: "Land Zoning in Maharashtra: DP, RP & UDCPR Explained | Guntha Mantri",
    description: "How development plans, regional plans and the UDCPR decide what can be built on land in Maharashtra, and how to find a parcel's zone.",
    updated: "2026-12-10",
    readMinutes: 5,
    image: "/img/photos/navi-mumbai-nerul.jpg",
    imageAlt: "Residential towers of Nerul in Navi Mumbai",
    sections: [
      {
        id: "plans",
        heading: "Which plan applies?",
        blocks: [
          "Land use in Maharashtra is governed by **development plans** for cities and towns, **regional plans** for wider areas, and special plans prepared by authorities such as CIDCO or MMRDA for their notified areas. The **Unified Development Control and Promotion Regulations (UDCPR)** set building rules across most of the state.",
        ],
      },
      {
        id: "zones",
        heading: "Common zones",
        blocks: [
          { type: "ul", items: [
            "Residential, commercial and industrial zones.",
            "Agricultural or green zones, where building is limited.",
            "No-development zones, often on hills, near water or around protected areas.",
            "Reservations for roads, schools, parks and public uses.",
            "CRZ along the coast and creeks.",
          ] },
        ],
      },
      {
        id: "find",
        heading: "How to find the zone",
        blocks: [
          "Ask the planning authority for a **zone certificate** or **DP remarks** for the survey number. Do not rely on a seller's map or a brochure. In new planning areas like KSC New Town, plans may still be in draft, so the zone can change.",
        ],
      },
    ],
    relatedGuides: ["understanding-naina-and-planning-authorities", "na-land-vs-agricultural-land"],
  },
  {
    slug: "understanding-naina-and-planning-authorities",
    title: "Understanding NAINA and Other Planning Authorities",
    seoTitle: "NAINA, CIDCO, MMRDA: Who Plans Navi Mumbai & Mumbai 3.0? | Guntha Mantri",
    description: "A clear guide to the authorities that plan land around Navi Mumbai and Mumbai 3.0: CIDCO, NAINA, MMRDA as NTDA for KSC New Town, municipal corporations and the Collector.",
    updated: "2026-12-10",
    readMinutes: 6,
    image: "/img/photos/navi-mumbai-airport-view.jpg",
    imageAlt: "Navi Mumbai skyline with the airport terminal and hills in the distance",
    sections: [
      {
        id: "why",
        heading: "Why the authority matters",
        blocks: [
          "The planning authority decides what can be built, how land is acquired or pooled, and which office approves your plans. In the Navi Mumbai region several authorities sit side by side.",
        ],
      },
      {
        id: "who",
        heading: "Who does what",
        blocks: [
          {
            type: "table",
            head: ["Authority", "Area", "What buyers should know"],
            rows: [
              ["CIDCO", "Navi Mumbai nodes (e.g. Ulwe, Dronagiri, Kharghar)", "Most node plots are leasehold. Transfers follow CIDCO procedures."],
              ["CIDCO as SPA for NAINA", "Navi Mumbai Airport Influence Notified Area", "Development through town planning schemes. Check the TPS stage."],
              ["MMRDA as NTDA", "KSC New Town (Mumbai 3.0), 124 villages in Uran, Pen, Panvel", "Master plan in preparation; acquisition and compensation options announced."],
              ["Municipal corporations", "e.g. Panvel, Navi Mumbai", "Development plan and building permissions within limits."],
              ["Collector / Revenue Dept", "Rural areas outside special authorities", "Land records, NA permissions, regional plan."],
              ["MIDC", "Industrial estates", "Leasehold industrial plots; transfers need MIDC approval."],
            ],
          },
        ],
      },
      {
        id: "naina",
        heading: "NAINA in brief",
        blocks: [
          "NAINA was notified in 2013 to plan the area influenced by the new airport, with CIDCO as special planning authority. Development is mostly through town planning schemes: owners give part of their land for roads and amenities and receive a reconstituted final plot.",
        ],
      },
      {
        id: "ksc",
        heading: "KSC New Town in brief",
        blocks: [
          "KSC New Town is a separate area. See [Understanding Mumbai 3.0](/buyers-guide/understanding-mumbai-3-0) and our [Mumbai 3.0 guide](/mumbai-3-0).",
        ],
      },
    ],
    relatedLocations: ["naina", "nmia", "ksc"],
    relatedGuides: ["understanding-mumbai-3-0", "understanding-land-zoning"],
  },
  {
    slug: "understanding-mumbai-3-0",
    title: "Understanding Mumbai 3.0",
    seoTitle: "What Is Mumbai 3.0 (Third Mumbai / KSC New Town)? | Guntha Mantri",
    description: "Mumbai 3.0, Third Mumbai and Tisari Mumbai all refer to KSC New Town in Raigad. Area, villages, authority, master plan, compensation and realistic timelines.",
    updated: "2026-12-10",
    readMinutes: 6,
    image: "/img/photos/western-ghats-lohagad.jpg",
    imageAlt: "Green hills and a lake in the Western Ghats of Maharashtra (representative landscape)",
    sections: [
      {
        id: "names",
        heading: "One place, several names",
        blocks: [
          "**Mumbai 3.0**, **Third Mumbai** and **Tisari Mumbai** are popular names for the **Karnala–Sai–Chirner (KSC) New Town**. Mumbai is the first city, Navi Mumbai the second, and this planned area in Raigad district is pitched as the third.",
        ],
      },
      {
        id: "facts",
        heading: "Key facts",
        blocks: [
          { type: "ul", items: [
            "About **323 sq km**, covering **124 villages** in Uran, Pen and Panvel talukas.",
            "**MMRDA** is the New Town Development Authority.",
            "**Surbana Jurong** (Singapore) has been appointed to prepare the master plan.",
            "Public reporting puts the developable area at roughly **104 sq km**, after excluding villages, forests and green areas.",
            "Land acquisition began in 2026, with landowner options of 22.5% developed land, monetary compensation or development rights (TDR/FSI).",
          ] },
        ],
      },
      {
        id: "realistic",
        heading: "A realistic view",
        blocks: [
          "New towns take decades. MMRDA itself has said meaningful returns are unlikely for five to ten years. Plans can change during approval, and land inside the area may be acquired or pooled. Buying near or inside the region is a long-term decision that should be based on documents, not headlines.",
          "Read more on our [Mumbai 3.0 investment and location guide](/mumbai-3-0).",
        ],
      },
    ],
    relatedLocations: ["ksc", "pen", "uran", "chirner"],
    relatedGuides: ["understanding-naina-and-planning-authorities", "land-due-diligence-checklist"],
  },
  {
    slug: "important-checks-before-buying-land",
    title: "Important Checks Before Purchasing Land",
    seoTitle: "12 Checks Before You Buy Land Near Mumbai | Guntha Mantri",
    description: "Twelve practical checks to make before paying a token amount for land in the Mumbai 3.0 and Navi Mumbai region.",
    updated: "2026-12-10",
    readMinutes: 5,
    image: "/img/photos/konkan-village-hills.jpg",
    imageAlt: "A Konkan village between wooded hills and a river (representative landscape)",
    sections: [
      {
        id: "checks",
        heading: "Before you pay a token",
        blocks: [
          { type: "ol", items: [
            "The seller's name is on the 7/12 or property card.",
            "All co-owners will sign.",
            "The land category matches your intended use.",
            "The zone in the applicable plan allows that use.",
            "There is legal, usable access to the land.",
            "No acquisition notification affects it.",
            "No forest, CRZ, mangrove or eco-sensitive restriction applies, or you understand it.",
            "No loans, charges or litigation are recorded.",
            "The area on the ground matches the records.",
            "For projects, the MahaRERA registration is valid.",
            "Payment terms and the refund policy for the token are in writing.",
            "You have independent legal advice.",
          ] },
        ],
      },
      {
        id: "claims",
        heading: "Claims to question",
        blocks: [
          "Be careful with phrases such as 'guaranteed returns', 'zero risk', 'government approved' or '100% legal'. Ask for the specific document that supports any claim.",
        ],
      },
    ],
    relatedGuides: ["land-due-diligence-checklist", "how-to-buy-land-in-maharashtra"],
  },
];

export const guideBySlug = (s: string) => guides.find((g) => g.slug === s);
