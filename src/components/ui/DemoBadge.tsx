import { FlaskConical } from "lucide-react";

export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 bg-[#7a2e1f] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white ${className}`}>
      <FlaskConical className="h-3 w-3" aria-hidden /> Demo listing
    </span>
  );
}

export function DemoNotice() {
  return (
    <div role="note" className="border border-[#7a2e1f]/30 bg-[#7a2e1f]/[.06] p-4 text-sm leading-relaxed text-[#5c2318]">
      <strong className="font-semibold">Demonstration record – not real inventory.</strong> This listing shows how properties will be
      presented. Figures, documents and availability are illustrative and are not an offer for sale. It is hidden from search engines.
    </div>
  );
}
