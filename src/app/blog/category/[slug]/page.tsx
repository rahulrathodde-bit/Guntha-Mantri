import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { PostCard } from "@/components/content/PostCard";
import { blogCategories, sortedPosts } from "@/content/blog";
import { buildMetadata } from "@/lib/seo";
import { CategoryNav } from "@/components/content/CategoryNav";

export function generateStaticParams() {
  return blogCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[slug]">) {
  const { slug } = await params;
  const c = blogCategories.find((x) => x.slug === slug);
  if (!c) return {};
  const has = sortedPosts().some((p) => p.category === slug);
  return buildMetadata({ title: `${c.name} | Guntha Mantri Insights`, description: `Articles on ${c.name.toLowerCase()} from Guntha Mantri: Mumbai 3.0, Navi Mumbai and Maharashtra land.`, path: `/blog/category/${c.slug}`, noindex: !has });
}

export default async function BlogCategory({ params }: PageProps<"/blog/category/[slug]">) {
  const { slug } = await params;
  const c = blogCategories.find((x) => x.slug === slug);
  if (!c) notFound();
  const posts = sortedPosts().filter((p) => p.category === slug);
  return (
    <>
      <PageHero crumbs={[{ name: "Insights", path: "/blog" }, { name: c.name, path: `/blog/category/${c.slug}` }]} eyebrow="Insights" title={c.name} image="/img/photos/atal-setu.jpg" />
      <CategoryNav active={slug} />
      <section className="py-16 sm:py-24">
        <div className="container-lux">
          {posts.length ? (
            <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <li key={p.slug}><PostCard p={p} /></li>)}</ul>
          ) : (
            <p className="text-muted">New articles in this category are coming soon.</p>
          )}
        </div>
      </section>
    </>
  );
}
