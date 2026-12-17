import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { site, tel, whatsappLink, whatsappDisplay, founderName, PLACEHOLDER, roleCopy } from "@/content/site";
import { locations } from "@/content/locations";

const quick = [
  { label: "Land Opportunities", href: "/properties" },
  { label: "Mumbai 3.0", href: "/mumbai-3-0" },
  { label: "Navi Mumbai", href: "/navi-mumbai" },
  { label: "Land Categories", href: "/land-categories" },
  { label: "Buyer's Guide", href: "/buyers-guide" },
  { label: "Insights & News", href: "/blog" },
  { label: "About Guntha Mantri", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  ["Instagram", site.social.instagram],
  ["Facebook", site.social.facebook],
  ["YouTube", site.social.youtube],
  ["LinkedIn", site.social.linkedin],
  ["X", site.social.x],
] as const;

export function Footer() {
  const wa = whatsappLink("Hello Guntha Mantri, I have an enquiry about land.");
  const activeSocials = socials.filter(([, u]) => u);
  return (
    <footer className="grain relative bg-navy pb-24 text-white/70 md:pb-0">
      <div className="container-lux grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo size="footer" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Guntha Mantri offers {roleCopy[site.role].short} across Mumbai 3.0 (KSC New Town region) and Navi Mumbai, with every
            opportunity presented alongside its documents.
          </p>
          <p className="mt-4 text-sm text-white/80">
            Founder: <span className="text-gold">{founderName}</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {activeSocials.length ? (
              activeSocials.map(([n, u]) => (
                <a key={n} href={u} target="_blank" rel="noopener noreferrer" className="border border-white/15 px-3 py-2 text-xs tracking-wider transition-colors hover:border-gold hover:text-gold">
                  {n}
                </a>
              ))
            ) : (
              <span className="text-xs text-white/40">Social profiles: {PLACEHOLDER}</span>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-gold">Explore</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {quick.map((q) => (
              <li key={q.href}><Link className="transition-colors hover:text-gold" href={q.href}>{q.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-gold">Popular locations</h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-1">
            {locations.map((l) => (
              <li key={l.slug}><Link className="transition-colors hover:text-gold" href={`/locations/${l.slug}`}>{l.h1.replace("Land Opportunities in the ", "").replace("Land Opportunities in ", "Land in ")}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-gold">Contact</h2>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />{site.contact.phone ? <a href={tel()} className="hover:text-gold">{site.contact.phone}</a> : <span>Phone: {PLACEHOLDER}</span>}</li>
            <li className="flex gap-3"><MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />{wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-gold">WhatsApp {whatsappDisplay()}</a> : <span>WhatsApp: {PLACEHOLDER}</span>}</li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />{site.contact.email ? <a href={`mailto:${site.contact.email}`} className="hover:text-gold">{site.contact.email}</a> : <span>Email: {PLACEHOLDER}</span>}</li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden /><span>{site.contact.address || `Office address: ${PLACEHOLDER}`}</span></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden /><span>{site.contact.hours || `Business hours: ${PLACEHOLDER}`}</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lux py-8 text-xs leading-relaxed text-white/45">
          <p>
            <strong className="text-white/60">Disclaimer:</strong> Information on this website is for general guidance and is not an offer or
            legal advice. Listings marked as demonstration records are not real inventory. Land availability, prices, classification and approvals
            must be verified from original documents for each property. Guntha Mantri does not promise returns or appreciation.
            {site.reraAgentNumber ? ` MahaRERA Agent Reg. No. ${site.reraAgentNumber}.` : ""}
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>© {site.copyrightYear} {site.legalName || "Guntha Mantri"}. All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li><Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link></li>
              <li><Link href="/disclaimer" className="hover:text-gold">Disclaimer</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-gold">Sitemap</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
