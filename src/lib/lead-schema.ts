import { z } from "zod";

export const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;
export const normaliseMobile = (v: string) => v.replace(/[\s\-().]/g, "");

export const formTypes = ["enquiry", "site-visit", "callback", "brochure", "property", "contact", "location", "welcome"] as const;
export type FormType = (typeof formTypes)[number];

export const leadSchema = z.object({
  formType: z.enum(formTypes),
  fullName: z.string().trim().min(2, "Please enter your full name").max(80, "Name is too long"),
  mobile: z
    .string()
    .trim()
    .transform(normaliseMobile)
    .refine((v) => INDIAN_MOBILE.test(v), "Enter a valid 10-digit Indian mobile number"),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address").max(120)]).optional(),
  location: z.string().trim().max(80).optional(),
  propertyType: z.string().trim().max(60).optional(),
  budget: z.string().trim().max(60).optional(),
  landArea: z.string().trim().max(60).optional(),
  preferredDate: z.string().trim().max(20).optional(),
  preferredTime: z.string().trim().max(30).optional(),
  message: z.string().trim().max(1500, "Message is too long (max 1500 characters)").optional(),
  consent: z.literal(true, { message: "Please agree to be contacted about your enquiry" }),
  // context captured automatically
  sourcePage: z.string().max(300),
  propertyId: z.string().max(40).optional(),
  propertyTitle: z.string().max(160).optional(),
  utm: z.record(z.string(), z.string().max(120)).optional(),
  // spam protection
  website: z.string().max(0).optional(), // honeypot – must stay empty
  startedAt: z.number().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export type Lead = z.infer<typeof leadSchema>;

export const locationOptions = [
  "Mumbai 3.0 / KSC New Town",
  "Panvel",
  "Uran",
  "Pen",
  "Ulwe",
  "Dronagiri",
  "Chirner",
  "Chirle",
  "Near Navi Mumbai Airport",
  "NAINA",
  "Other / Not sure",
];

export const propertyTypeOptions = [
  "Residential plot",
  "Commercial land",
  "Agricultural land",
  "NA plot",
  "Industrial land",
  "Large land parcel",
  "Investment land",
  "Not sure yet",
];

export const budgetOptions = ["Under ₹25 L", "₹25 L – ₹50 L", "₹50 L – ₹1 Cr", "₹1 Cr – ₹5 Cr", "₹5 Cr – ₹25 Cr", "Above ₹25 Cr", "Prefer not to say"];
export const areaOptions = ["Up to 5 guntha", "5 – 20 guntha", "20 guntha – 2 acres", "2 – 10 acres", "10+ acres", "Not sure yet"];
