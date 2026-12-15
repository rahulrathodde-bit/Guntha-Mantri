/**
 * Leadership & company history. Left empty until Guntha Mantri confirms each detail.
 * The About page shows a neutral placeholder while this list is empty.
 *
 * Example (from the earlier brochure – CONFIRM before enabling):
 * { name: "Dr. Shrikrishna Rathod", role: "Founder", photo: "/brand/founder.webp", bio: "…" }
 */
export type Leader = { name: string; role: string; photo?: string; bio: string };

export const leaders: Leader[] = [];

/** Company milestones – add only verified, dated facts. */
export const milestones: { year: string; text: string }[] = [];
