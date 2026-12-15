import { PageHero } from "@/components/ui/PageHero";
import { PostCard } from "@/components/content/PostCard";
import { sortedPosts } from "@/content/blog";
import { CategoryNav } from "@/components/content/CategoryNav";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights & News: Mumbai 3.0, Navi Mumbai & Land Investment | Guntha Mantri",
  description: "Updates and analysis on Mumbai 3.0, Navi Mumbai real estate, infrastructure, land investment and Maharashtra land rules, written for land buyers.",
  path: "/blog",
});

export default function BlogIndex() {
  const [first, ...rest] = sortedPosts();
  return (
    <>
      <PageHero crumbs={[{ name: "Insights", path: "/blog" }]} eyebrow="Insights & news" title="What's changing, and what it means for land." lede="Infrastructure updates, planning news and practical guidance, with sources and without hype." image="/img/photos/atal-setu.jpg" />
      <CategoryNav />
      <section className="py-16 sm:py-24">
        <div className="container-lux">
          <PostCard p={first} large />
          <ul className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => <li key={p.slug}><PostCard p={p} /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
