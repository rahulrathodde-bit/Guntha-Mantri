import { Plus } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/schema";

/** Accessible accordion using native <details>; no client JS. */
export function Faq({ items, schema = true, tone = "dark" }: { items: { q: string; a: string }[]; schema?: boolean; tone?: "dark" | "light" }) {
  const border = tone === "light" ? "border-white/15" : "border-navy/12";
  const q = tone === "light" ? "text-warm" : "text-navy";
  const a = tone === "light" ? "text-white/70" : "text-muted";
  return (
    <div className={`border-t ${border}`}>
      {items.map((f) => (
        <details key={f.q} className={`group border-b ${border}`}>
          <summary className={`flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display text-lg sm:text-xl ${q} [&::-webkit-details-marker]:hidden`}>
            <span>{f.q}</span>
            <Plus className="mt-1 h-5 w-5 shrink-0 text-gold transition-transform duration-500 group-open:rotate-45" aria-hidden />
          </summary>
          <p className={`-mt-1 max-w-3xl pb-7 leading-relaxed ${a}`}>{f.a}</p>
        </details>
      ))}
      {schema && <JsonLd data={faqSchema(items)} />}
    </div>
  );
}
