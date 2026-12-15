import Link from "next/link";
import { blogCategories } from "@/content/blog";

export function CategoryNav({ active }: { active?: string }) {
  return (
    <nav aria-label="Blog categories" className="border-b border-soft">
      <ul className="container-lux flex gap-2 overflow-x-auto py-5 whitespace-nowrap">
        <li><Link href="/blog" className={`inline-block border px-4 py-2 text-xs font-semibold ${!active ? "border-navy bg-navy text-warm" : "border-navy/15 text-navy hover:border-gold"}`}>All</Link></li>
        {blogCategories.map((c) => (
          <li key={c.slug}><Link href={`/blog/category/${c.slug}`} className={`inline-block border px-4 py-2 text-xs font-semibold ${active === c.slug ? "border-navy bg-navy text-warm" : "border-navy/15 text-navy hover:border-gold"}`}>{c.name}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

