"use client";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Pushes to GTM's dataLayer (and gtag when GA4 is loaded directly). No-op until configured. */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
}

export function getUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  const sp = new URLSearchParams(window.location.search);
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"]) {
    const v = sp.get(k) || sessionStorage.getItem(`gm_${k}`);
    if (v) {
      out[k] = v.slice(0, 120);
      sessionStorage.setItem(`gm_${k}`, out[k]);
    }
  }
  return out;
}
