import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  const base = tone === "light" ? "text-white/70" : "text-muted";
  const strong = tone === "light" ? "text-white" : "text-navy";
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-[12px] tracking-wide ${base}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3 w-3 opacity-60" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={strong}>{c.name}</span>
              ) : (
                <Link href={c.path} className="transition-colors hover:text-gold">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}
