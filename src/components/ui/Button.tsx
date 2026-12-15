import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "navy" | "outline-light" | "outline-dark" | "ghost";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-navy hover:bg-[#d4b783] shadow-[0_10px_30px_-12px_rgba(197,164,109,.8)]",
  navy: "bg-navy text-warm hover:bg-navy-700",
  "outline-light": "border border-white/40 text-white hover:border-gold hover:text-gold",
  "outline-dark": "border border-navy/25 text-navy hover:border-gold hover:bg-gold/10",
  ghost: "text-navy hover:text-gold-700",
};

export const btn = (v: Variant = "gold", extra = "") =>
  `group/btn relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden px-6 py-3 text-[12px] font-bold uppercase tracking-[0.18em] transition-all duration-300 ease-[var(--ease-lux)] active:scale-[.98] disabled:opacity-60 ${styles[v]} ${extra}`;

export function ButtonLink({
  href,
  variant = "gold",
  className = "",
  children,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode } & Omit<ComponentProps<typeof Link>, "href" | "className">) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  if (external) {
    return (
      <a href={href} className={btn(variant, className)} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={btn(variant, className)} {...rest}>
      {children}
    </Link>
  );
}
