"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { nav, site, tel } from "@/content/site";
import { openEnquiry } from "@/components/forms/EnquiryModal";
import { btn } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Close the menu on route change (routes stay mounted under Cache Components' <Activity>)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-lux)] ${
        solid ? "bg-navy/95 shadow-[0_10px_30px_-20px_rgba(0,0,0,.6)] backdrop-blur-md" : "bg-gradient-to-b from-navy/70 to-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <div className={`container-lux flex items-center justify-between gap-6 transition-all duration-500 ${solid ? "h-[72px]" : "h-[88px]"}`}>
        <Logo />
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6 2xl:gap-8">
            {nav.filter((n) => !n.mobileOnly).map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={`relative whitespace-nowrap py-2 text-[12.5px] font-semibold tracking-[0.06em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 hover:text-gold ${
                    isActive(n.href) ? "text-gold after:scale-x-100" : "text-white/85 after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {site.contact.phone && (
            <a href={tel()} className="hidden h-11 w-11 place-items-center border border-white/25 text-white transition-colors hover:border-gold hover:text-gold lg:grid" aria-label={`Call ${site.contact.phone}`}>
              <Phone className="h-4 w-4" />
            </a>
          )}
          <span className="hidden sm:block">
            <button type="button" onClick={() => openEnquiry({ formType: "site-visit" })} className={btn("gold", "min-h-11! whitespace-nowrap px-5!")}>
              Site Visit
            </button>
          </span>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
    </header>

      {/* Sibling of <header>: the header's backdrop-filter would otherwise become the containing block of this fixed panel */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[72px] z-50 overflow-y-auto bg-navy xl:hidden"
      >
        <nav aria-label="Mobile" className="container-lux flex min-h-full flex-col py-8">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }].map((n, i) => (
              <li key={n.href} className="animate-fadeup" style={{ animationDelay: `${i * 40}ms` }}>
                <Link href={n.href} onClick={() => setOpen(false)} className={`flex items-center justify-between py-4 font-display text-2xl ${isActive(n.href) && n.href !== "/" ? "text-gold" : "text-warm"}`}>
                  {n.label}
                  <ArrowUpRight className="h-5 w-5 text-gold/70" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <button type="button" onClick={() => { setOpen(false); openEnquiry({ formType: "site-visit" }); }} className={btn("gold", "w-full")}>
              Schedule a Site Visit
            </button>
            <button type="button" onClick={() => { setOpen(false); openEnquiry({ formType: "callback" }); }} className={btn("outline-light", "w-full")}>
              Request a Callback
            </button>
          </div>
          <p className="mt-auto pt-10 text-xs tracking-[0.2em] text-white/40">MUMBAI 3.0 · NAVI MUMBAI · LAND INVESTMENT</p>
        </nav>
      </div>
    </>
  );
}
