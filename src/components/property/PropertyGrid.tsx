import type { Property } from "@/lib/types";
import { PropertyCard } from "./PropertyCard";
import { EnquiryButton } from "@/components/forms/EnquiryButton";

export function PropertyGrid({ properties, empty }: { properties: Property[]; empty?: string }) {
  if (!properties.length)
    return (
      <div className="flex flex-col items-start gap-5 border border-dashed border-gold/60 bg-white p-8 sm:p-12">
        <p className="font-display text-2xl text-navy">{empty || "No published opportunities match this search yet."}</p>
        <p className="max-w-xl text-muted">
          Not every parcel we can access is listed publicly. Tell us your location, budget and size, and an advisor will share matching
          opportunities with their documents.
        </p>
        <EnquiryButton formType="enquiry">Share my requirement</EnquiryButton>
      </div>
    );
  return (
    <ul className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
      {properties.map((p, i) => (
        <li key={p.id}><PropertyCard p={p} priority={i < 2} /></li>
      ))}
    </ul>
  );
}
