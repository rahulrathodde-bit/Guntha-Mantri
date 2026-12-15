"use client";

import { useState } from "react";

const units = {
  guntha: { label: "Guntha", sqft: 1089 },
  sqft: { label: "Square feet", sqft: 1 },
  acre: { label: "Acre", sqft: 43560 },
  sqm: { label: "Square metre", sqft: 10.7639 },
  hectare: { label: "Hectare", sqft: 107639.1 },
} as const;
type U = keyof typeof units;

const fmt = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: n < 10 ? 4 : 2 }).format(n);

export function GunthaConverter() {
  const [value, setValue] = useState("1");
  const [unit, setUnit] = useState<U>("guntha");
  const v = Number(value);
  const sqft = Number.isFinite(v) && v >= 0 ? v * units[unit].sqft : 0;
  return (
    <div className="bg-navy p-6 text-warm sm:p-8">
      <p className="eyebrow eyebrow-light">Land unit converter</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_200px]">
        <label className="flex flex-col gap-1.5">
          <span className="label text-white/60!">Area</span>
          <input inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value.replace(/[^\d.]/g, ""))} className="field field-dark text-2xl!" aria-label="Area value" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="label text-white/60!">Unit</span>
          <select value={unit} onChange={(e) => setUnit(e.target.value as U)} className="field field-dark [&>option]:text-navy">
            {Object.entries(units).map(([k, u]) => <option key={k} value={k}>{u.label}</option>)}
          </select>
        </label>
      </div>
      <dl className="mt-8 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-5" aria-live="polite">
        {Object.entries(units).map(([k, u]) => (
          <div key={k} className={`bg-navy p-4 ${k === unit ? "text-gold" : ""}`}>
            <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">{u.label}</dt>
            <dd className="mt-1 font-display text-xl">{fmt(sqft / u.sqft)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
