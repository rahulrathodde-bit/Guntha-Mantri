"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/**
 * Click-to-load map (keeps third-party scripts off the critical path).
 * Uses OpenStreetMap's embed — no API key. Swap to Google Maps by passing `googleQuery`.
 */
export function MapEmbed({
  lat,
  lng,
  zoom = 12,
  label,
  googleQuery,
  approximate = true,
}: {
  lat: number;
  lng: number;
  zoom?: number;
  label: string;
  googleQuery?: string;
  approximate?: boolean;
}) {
  const [on, setOn] = useState(false);
  const d = 0.9 / Math.pow(2, zoom - 10);
  const src = googleQuery
    ? `https://www.google.com/maps?q=${encodeURIComponent(googleQuery)}&output=embed`
    : `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d},${lat - d * 0.6},${lng + d},${lat + d * 0.6}&layer=mapnik&marker=${lat},${lng}`;
  return (
    <figure className="relative">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-soft sm:aspect-[16/9]">
        {on ? (
          <iframe title={`Map of ${label}`} src={src} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <button
            type="button"
            onClick={() => setOn(true)}
            className="group absolute inset-0 flex w-full min-w-0 flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_45%,#f3ead9_0,#e9ebef_60%)] text-navy"
          >
            <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden>
              <defs>
                <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
                  <path d="M36 0H0V36" fill="none" stroke="#C5A46D" strokeWidth=".6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-navy text-gold shadow-[var(--shadow-lift)] transition-transform duration-500 group-hover:scale-110">
              <MapPin className="h-7 w-7" aria-hidden />
            </span>
            <span className="relative max-w-full px-4 text-center text-[11px] font-bold uppercase tracking-[0.2em]">Load interactive map · {label}</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-xs text-muted">
        {approximate ? "Marker shows the approximate area, not a specific parcel. " : ""}Map data © OpenStreetMap contributors.
      </figcaption>
    </figure>
  );
}
