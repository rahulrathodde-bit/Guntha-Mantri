"use client";

import Link from "next/link";
import { useState } from "react";

type Layer = "nodes" | "naina" | "ksc" | "infra";

const layers: { id: Layer; label: string; color: string; note: string }[] = [
  { id: "nodes", label: "Navi Mumbai nodes (CIDCO)", color: "#5b7fb8", note: "Existing planned nodes such as Kharghar, Ulwe and Dronagiri." },
  { id: "naina", label: "NAINA (CIDCO as SPA)", color: "#7aa37a", note: "Airport influence area planned through town planning schemes." },
  { id: "ksc", label: "KSC New Town / Mumbai 3.0 (MMRDA)", color: "#C5A46D", note: "124 villages in Uran, Pen and Panvel talukas." },
  { id: "infra", label: "Key infrastructure", color: "#e8e3d6", note: "Airport, Atal Setu, rail and highways." },
];

const places: { name: string; x: number; y: number; href?: string; layer: Layer }[] = [
  { name: "Panvel", x: 470, y: 178, href: "/locations/land-for-sale-in-panvel", layer: "naina" },
  { name: "Ulwe", x: 330, y: 212, href: "/locations/land-for-sale-in-ulwe", layer: "nodes" },
  { name: "Dronagiri", x: 238, y: 300, href: "/locations/land-for-sale-in-dronagiri", layer: "nodes" },
  { name: "Uran", x: 196, y: 340, href: "/locations/land-for-sale-in-uran", layer: "ksc" },
  { name: "Chirle", x: 292, y: 262, href: "/locations/land-for-sale-in-chirle", layer: "ksc" },
  { name: "Chirner", x: 334, y: 352, href: "/locations/land-for-sale-in-chirner", layer: "ksc" },
  { name: "Pen", x: 452, y: 470, href: "/locations/land-for-sale-in-pen", layer: "ksc" },
  { name: "Kharghar", x: 400, y: 120, layer: "nodes" },
];

/** Schematic (not to scale) diagram that separates the three planning contexts. */
export function RegionDiagram({ initial = ["nodes", "naina", "ksc", "infra"] as Layer[] }) {
  const [on, setOn] = useState<Layer[]>(initial);
  const [focus, setFocus] = useState<Layer | null>(null);
  const vis = (l: Layer) => on.includes(l);
  const op = (l: Layer) => (focus && focus !== l ? 0.15 : 1);
  const toggle = (l: Layer) => setOn((s) => (s.includes(l) ? s.filter((x) => x !== l) : [...s, l]));

  return (
    <figure className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="relative overflow-hidden bg-navy">
        <svg viewBox="0 0 640 560" className="h-auto w-full" role="img" aria-labelledby="rd-title rd-desc">
          <title id="rd-title">Schematic map of the Navi Mumbai and Mumbai 3.0 planning areas</title>
          <desc id="rd-desc">Shows Mumbai across the harbour, Atal Setu reaching Chirle, CIDCO nodes, the NAINA area around Panvel and the airport, and the KSC New Town region covering Uran, Chirner and Pen. Not to scale.</desc>
          <defs>
            <pattern id="rd-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#ffffff" strokeOpacity=".05" /></pattern>
            <pattern id="rd-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#C5A46D" strokeOpacity=".55" strokeWidth="2" /></pattern>
          </defs>
          <rect width="640" height="560" fill="#0d1626" />
          <rect width="640" height="560" fill="url(#rd-grid)" />
          {/* sea / harbour */}
          <path d="M0 0H210C190 90 150 140 170 230 130 280 140 360 110 430 80 500 60 560 0 560Z" fill="#14233a" />
          <text x="40" y="200" fill="#8fa3c0" fontSize="12" letterSpacing="3">MUMBAI HARBOUR</text>
          {/* Mumbai island */}
          <path d="M20 40C60 30 90 60 85 110 80 150 60 180 40 200 25 160 10 100 20 40Z" fill="#22324d" stroke="#3a4e70" />
          <text x="28" y="80" fill="#cfd8e6" fontSize="13" fontWeight="600">MUMBAI</text>

          {/* NAINA */}
          <g opacity={vis("naina") ? op("naina") : 0} style={{ transition: "opacity .5s" }}>
            <path d="M360 140C420 90 540 100 590 170 610 240 560 300 500 300 440 300 420 260 380 250 350 230 340 180 360 140Z" fill="#7aa37a" fillOpacity=".22" stroke="#7aa37a" strokeDasharray="5 4" />
            <text x="520" y="150" fill="#a9cda9" fontSize="12" fontWeight="700" letterSpacing="2">NAINA</text>
          </g>
          {/* KSC */}
          <g opacity={vis("ksc") ? op("ksc") : 0} style={{ transition: "opacity .5s" }}>
            <path d="M175 300C230 250 300 250 360 280 420 300 500 330 520 400 540 470 500 530 420 540 330 545 250 500 200 440 165 395 160 340 175 300Z" fill="url(#rd-hatch)" stroke="#C5A46D" strokeWidth="1.5" />
            <text x="360" y="420" fill="#C5A46D" fontSize="13" fontWeight="700" letterSpacing="2">KSC NEW TOWN</text>
            <text x="360" y="437" fill="#C5A46D" fontSize="10" letterSpacing="2">(MUMBAI 3.0)</text>
          </g>
          {/* CIDCO nodes */}
          <g opacity={vis("nodes") ? op("nodes") : 0} style={{ transition: "opacity .5s" }}>
            <path d="M230 30C300 20 360 40 400 90 420 130 400 170 360 200 340 240 300 250 270 240 250 210 240 150 230 30Z" fill="#5b7fb8" fillOpacity=".25" stroke="#5b7fb8" />
            <circle cx="238" cy="300" r="18" fill="#5b7fb8" fillOpacity=".3" stroke="#5b7fb8" />
            <text x="262" y="70" fill="#a8c0e6" fontSize="12" fontWeight="700" letterSpacing="2">NAVI MUMBAI</text>
            <text x="262" y="86" fill="#a8c0e6" fontSize="10" letterSpacing="1.5">CIDCO NODES</text>
          </g>
          {/* infrastructure */}
          <g opacity={vis("infra") ? 1 : 0} style={{ transition: "opacity .5s" }}>
            <path d="M80 130C150 170 220 230 292 262" fill="none" stroke="#e8e3d6" strokeWidth="3" strokeDasharray="1 0" />
            <text x="120" y="152" fill="#e8e3d6" fontSize="10" fontWeight="700" letterSpacing="1.5" transform="rotate(28 120 152)">ATAL SETU</text>
            <g transform="translate(372 196)">
              <rect x="-26" y="-10" width="52" height="20" fill="#e8e3d6" />
              <text x="0" y="4" textAnchor="middle" fill="#101A2C" fontSize="10" fontWeight="800">NMIA ✈</text>
            </g>
            <path d="M470 178C480 260 470 380 452 470" fill="none" stroke="#e8e3d6" strokeOpacity=".5" strokeWidth="2" strokeDasharray="6 5" />
            <text x="486" y="330" fill="#e8e3d6" fillOpacity=".7" fontSize="9" letterSpacing="1.5" transform="rotate(82 486 330)">NH-66 MUMBAI–GOA</text>
          </g>
          {places.map((p) => {
            const dot = (
              <g key={p.name} opacity={focus && focus !== p.layer ? 0.3 : 1}>
                <circle cx={p.x} cy={p.y} r="4.5" fill="#FAFAF8" stroke="#101A2C" strokeWidth="1.5" />
                <text x={p.x + 8} y={p.y + 4} fill="#FAFAF8" fontSize="12" fontWeight="600">{p.name}</text>
              </g>
            );
            return p.href ? <a key={p.name} href={p.href} aria-label={`${p.name} land guide`}>{dot}</a> : dot;
          })}
          <text x="620" y="545" textAnchor="end" fill="#8fa3c0" fontSize="10">Schematic · not to scale · boundaries indicative</text>
        </svg>
      </div>
      <figcaption>
        <p className="label">Planning layers</p>
        <ul className="mt-4 space-y-2">
          {layers.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => toggle(l.id)}
                onMouseEnter={() => setFocus(l.id)}
                onMouseLeave={() => setFocus(null)}
                onFocus={() => setFocus(l.id)}
                onBlur={() => setFocus(null)}
                aria-pressed={vis(l.id)}
                className={`flex w-full items-start gap-3 border p-4 text-left transition-colors ${vis(l.id) ? "border-navy/15 bg-white" : "border-transparent bg-transparent opacity-60"}`}
              >
                <span className="mt-1 h-3.5 w-3.5 shrink-0" style={{ background: l.color }} />
                <span>
                  <span className="block text-sm font-semibold text-navy">{l.label}</span>
                  <span className="mt-0.5 block text-xs text-muted">{l.note}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs leading-relaxed text-muted">
          Indicative only. Being near a planning area does not mean a parcel is inside it. Verify inclusion for each survey number. See{" "}
          <Link href="/buyers-guide/understanding-naina-and-planning-authorities" className="underline decoration-gold underline-offset-2">who plans what</Link>.
        </p>
      </figcaption>
    </figure>
  );
}
