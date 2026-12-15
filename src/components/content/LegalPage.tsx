import { PageHero } from "@/components/ui/PageHero";
import { Blocks } from "@/components/ui/RichText";
import type { Section } from "@/content/types";

export function LegalPage({ title, path, intro, sections }: { title: string; path: string; intro: string; sections: Section[] }) {
  return (
    <>
      <PageHero crumbs={[{ name: title, path }]} eyebrow="Legal" title={title} lede={intro} image="/img/photos/navi-mumbai-nerul.jpg" />
      <section className="py-16 sm:py-20">
        <div className="container-lux">
          <div className="prose-lux mx-auto max-w-3xl">
            <p className="border-l-2 border-gold bg-gold-100/60 p-4 text-sm"><strong>Draft for legal review.</strong> This text is a starting template. Have it reviewed by a qualified lawyer and completed with the company&apos;s registered details before launch.</p>
            {sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.heading}</h2>
                <Blocks blocks={s.blocks} />
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
