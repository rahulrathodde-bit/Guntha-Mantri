import Image from "next/image";
import { photoList } from "@/content/photos";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  image = "/img/photos/navi-mumbai-nerul.jpg",
  imageAlt = "",
  children,
  size = "md",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
  size?: "md" | "lg";
}) {
  const photo = photoList.find((p) => p.src === image);
  return (
    <section className={`grain relative isolate flex items-end overflow-hidden bg-navy text-warm ${size === "lg" ? "min-h-[78svh]" : "min-h-[56svh] sm:min-h-[60svh]"}`}>
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover opacity-90" unoptimized={image.endsWith(".svg")} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/55 to-navy/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/75 via-navy/30 to-transparent" />
      {photo && <span className="absolute bottom-3 right-4 hidden text-[10px] uppercase tracking-[0.18em] text-white/55 sm:block">Photo: {photo.place}</span>}
      <div className="container-lux pt-36 pb-14 sm:pb-20">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow eyebrow-light mt-8">{eyebrow}</p>}
        <h1 className="mt-5 max-w-4xl animate-fadeup font-display text-[2.35rem] leading-[1.05] text-warm sm:text-6xl lg:text-7xl">{title}</h1>
        {lede && <p className="mt-6 max-w-2xl animate-fadeup text-base leading-relaxed text-white/75 [animation-delay:.12s] sm:text-lg">{lede}</p>}
        {children && <div className="mt-9 animate-fadeup [animation-delay:.24s]">{children}</div>}
      </div>
    </section>
  );
}
