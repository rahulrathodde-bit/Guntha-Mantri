"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { openEnquiry } from "./EnquiryModal";

const KEY = "gm-welcome-shown";
const DAYS = 3;

/** Opens the enquiry pop-up once, a few seconds after a visitor lands, then stays quiet for DAYS. */
export function WelcomePopup({ delayMs = 4000 }: { delayMs?: number }) {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith("/contact") || pathname.startsWith("/privacy-policy")) return;
    try {
      const last = Number(localStorage.getItem(KEY) || 0);
      if (Date.now() - last < DAYS * 864e5) return;
    } catch {
      return;
    }
    const t = window.setTimeout(() => {
      if (document.querySelector("dialog[open]")) return;
      try { localStorage.setItem(KEY, String(Date.now())); } catch {}
      openEnquiry({ formType: "welcome" });
    }, delayMs);
    return () => window.clearTimeout(t);
    // run once per page load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
