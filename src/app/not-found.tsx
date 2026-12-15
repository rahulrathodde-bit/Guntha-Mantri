import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-center bg-navy text-warm">
      <div className="container-lux py-32">
        <p className="eyebrow eyebrow-light">Error 404</p>
        <h1 className="mt-6 font-display text-5xl text-warm sm:text-7xl">This plot is unmarked.</h1>
        <p className="mt-6 max-w-xl text-white/70">The page you were looking for doesn&apos;t exist or has moved. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/properties">Explore Land Opportunities</ButtonLink>
          <ButtonLink href="/" variant="outline-light">Back to home</ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
          <li><Link href="/mumbai-3-0" className="hover:text-gold">Mumbai 3.0</Link></li>
          <li><Link href="/navi-mumbai" className="hover:text-gold">Navi Mumbai</Link></li>
          <li><Link href="/buyers-guide" className="hover:text-gold">Buyer&apos;s Guide</Link></li>
          <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
        </ul>
      </div>
    </section>
  );
}
