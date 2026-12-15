import Link from "next/link";

export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M24 3 45 24 24 45 3 24Z" />
        <path d="M13.5 13.5 34.5 34.5M34.5 13.5 13.5 34.5" strokeWidth="1.4" />
      </g>
      <path d="M24 7.2 31.6 14.8 24 22.4 16.4 14.8Z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const text = tone === "light" ? "text-warm" : "text-navy";
  const sub = tone === "light" ? "text-gold" : "text-gold-700";
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Guntha Mantri – home">
      <Mark className="h-9 w-9 shrink-0 text-gold transition-transform duration-700 ease-[var(--ease-lux)] group-hover:rotate-90" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className={`font-display text-[1.2rem] font-semibold tracking-[0.14em] sm:text-[1.3rem] ${text}`}>GUNTHA MANTRI</span>
        <span className={`mt-1.5 text-[8.5px] font-semibold tracking-[0.32em] ${sub}`}>LAND · INVESTMENT · ADVISORY</span>
      </span>
    </Link>
  );
}
