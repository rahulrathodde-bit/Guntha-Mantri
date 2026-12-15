import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "dark",
  as: H = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const center = align === "center" ? "mx-auto text-center items-center" : "";
  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${center} ${className}`}>
      {eyebrow && <span className={`eyebrow ${tone === "light" ? "eyebrow-light" : ""}`}>{eyebrow}</span>}
      <H className={`h-section ${tone === "light" ? "text-warm" : "text-navy"}`}>{title}</H>
      {lede && <p className={`lede ${tone === "light" ? "text-white/70" : ""}`}>{lede}</p>}
    </div>
  );
}
