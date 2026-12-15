"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Gallery({ images, title }: { images: { src: string; alt: string; isRepresentative?: boolean }[]; title: string }) {
  const [i, setI] = useState(0);
  const img = images[i];
  const go = (d: number) => setI((x) => (x + d + images.length) % images.length);
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden bg-soft">
        {images.map((im, k) => (
          <Image
            key={im.src + k}
            src={im.src}
            alt={im.alt}
            fill
            priority={k === 0}
            sizes="(min-width:1024px) 60vw, 100vw"
            className={`object-cover transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`}
            unoptimized={im.src.endsWith(".svg")}
          />
        ))}
        {img.isRepresentative && <span className="absolute bottom-3 left-3 bg-navy/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white">Representative photo – not this parcel</span>}
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-white/90 text-navy hover:bg-gold"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-white/90 text-navy hover:bg-gold"><ChevronRight className="h-5 w-5" /></button>
            <span className="absolute right-3 top-3 bg-navy/75 px-2.5 py-1 text-xs text-white">{i + 1} / {images.length}</span>
          </>
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6" aria-label={`${title} photos`}>
          {images.map((im, k) => (
            <li key={im.src + k}>
              <button type="button" onClick={() => setI(k)} aria-label={`Show image ${k + 1}`} aria-current={k === i} className={`relative block aspect-square w-full overflow-hidden outline-offset-2 ${k === i ? "ring-2 ring-gold" : "opacity-70 hover:opacity-100"}`}>
                <Image src={im.src} alt="" fill sizes="120px" className="object-cover" unoptimized={im.src.endsWith(".svg")} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
