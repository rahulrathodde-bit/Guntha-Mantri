/**
 * Leadership & company history. Left empty until Guntha Mantri confirms each detail.
 * The About page shows a neutral placeholder while this list is empty.
 *
 * Example (from the earlier brochure – CONFIRM before enabling):
 * { name: "Dr. Shrikrishna Rathod", role: "Founder", photo: "/brand/founder.webp", bio: "…" }
 */
export type Leader = { name: string; role: string; photo?: string; bio: string };

export const leaders: Leader[] = [
  {
    name: "Dr. Shrikrishna Rathod",
    role: "Founder, Guntha Mantri",
    photo: "/img/photos/dr-shrikrishna-rathod.jpg",
    bio: "Dr. Shrikrishna Rathod founded Guntha Mantri and brings 15 years of experience in real estate. Today he runs a real estate company in Mumbai, and leads Guntha Mantri's work helping buyers and investors find and evaluate land across Mumbai 3.0 and Navi Mumbai.",
  },
];

/** Company milestones – add only verified, dated facts. */
export const milestones: { year: string; text: string }[] = [];
