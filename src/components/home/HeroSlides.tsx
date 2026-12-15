"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const slides = [
  { src: "/img/photos/atal-setu.jpg", alt: "Aerial view of Atal Setu, the Mumbai Trans Harbour Link, crossing Mumbai harbour", caption: "Atal Setu · Mumbai Trans Harbour Link" },
  { src: "/img/photos/navi-mumbai-airport-view.jpg", alt: "Navi Mumbai skyline with the Navi Mumbai International Airport terminal in the distance", caption: "Navi Mumbai · airport in the distance" },
  { src: "/img/photos/western-ghats-lohagad.jpg", alt: "Green hills and a lake in the Western Ghats of Maharashtra", caption: "Western Ghats, Maharashtra · representative landscape" },
];

/**
 * Cinematic hero background. Ships with licensed 4K photographs (see src/content/photos.ts); set NEXT_PUBLIC_HERO_VIDEO_URL
 * (an MP4 of licensed drone footage) and/or replace the photos with your own drone photography.
 */
export function HeroSlides() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const video = process.env.NEXT_PUBLIC_HERO_VIDEO_URL;

  useEffect(() => {
    if (paused || video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [paused, video]);

  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden bg-navy">
        {video ? (
          <video className="h-full w-full object-cover" autoPlay muted loop playsInline poster={slides[0].src} aria-hidden>
            <source src={video} type="video/mp4" />
          </video>
        ) : (
          slides.map((s, k) => (
            <div key={s.src} className={`absolute inset-0 transition-opacity duration-[1600ms] ease-[var(--ease-lux)] ${k === i ? "opacity-100" : "opacity-0"}`}>
              <Image src={s.src} alt={k === i ? s.alt : ""} fill priority={k === 0} sizes="100vw" className={`object-cover ${k === i ? "animate-kenburns" : ""}`} />
            </div>
          ))
        )}
      </div>
      {!video && (
        <div className="absolute bottom-6 right-5 z-10 hidden items-center gap-4 text-white/80 sm:flex lg:right-12">
          <span className="text-[10px] uppercase tracking-[0.22em]">{slides[i].caption}</span>
          <div className="flex gap-1.5">
            {slides.map((s, k) => (
              <button key={s.src} type="button" onClick={() => setI(k)} aria-label={`Show slide ${k + 1}: ${s.caption}`} aria-current={k === i} className="grid h-8 w-8 place-items-center">
                <span className={`block h-0.5 transition-all duration-500 ${k === i ? "w-6 bg-gold" : "w-3 bg-white/50"}`} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className="grid h-8 w-8 place-items-center border border-white/30 hover:border-gold hover:text-gold">
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        </div>
      )}
    </>
  );
}
