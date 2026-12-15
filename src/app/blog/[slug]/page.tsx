import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { posts, postBySlug, categoryName, sortedPosts } from "@/content/blog";
import { buildMetadata } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleBody } from "@/components/content/ArticleBody";
import { PostCard } from "@/components/content/PostCard";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return buildMetadata({ title: p.seoTitle, description: p.description, path: `/blog/${p.slug}`, type: "article", publishedTime: p.published, modifiedTime: p.updated });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const others = sortedPosts().filter((x) => x.slug !== p.slug);
  const related = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 3);
  return (
    <>
      <JsonLd data={articleSchema(p, path)} />
      <header className="bg-navy pt-28 text-warm">
        <div className="container-lux max-w-4xl pb-12">
          <Breadcrumbs items={[{ name: "Insights", path: "/blog" }, { name: categoryName(p.category), path: `/blog/category/${p.category}` }, { name: p.title, path }]} />
          <p className="eyebrow eyebrow-light mt-8"><Link href={`/blog/category/${p.category}`}>{categoryName(p.category)}</Link></p>
          <h1 className="mt-5 font-display text-4xl leading-tight text-warm sm:text-5xl">{p.title}</h1>
          <p className="mt-6 text-sm text-white/65">
            By <span className="text-white">{p.author}</span> · <time dateTime={p.published}>{formatDate(p.published)}</time>
            {p.updated !== p.published && <> · Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></>} · {p.readMinutes} min read
          </p>
        </div>
        <div className="container-lux">
          <div className="relative -mb-24 aspect-[21/9] overflow-hidden bg-navy-700">
            <Image src={p.image} alt={p.imageAlt} fill priority sizes="(min-width:1320px) 1240px, 100vw" className="object-cover" />
          </div>
        </div>
      </header>
      <div className="pt-24" />
      <ArticleBody a={p} />
      <section className="py-16 sm:py-20">
        <div className="container-lux">
          <h2 className="h-section">Related articles</h2>
          <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <li key={r.slug}><PostCard p={r} /></li>)}</ul>
        </div>
      </section>
    </>
  );
}
