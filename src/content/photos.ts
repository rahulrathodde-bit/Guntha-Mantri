/**
 * Photo library. All photos are free to use under the Unsplash License
 * (https://unsplash.com/license). Attribution is not required but is given on
 * the Disclaimer page. "representative" photos show the kind of place or land,
 * not a specific listed parcel, and are labelled as such wherever a listing uses them.
 */
export type Photo = { src: string; alt: string; credit: string; source: string; place: string };

export const photos = {
  atalSetu: { src: "/img/photos/atal-setu.jpg", alt: "Aerial view of Atal Setu, the Mumbai Trans Harbour Link, crossing Mumbai harbour", credit: "Drone Master", source: "https://unsplash.com/photos/mH71SDPicoE", place: "Atal Setu, Mumbai" },
  airportView: { src: "/img/photos/navi-mumbai-airport-view.jpg", alt: "Navi Mumbai skyline with the Navi Mumbai International Airport terminal and hills in the distance", credit: "Zoshua Colah", source: "https://unsplash.com/photos/LKRzFszHILY", place: "Navi Mumbai" },
  naviMumbai: { src: "/img/photos/navi-mumbai-nerul.jpg", alt: "Residential towers of Nerul in Navi Mumbai under a cloudy sky", credit: "Zoshua Colah", source: "https://unsplash.com/photos/Oe2D3Fbhxm4", place: "Nerul, Navi Mumbai" },
  ghats: { src: "/img/photos/western-ghats-lohagad.jpg", alt: "Green hills and a lake in the Western Ghats of Maharashtra", credit: "Kushagra Dhall", source: "https://unsplash.com/photos/4NZX2XmiZHA", place: "Lohagad, Maharashtra (representative landscape)" },
  port: { src: "/img/photos/port-cranes.jpg", alt: "Container cranes and a cargo ship at a port terminal", credit: "Haris Illahi", source: "https://unsplash.com/photos/DrnrdmpK4TE", place: "Port terminal (representative)" },
  konkan: { src: "/img/photos/konkan-village-hills.jpg", alt: "A Konkan village between wooded hills and a calm river", credit: "Jayesh Nikam", source: "https://unsplash.com/photos/dWDn4WOSzNw", place: "Ratnagiri, Konkan (representative landscape)" },
  farmAerial: { src: "/img/photos/farmland-aerial.jpg", alt: "Drone view of farm plots, a river and village roads", credit: "Tahamie Farooqui", source: "https://unsplash.com/photos/UeLkynRPQaE", place: "Rural India (representative)" },
  paddy: { src: "/img/photos/paddy-field.jpg", alt: "Green paddy field with trees under monsoon clouds", credit: "Sadek Husein", source: "https://unsplash.com/photos/oS2AK15fCCI", place: "Paddy fields (representative)" },
  plots: { src: "/img/photos/development-plots-aerial.jpg", alt: "Drone view of farmland beside a laid-out plotted development", credit: "Ravisankar S", source: "https://unsplash.com/photos/G_Xd4FOfTE8", place: "India (representative)" },
} satisfies Record<string, Photo>;

export const photoList: Photo[] = Object.values(photos);
