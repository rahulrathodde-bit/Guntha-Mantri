import Image from "next/image";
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

export function Logo({ className = "", size = "header" }: { tone?: "light" | "dark"; className?: string; size?: "header" | "footer" }) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`} aria-label="Guntha Mantri – home">
      <Image
        src="/brand/gm-logo-gold-web.png"
        alt="गुंठामंत्री – Guntha Mantri"
        width={700}
        height={376}
        priority={size === "header"}
        className={size === "header" ? "h-14 w-auto sm:h-16" : "h-24 w-auto"}
      />
    </Link>
  );
}
