import { notFound } from "next/navigation";
import { guides, guideBySlug } from "@/content/guides";
import { buildMetadata } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleBody } from "@/components/content/ArticleBody";
import { GunthaConverter } from "@/components/tools/GunthaConverter";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/buyers-guide/[slug]">) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) return {};
  return buildMetadata({ title: g.seoTitle, description: g.description, path: `/buyers-guide/${g.slug}`, type: "article", modifiedTime: g.updated });
}

export default async function GuidePage({ params }: PageProps<"/buyers-guide/[slug]">) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) notFound();
  const path = `/buyers-guide/${g.slug}`;
  return (
    <>
      <JsonLd data={articleSchema(g, path)} />
      <PageHero crumbs={[{ name: "Buyer's Guide", path: "/buyers-guide" }, { name: g.title, path }]} eyebrow={`Buyer's Guide · ${g.readMinutes} min read`} title={g.title} lede={g.description} image={g.image} imageAlt={g.imageAlt}>
        <p className="text-xs text-white/60">Last reviewed {formatDate(g.updated)}</p>
      </PageHero>
      <ArticleBody a={g} after={g.slug === "guntha-to-square-feet-conversion" || g.slug === "what-is-one-guntha" ? <div className="not-prose mt-10"><GunthaConverter /></div> : null} />
    </>
  );
}
