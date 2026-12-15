/**
 * Location landing pages. Each page has its own research-based copy.
 * Facts were checked against public reporting in December 2026; re-check before
 * publishing new claims and keep wording conditional where plans are not final.
 */

export type LocationKey =
  | "panvel"
  | "uran"
  | "pen"
  | "ulwe"
  | "dronagiri"
  | "chirner"
  | "chirle"
  | "nmia"
  | "ksc"
  | "naina";

export type Hub = "mumbai-3-0" | "navi-mumbai";

export type LocationPage = {
  key: LocationKey;
  slug: string;
  name: string;
  nav: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  hub: Hub;
  image: string;
  imageAlt: string;
  map: { lat: number; lng: number; zoom: number; label: string };
  tagline: string;
  intro: string[];
  context: string[];
  connectivity: { label: string; detail: string }[];
  infrastructure: string[];
  buyerNotes: string[];
  faqs: { q: string; a: string }[];
  guides: string[];
  nearby: LocationKey[];
};

export const locations: LocationPage[] = [
  {
    key: "panvel",
    slug: "land-for-sale-in-panvel",
    name: "Panvel",
    nav: "Panvel",
    h1: "Land for Sale in Panvel",
    seoTitle: "Land for Sale in Panvel | Plots & Land Parcels | Guntha Mantri",
    metaDescription:
      "Explore land opportunities in Panvel, the junction town between Mumbai, Pune and the Konkan. Connectivity, planning context, buyer checks and current listings.",
    hub: "navi-mumbai",
    image: "/img/photos/navi-mumbai-nerul.jpg",
    imageAlt: "Residential towers of Nerul in Navi Mumbai",
    map: { lat: 18.9894, lng: 73.1175, zoom: 12, label: "Panvel" },
    tagline: "The junction town where Mumbai, Pune and the Konkan meet.",
    intro: [
      "Panvel has been a crossroads for centuries, and it still is. The Mumbai–Pune Expressway begins at its doorstep, the Mumbai–Goa highway runs south from it, and Panvel railway station is one of the busiest junctions on the Central and Konkan routes.",
      "For land buyers, Panvel is less a single market than a set of very different ones: land inside the Panvel Municipal Corporation limits, CIDCO nodes such as Kamothe, Kalamboli and Kharghar, villages in the NAINA planning area, and rural land further out towards Karnala and the Matheran foothills.",
    ],
    context: [
      "The Panvel Municipal Corporation was formed in 2016 and covers the city and several surrounding villages. Large parts of the taluka outside the corporation fall under CIDCO as the special planning authority for NAINA, the Navi Mumbai Airport Influence Notified Area.",
      "This mix matters. The same distance from Panvel station can mean a municipal development plan, a NAINA town planning scheme or a revenue-village 7/12 record, each with different rules for building, sub-division and use.",
    ],
    connectivity: [
      { label: "Rail", detail: "Panvel junction links the Harbour line to Mumbai CSMT, Central line services and long-distance Konkan and Pune trains." },
      { label: "Expressway", detail: "The Mumbai–Pune Expressway starts at Kalamboli, next to Panvel." },
      { label: "Highways", detail: "NH-48 and the Mumbai–Goa highway (NH-66) pass through the taluka." },
      { label: "Air", detail: "Navi Mumbai International Airport, which opened for commercial flights on 25 December 2025, lies just west of Panvel." },
      { label: "Metro", detail: "Navi Mumbai Metro Line 1 (Belapur–Pendhar) runs through Kharghar towards Taloja." },
    ],
    infrastructure: [
      "Navi Mumbai International Airport (domestic and, since July 2026, international flights)",
      "Panvel railway junction and the Panvel–Karjat suburban rail corridor under development",
      "Taloja MIDC industrial area to the north-east",
      "Karnala Bird Sanctuary and fort to the south, a protected zone with its own restrictions",
    ],
    buyerNotes: [
      "Confirm which authority governs the survey number: Panvel Municipal Corporation, CIDCO (NAINA) or the Collector.",
      "Land close to the sanctuary, hills or water bodies can carry eco-sensitive or no-development restrictions. Check zoning before pricing.",
      "Plot sizes in Panvel's outskirts are often quoted in guntha. One guntha is 1,089 sq ft.",
    ],
    faqs: [
      {
        q: "Is all land around Panvel part of NAINA?",
        a: "No. Some villages are within the Panvel Municipal Corporation, some within CIDCO nodes, some in NAINA and others are ordinary revenue villages. The applicable authority must be confirmed for each survey number.",
      },
      {
        q: "Can I build a bungalow on agricultural land near Panvel?",
        a: "Not without the necessary conversion and building permissions. Agricultural land must be lawfully converted to non-agricultural use, and the building plan approved by the competent authority.",
      },
      {
        q: "How far is Panvel from the new airport?",
        a: "The airport sits immediately west of Panvel. Actual drive time depends on the route and the parcel's location, so we share it per property after a site visit.",
      },
    ],
    guides: ["na-land-vs-agricultural-land", "understanding-naina-and-planning-authorities", "land-due-diligence-checklist"],
    nearby: ["nmia", "naina", "ulwe"],
  },
  {
    key: "uran",
    slug: "land-for-sale-in-uran",
    name: "Uran",
    nav: "Uran",
    h1: "Land for Sale in Uran",
    seoTitle: "Land for Sale in Uran | Port-Region Land Opportunities | Guntha Mantri",
    metaDescription:
      "Land opportunities in Uran, home to JNPA and newly linked by Atal Setu and the Kharkopar–Uran rail line. Planning context, connectivity and buyer checks.",
    hub: "mumbai-3-0",
    image: "/img/photos/port-cranes.jpg",
    imageAlt: "Container cranes and a cargo ship at a port terminal (representative)",
    map: { lat: 18.8772, lng: 72.9397, zoom: 12, label: "Uran" },
    tagline: "A port economy, newly connected to Mumbai by bridge and rail.",
    intro: [
      "Uran sits on the eastern shore of Mumbai harbour. For decades it was known for one thing: Jawaharlal Nehru Port (JNPA), India's busiest container port, and the warehousing and logistics that grew around it.",
      "Two projects changed how close Uran feels to Mumbai. Atal Setu, opened in January 2024, lands at Chirle on Uran's doorstep. The same month, suburban rail services were extended from Kharkopar to Uran. Several Uran villages also fall inside the KSC New Town (Mumbai 3.0) planning region.",
    ],
    context: [
      "Uran taluka includes CIDCO's Dronagiri node, port-owned land, salt-pan and wetland areas, and many revenue villages. Part of the taluka is included in the 124 villages of the KSC New Town region, for which MMRDA is the New Town Development Authority.",
      "Coastal Regulation Zone (CRZ) rules, mangrove protection and port-related acquisitions are a real factor here. A parcel that looks dry and flat on the ground can carry restrictions that only appear on CRZ and development-plan maps.",
    ],
    connectivity: [
      { label: "Sea bridge", detail: "Atal Setu (Mumbai Trans Harbour Link), 21.8 km from Sewri to Chirle, opened in January 2024." },
      { label: "Rail", detail: "Kharkopar–Uran suburban rail services began in January 2024, with stations including Dronagiri and Uran." },
      { label: "Port", detail: "JNPA and its road network (NH-348 / JNPT road) connect Uran to Navi Mumbai and the expressway." },
      { label: "Air", detail: "Navi Mumbai International Airport is to the north-east, across Ulwe." },
    ],
    infrastructure: [
      "Jawaharlal Nehru Port Authority (JNPA) and container freight stations",
      "Dronagiri node (CIDCO), including logistics and residential sectors",
      "Kharkopar–Uran rail line",
      "KSC New Town planning region (selected villages)",
    ],
    buyerNotes: [
      "Ask for a CRZ and mangrove buffer check on every coastal parcel.",
      "Check whether the survey number is under any port, highway or rail acquisition notification.",
      "If the village is part of KSC New Town, understand the compensation options MMRDA has announced before buying.",
    ],
    faqs: [
      {
        q: "Is Uran part of Mumbai 3.0?",
        a: "Some Uran villages are within the KSC New Town (Mumbai 3.0) planning region, which covers 124 villages across Uran, Pen and Panvel talukas. Not every village in Uran is included, so inclusion must be checked village by village.",
      },
      {
        q: "What kind of land is common in Uran?",
        a: "Logistics and warehousing land near the port, agricultural land in the interior villages, and CIDCO-allotted plots within Dronagiri. Each has different ownership and transfer rules.",
      },
      {
        q: "Does Atal Setu reach Uran?",
        a: "Atal Setu ends at Chirle in Uran taluka, where it connects to the JNPA road network and onward routes towards Ulwe, the airport and Panvel.",
      },
    ],
    guides: ["understanding-mumbai-3-0", "land-due-diligence-checklist", "important-checks-before-buying-land"],
    nearby: ["dronagiri", "chirle", "chirner", "ksc"],
  },
  {
    key: "pen",
    slug: "land-for-sale-in-pen",
    name: "Pen",
    nav: "Pen",
    h1: "Land for Sale in Pen",
    seoTitle: "Land for Sale in Pen, Raigad | Pen Land Investment | Guntha Mantri",
    metaDescription:
      "Discover land in Pen, Raigad: a market town on the Mumbai–Goa highway with villages in the KSC New Town region. Context, connectivity, buyer checks and listings.",
    hub: "mumbai-3-0",
    image: "/img/photos/konkan-village-hills.jpg",
    imageAlt: "A Konkan village between wooded hills and a river (representative landscape)",
    map: { lat: 18.7379, lng: 73.096, zoom: 12, label: "Pen" },
    tagline: "A market town on the Konkan road, with space to grow.",
    intro: [
      "Pen is an old market town in Raigad district, best known across Maharashtra for its Ganesh idol workshops. It sits on the Mumbai–Goa highway, about where the Konkan begins to open out south of Panvel.",
      "Pen taluka offers what is now scarce closer to Mumbai: larger parcels, agricultural land, farmhouse land and room for long-term holdings. Several Pen villages are also included in the KSC New Town (Mumbai 3.0) planning region.",
    ],
    context: [
      "The KSC New Town region spans villages in Uran, Pen and Panvel talukas. MMRDA, as the New Town Development Authority, has appointed Singapore-based Surbana Jurong to prepare the master plan. Land acquisition for the new town began in 2026.",
      "Outside the new-town villages, land in Pen is mostly governed by the Collector, Raigad and the regional plan. Agricultural, NA, gaothan and forest-adjacent land are all common, so classification is the first thing to check.",
    ],
    connectivity: [
      { label: "Highway", detail: "On the Mumbai–Goa highway (NH-66), which is being widened in stages." },
      { label: "Rail", detail: "Pen station is on the Panvel–Roha line, with passenger and Konkan-bound services." },
      { label: "Bridge", detail: "Atal Setu at Chirle shortens the drive from South Mumbai to the Pen–Uran belt." },
      { label: "Planned corridor", detail: "The Virar–Alibaug Multimodal Corridor is planned to pass through the region; alignment and timing should be checked for any specific parcel." },
    ],
    infrastructure: [
      "Mumbai–Goa highway (NH-66) widening",
      "Panvel–Roha rail corridor",
      "KSC New Town planning region (selected Pen villages)",
      "Hetavane dam and the Bhogavati river, which shape water availability locally",
    ],
    buyerNotes: [
      "Check whether the village is listed in the KSC New Town notification, and if so, what that means for permitted use and acquisition.",
      "Forest, eco-sensitive and river-adjacent land is common around Pen. Ask for zoning and boundary confirmation.",
      "Large parcels often have several co-owners on the 7/12. All owners must consent to a sale.",
    ],
    faqs: [
      {
        q: "Is Pen a good place for long-term land investment?",
        a: "Pen has improving connectivity and some villages are in the Mumbai 3.0 planning region, but land values depend on the specific parcel, access and permitted use. No appreciation is guaranteed, and timelines for new-town development are long.",
      },
      {
        q: "Are farmhouse plots in Pen NA plots?",
        a: "Not necessarily. Many 'farmhouse plots' are agricultural land. Check the 7/12 and ask for the NA order if the plot is described as non-agricultural.",
      },
      {
        q: "Which Pen villages are in KSC New Town?",
        a: "The list is set by the government notification and MMRDA. We verify inclusion for each parcel against the official village list rather than relying on marketing material.",
      },
    ],
    guides: ["understanding-mumbai-3-0", "understanding-7-12-extract", "how-to-buy-land-in-maharashtra"],
    nearby: ["ksc", "chirner", "uran"],
  },
  {
    key: "ulwe",
    slug: "land-for-sale-in-ulwe",
    name: "Ulwe",
    nav: "Ulwe",
    h1: "Land Opportunities in Ulwe",
    seoTitle: "Ulwe Land Opportunities | Plots near Airport & Atal Setu | Guntha Mantri",
    metaDescription:
      "Ulwe is the CIDCO node between Navi Mumbai's new airport and Atal Setu. Learn the planning context, connectivity and what to check before buying land or plots.",
    hub: "navi-mumbai",
    image: "/img/photos/navi-mumbai-airport-view.jpg",
    imageAlt: "Navi Mumbai skyline with the airport terminal and hills in the distance",
    map: { lat: 18.97, lng: 73.025, zoom: 13, label: "Ulwe" },
    tagline: "The node between the runway and the sea bridge.",
    intro: [
      "Ulwe is a planned CIDCO node on the southern edge of Navi Mumbai. It sits right next to the Navi Mumbai International Airport and a short drive from the Chirle end of Atal Setu.",
      "Most land in Ulwe itself is CIDCO-planned, which means plots are typically leasehold and transfer through CIDCO procedures. The surrounding villages are where freehold land opportunities usually appear.",
    ],
    context: [
      "CIDCO planned Ulwe as a residential and commercial node, and much of it was allotted to project-affected families under its 12.5% scheme. These plots can be bought and sold, but the transfer must follow CIDCO's rules.",
      "Because Ulwe is so close to the airport, height limits set for aviation safety apply in parts of the area. These affect how much can be built on a plot.",
    ],
    connectivity: [
      { label: "Air", detail: "Directly adjoins Navi Mumbai International Airport." },
      { label: "Sea bridge", detail: "Close to the Chirle landing of Atal Setu towards Sewri." },
      { label: "Rail", detail: "Bamandongri and Kharkopar stations on the Nerul/Belapur–Uran line." },
      { label: "Roads", detail: "Ulwe coastal road and links to Palm Beach Road and NH-348." },
    ],
    infrastructure: [
      "Navi Mumbai International Airport",
      "Atal Setu (Chirle interchange)",
      "Nerul/Belapur–Uran rail line",
      "Planned airport-area roads and metro connections (check current status)",
    ],
    buyerNotes: [
      "For CIDCO plots, ask for the allotment letter, lease deed and CIDCO transfer permission history.",
      "Check aviation height restrictions before valuing a plot for construction.",
      "For land in villages near Ulwe, confirm whether it falls under NAINA, KSC New Town or another authority.",
    ],
    faqs: [
      {
        q: "Is land in Ulwe freehold?",
        a: "Most plots inside the Ulwe node are CIDCO leasehold. Freehold land is more typical in revenue villages outside the node. The documents differ and so does the transfer process.",
      },
      {
        q: "What is a 12.5% scheme plot?",
        a: "A plot CIDCO allotted to families whose land was acquired for Navi Mumbai's development. Such plots can be traded but are subject to CIDCO conditions and transfer charges.",
      },
      {
        q: "Do airport height limits affect plots in Ulwe?",
        a: "In parts of Ulwe, yes. Aviation height clearances limit building height around the airport. The limit for a specific plot should be checked before purchase.",
      },
    ],
    guides: ["understanding-land-titles", "understanding-land-zoning", "land-due-diligence-checklist"],
    nearby: ["nmia", "chirle", "panvel"],
  },
  {
    key: "dronagiri",
    slug: "land-for-sale-in-dronagiri",
    name: "Dronagiri",
    nav: "Dronagiri",
    h1: "Land Opportunities in Dronagiri",
    seoTitle: "Dronagiri Land & Plots | Port-Side Node in Uran | Guntha Mantri",
    metaDescription:
      "Dronagiri is CIDCO's port-side node near JNPA in Uran. Understand leasehold plots, logistics land, rail links and what to verify before you buy.",
    hub: "navi-mumbai",
    image: "/img/photos/port-cranes.jpg",
    imageAlt: "Container cranes and a cargo ship at a port terminal (representative)",
    map: { lat: 18.863, lng: 72.956, zoom: 13, label: "Dronagiri" },
    tagline: "Navi Mumbai's port-side node, built around logistics.",
    intro: [
      "Dronagiri is the CIDCO node closest to Jawaharlal Nehru Port. It was planned to house the people and businesses that serve the port, and it now has its own station on the Kharkopar–Uran rail line.",
      "Interest in Dronagiri has grown with Atal Setu and the rail extension, both opened in January 2024. For buyers, the key point is that most land inside the node is CIDCO-allotted and leasehold.",
    ],
    context: [
      "Like Ulwe, Dronagiri includes a large number of 12.5% scheme plots allotted to project-affected families. Commercial, residential and logistics sectors are laid out by CIDCO.",
      "Areas around the node include wetlands and mangroves along the creek. Some land is affected by CRZ rules and by environmental litigation over wetland protection, so due diligence matters.",
    ],
    connectivity: [
      { label: "Rail", detail: "Dronagiri station on the Kharkopar–Uran line (services from January 2024)." },
      { label: "Port", detail: "Adjacent to JNPA and its container freight stations." },
      { label: "Sea bridge", detail: "Atal Setu via the Chirle interchange." },
      { label: "Roads", detail: "NH-348 and the JNPA road network towards Panvel and the expressway." },
    ],
    infrastructure: [
      "JNPA container terminals and logistics parks",
      "Dronagiri railway station",
      "Atal Setu",
      "Proximity to KSC New Town villages to the south",
    ],
    buyerNotes: [
      "Ask for the CIDCO allotment, lease and transfer documents for node plots.",
      "Check wetland, mangrove and CRZ status for any land near the creek.",
      "Commercial and logistics use depends on CIDCO's sector plan. Confirm permitted use in writing.",
    ],
    faqs: [
      {
        q: "Who governs land in Dronagiri?",
        a: "Inside the node, CIDCO is the planning authority. Land outside the node may fall under other authorities, including MMRDA for KSC New Town villages.",
      },
      {
        q: "Is Dronagiri good for warehousing land?",
        a: "Its location next to JNPA makes it relevant for logistics, but permitted use, access and environmental status vary by plot and must be checked individually.",
      },
    ],
    guides: ["understanding-land-titles", "understanding-land-zoning", "important-checks-before-buying-land"],
    nearby: ["uran", "chirle", "ulwe"],
  },
  {
    key: "chirner",
    slug: "land-for-sale-in-chirner",
    name: "Chirner",
    nav: "Chirner",
    h1: "Land for Sale in Chirner",
    seoTitle: "Chirner Plots & Land | The 'C' in KSC New Town | Guntha Mantri",
    metaDescription:
      "Chirner in Uran taluka gives its name to Karnala–Sai–Chirner (KSC) New Town. History, planning context, access and checks for buying land in Chirner.",
    hub: "mumbai-3-0",
    image: "/img/photos/paddy-field.jpg",
    imageAlt: "Green paddy field under monsoon clouds (representative)",
    map: { lat: 18.86, lng: 73.03, zoom: 13, label: "Chirner" },
    tagline: "The village that gave Mumbai 3.0 its name.",
    intro: [
      "Chirner is a village in Uran taluka, set among fields and low hills east of the port belt. It is one of the three places, with Karnala and Sai, that give the Karnala–Sai–Chirner (KSC) New Town its name.",
      "Chirner also has a place in India's freedom struggle: in September 1930, villagers here joined the Jungle Satyagraha against forest laws, and the event is still commemorated locally.",
    ],
    context: [
      "Because Chirner sits within the KSC New Town region, land here is linked to MMRDA's planning for Mumbai 3.0. The master plan is being prepared, and land acquisition for the new town has begun in parts of the region.",
      "MMRDA has announced options for landowners whose land is taken for the new town, including developed land, monetary compensation and development rights. Buyers should understand how these apply before buying in any new-town village.",
    ],
    connectivity: [
      { label: "Road", detail: "Linked by road to Uran, Panvel and the JNPA network." },
      { label: "Sea bridge", detail: "Atal Setu's Chirle end is a short drive away." },
      { label: "Rail", detail: "Nearest suburban stations are on the Kharkopar–Uran line." },
    ],
    infrastructure: [
      "KSC New Town planning region",
      "Atal Setu (Chirle)",
      "JNPA and the Uran logistics belt",
    ],
    buyerNotes: [
      "Ask whether the specific survey number is earmarked in the draft or final KSC plan.",
      "Hill and forest-adjacent land is common. Confirm classification and any forest boundary.",
      "Expect agricultural classification on most land; plan for conversion only if permitted.",
    ],
    faqs: [
      {
        q: "Why is Mumbai 3.0 called KSC New Town?",
        a: "KSC stands for Karnala, Sai and Chirner, three places in the region. Chirner is in Uran taluka.",
      },
      {
        q: "Can land in Chirner be acquired for the new town?",
        a: "Land in new-town villages may be acquired or pooled according to MMRDA's plan. The outcome for a specific parcel depends on the final plan, so check before buying.",
      },
    ],
    guides: ["understanding-mumbai-3-0", "understanding-7-12-extract", "na-land-vs-agricultural-land"],
    nearby: ["ksc", "uran", "chirle"],
  },
  {
    key: "chirle",
    slug: "land-for-sale-in-chirle",
    name: "Chirle",
    nav: "Chirle",
    h1: "Land for Sale in Chirle",
    seoTitle: "Chirle Land Opportunities | At the Atal Setu Landing | Guntha Mantri",
    metaDescription:
      "Chirle is where Atal Setu lands in Navi Mumbai. Explore the area's road links, planning context and what buyers should check before purchasing land.",
    hub: "mumbai-3-0",
    image: "/img/photos/atal-setu.jpg",
    imageAlt: "Aerial view of Atal Setu, the Mumbai Trans Harbour Link, crossing Mumbai harbour",
    map: { lat: 18.911, lng: 72.999, zoom: 13, label: "Chirle" },
    tagline: "Where the sea bridge touches land.",
    intro: [
      "Chirle, in Uran taluka, is the Navi Mumbai end of Atal Setu, the 21.8 km sea bridge from Sewri that opened in January 2024. The interchange here connects the bridge to the JNPA road network, Ulwe and routes south towards Pen and the Konkan.",
      "Land close to a major interchange behaves differently from land in a quiet village. Access, service roads, future road widening and acquisition lines all matter more here.",
    ],
    context: [
      "Chirle is close to the Ulwe and Dronagiri nodes and to the KSC New Town region. Different authorities apply depending on which side of these boundaries a parcel sits.",
      "Planned connections from the Atal Setu landing towards the Mumbai–Goa highway and the wider region make road-widening and acquisition checks essential for any roadside parcel.",
    ],
    connectivity: [
      { label: "Sea bridge", detail: "Atal Setu to Sewri, Mumbai." },
      { label: "Roads", detail: "NH-348 / JNPA roads, Ulwe coastal road, routes towards Panvel and Pen." },
      { label: "Air", detail: "Navi Mumbai International Airport is a short drive north via Ulwe." },
    ],
    infrastructure: ["Atal Setu interchange", "JNPA port road network", "Ulwe and Dronagiri nodes", "KSC New Town planning region nearby"],
    buyerNotes: [
      "Check road-widening and acquisition lines for any parcel near the interchange.",
      "Confirm direct legal access. Land visible from a highway may have no right of access to it.",
      "Verify which authority's plan applies: CIDCO, MMRDA or the Collector.",
    ],
    faqs: [
      {
        q: "Where does Atal Setu end in Navi Mumbai?",
        a: "At Chirle in Uran taluka, near Ulwe and the JNPA road network.",
      },
      {
        q: "Is land near the Atal Setu interchange more valuable?",
        a: "Access to the bridge is a factor buyers value, but price depends on legal access, permitted use, title and any acquisition affecting the parcel.",
      },
    ],
    guides: ["land-due-diligence-checklist", "understanding-land-zoning", "understanding-mumbai-3-0"],
    nearby: ["ulwe", "dronagiri", "chirner"],
  },
  {
    key: "nmia",
    slug: "land-near-navi-mumbai-international-airport",
    name: "Navi Mumbai International Airport region",
    nav: "Airport region",
    h1: "Land near Navi Mumbai International Airport",
    seoTitle: "Land near Navi Mumbai International Airport | Guntha Mantri",
    metaDescription:
      "Land opportunities around Navi Mumbai International Airport, which opened in December 2025. Airport facts, influence region, planning authorities and buyer checks.",
    hub: "navi-mumbai",
    image: "/img/photos/navi-mumbai-airport-view.jpg",
    imageAlt: "Navi Mumbai skyline with the airport terminal and hills in the distance",
    map: { lat: 18.9917, lng: 73.07, zoom: 12, label: "Navi Mumbai International Airport" },
    tagline: "A new gateway for the region, one year in.",
    intro: [
      "Navi Mumbai International Airport (NMIA) began commercial flights on 25 December 2025. In its first year it handled over four million passengers across 44 destinations, and international flights started in July 2026.",
      "The airport is operated by Adani Airport Holdings with CIDCO. Its initial capacity is about 20 million passengers a year, with expansion planned in phases towards 90 million.",
    ],
    context: [
      "The land around the airport is governed by several authorities. Panvel Municipal Corporation, CIDCO nodes such as Ulwe and Pushpak Nagar, and the NAINA planning area all meet here.",
      "Airports bring jobs, logistics, hotels and services, but they also bring restrictions: aviation height limits, noise zones and land reserved for airport-related use. These are as important to a buyer as the airport's proximity.",
    ],
    connectivity: [
      { label: "Air", detail: "Domestic and international flights; airport ID NMI." },
      { label: "Sea bridge", detail: "Atal Setu links South Mumbai to the airport area via Ulwe." },
      { label: "Road", detail: "NH-348, the Mumbai–Pune Expressway at Kalamboli and Panvel." },
      { label: "Rail", detail: "Panvel junction and the Uran line stations nearby; further airport rail and metro links are planned (check current status)." },
    ],
    infrastructure: [
      "NMIA terminal and runways (phase 1 operational)",
      "Pushpak Nagar (CIDCO) for families relocated from the airport site",
      "NAINA town planning schemes around the airport",
      "Atal Setu and expressway links",
    ],
    buyerNotes: [
      "Check aviation height and noise restrictions for the parcel.",
      "Confirm whether the parcel is in NAINA and the status of its town planning scheme.",
      "Ignore 'airport-facing' marketing claims without a map and survey number.",
    ],
    faqs: [
      {
        q: "When did Navi Mumbai International Airport open?",
        a: "Commercial operations began on 25 December 2025, and international flights started in July 2026.",
      },
      {
        q: "What is the airport influence region?",
        a: "Informally, the area whose growth is shaped by the airport. Formally, the Navi Mumbai Airport Influence Notified Area (NAINA) is a defined planning area with CIDCO as the special planning authority.",
      },
      {
        q: "Will land near the airport definitely appreciate?",
        a: "No outcome is guaranteed. Infrastructure can support demand, but values depend on permitted use, title, access and broader market conditions.",
      },
    ],
    guides: ["understanding-naina-and-planning-authorities", "understanding-land-zoning", "important-checks-before-buying-land"],
    nearby: ["ulwe", "panvel", "naina"],
  },
  {
    key: "ksc",
    slug: "land-opportunities-in-ksc-new-town",
    name: "KSC New Town region",
    nav: "KSC New Town",
    h1: "Land Opportunities in the KSC New Town Region",
    seoTitle: "KSC New Town Land | Mumbai 3.0 Planning Region | Guntha Mantri",
    metaDescription:
      "Karnala–Sai–Chirner (KSC) New Town is the official name of Mumbai 3.0: 124 villages over about 323 sq km in Uran, Pen and Panvel. What buyers need to know.",
    hub: "mumbai-3-0",
    image: "/img/photos/western-ghats-lohagad.jpg",
    imageAlt: "Green hills and a lake in the Western Ghats of Maharashtra (representative landscape)",
    map: { lat: 18.84, lng: 73.03, zoom: 11, label: "KSC New Town region (approximate)" },
    tagline: "The formal planning area behind the 'Mumbai 3.0' name.",
    intro: [
      "Karnala–Sai–Chirner (KSC) New Town is the official name for the new city the Maharashtra government plans in Raigad district, widely called Mumbai 3.0, Third Mumbai or Tisari Mumbai.",
      "It covers about 323 sq km and 124 villages across Uran, Pen and Panvel talukas. MMRDA is the New Town Development Authority, and Surbana Jurong of Singapore has been appointed to prepare the master plan.",
    ],
    context: [
      "Not all of the 323 sq km will be built on. Public reporting in 2026 put the developable area at roughly 104 sq km, because villages, forests and green areas are excluded.",
      "MMRDA has announced three options for landowners whose land is taken: 22.5% developed land, monetary compensation, or development rights such as TDR or FSI. Land acquisition began in 2026, and MMRDA itself has said meaningful returns are likely to take five to ten years.",
    ],
    connectivity: [
      { label: "Sea bridge", detail: "Atal Setu lands at Chirle, at the northern edge of the region." },
      { label: "Air", detail: "Navi Mumbai International Airport is to the north." },
      { label: "Highway", detail: "Mumbai–Goa highway (NH-66) on the eastern side." },
      { label: "Planned", detail: "Road, metro and rail links to existing networks are part of the planning brief; none should be treated as committed until approved and funded." },
    ],
    infrastructure: [
      "Planned residential townships, commercial zones and logistics parks",
      "Proposed education, healthcare, technology and innovation land",
      "Existing Atal Setu, JNPA and NH-66 links",
    ],
    buyerNotes: [
      "Verify that the village is on the official KSC list. Marketing often stretches the boundary.",
      "Understand whether the parcel may be acquired, pooled or left as-is under the plan.",
      "Treat any promised timeline or return as speculation unless backed by official documents.",
    ],
    faqs: [
      {
        q: "Is Mumbai 3.0 the same as KSC New Town?",
        a: "Yes. Mumbai 3.0, Third Mumbai and Tisari Mumbai are popular names. KSC New Town is the formal planning area administered by MMRDA as the New Town Development Authority.",
      },
      {
        q: "Is KSC New Town the same as NAINA?",
        a: "No. NAINA is a separate area around the airport with CIDCO as planning authority. KSC New Town is administered by MMRDA.",
      },
      {
        q: "Is every plot advertised as 'Mumbai 3.0' inside KSC New Town?",
        a: "No. Some advertised plots are outside the notified villages. Inclusion must be checked against the official list.",
      },
    ],
    guides: ["understanding-mumbai-3-0", "understanding-naina-and-planning-authorities", "land-due-diligence-checklist"],
    nearby: ["pen", "uran", "chirner", "chirle"],
  },
  {
    key: "naina",
    slug: "land-opportunities-in-naina",
    name: "NAINA",
    nav: "NAINA",
    h1: "Land Opportunities in NAINA",
    seoTitle: "NAINA Land Opportunities | Airport Influence Area | Guntha Mantri",
    metaDescription:
      "NAINA (Navi Mumbai Airport Influence Notified Area) is planned by CIDCO through town planning schemes. Learn how it works and what to check before buying land.",
    hub: "navi-mumbai",
    image: "/img/photos/farmland-aerial.jpg",
    imageAlt: "Drone view of farm plots and village roads (representative)",
    map: { lat: 18.95, lng: 73.15, zoom: 11, label: "NAINA (approximate)" },
    tagline: "The airport's planned hinterland, shaped by town planning schemes.",
    intro: [
      "NAINA, the Navi Mumbai Airport Influence Notified Area, was notified in 2013 to plan the land around the new airport. CIDCO is its special planning authority.",
      "Unlike the older Navi Mumbai nodes, where CIDCO acquired land outright, NAINA is mostly developed through town planning schemes (TPS). Landowners contribute land for roads and amenities and receive a reconstituted final plot with development rights.",
    ],
    context: [
      "NAINA spans villages in several talukas of Raigad district, including parts of Panvel, Uran and Pen. It is separate from both Navi Mumbai's existing nodes and the KSC New Town region.",
      "For a buyer, the TPS stage matters. Before a scheme is final, the exact location and size of the final plot can change. After it is final, the final plot and its permitted use are defined.",
    ],
    connectivity: [
      { label: "Air", detail: "Surrounds Navi Mumbai International Airport." },
      { label: "Road", detail: "Mumbai–Pune Expressway, NH-48, NH-66 and the Panvel road network." },
      { label: "Rail", detail: "Panvel junction and stations on surrounding lines." },
    ],
    infrastructure: ["Town planning scheme roads and amenities", "Navi Mumbai International Airport", "Panvel and Taloja growth areas"],
    buyerNotes: [
      "Find out the TPS number and stage for the survey number.",
      "Expect the final plot to be smaller than the original land, because land is contributed for public use.",
      "Check that the seller is the person recorded in the scheme and on the 7/12.",
    ],
    faqs: [
      {
        q: "Who is the planning authority for NAINA?",
        a: "CIDCO was appointed special planning authority for NAINA when it was notified in 2013.",
      },
      {
        q: "What is a town planning scheme?",
        a: "A method of planning where landowners pool land, part is used for roads and amenities, and each owner receives a reconstituted final plot with development rights.",
      },
      {
        q: "Is NAINA part of Mumbai 3.0?",
        a: "No. NAINA and KSC New Town are separate planning areas with different authorities.",
      },
    ],
    guides: ["understanding-naina-and-planning-authorities", "understanding-land-zoning", "how-to-buy-land-in-maharashtra"],
    nearby: ["nmia", "panvel", "pen"],
  },
];

export const locationByKey = (k: string) => locations.find((l) => l.key === k);
export const locationBySlug = (s: string) => locations.find((l) => l.slug === s);
export const locationsForHub = (h: Hub) => locations.filter((l) => l.hub === h);
