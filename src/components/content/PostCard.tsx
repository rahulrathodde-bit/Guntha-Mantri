import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/types";
import { categoryName } from "@/content/blog";
import { formatDate } from "@/lib/format";

export function PostCard({ p, large = false }: { p: Post; large?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className={`relative overflow-hidden bg-navy ${large ? "aspect-[16/9]" : "aspect-[3/2]"}`}>
        <Image src={p.image} alt={p.imageAlt} fill sizes={large ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, 100vw"} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-105" />
      </div>
      <p className="mt-5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-gold-700">
        <Link href={`/blog/category/${p.category}`} className="relative z-10 hover:text-navy">{categoryName(p.category)}</Link>
        <span className="mx-2 text-muted">·</span>
        <time dateTime={p.published} className="text-muted">{formatDate(p.published)}</time>
      </p>
      <h3 className={`mt-3 font-display leading-snug ${large ? "text-3xl sm:text-4xl" : "text-xl"}`}>
        <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0 hover:text-gold-700">{p.title}</Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
    </article>
  );
}
