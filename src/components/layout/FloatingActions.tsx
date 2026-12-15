"use client";

import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { tel, whatsappLink } from "@/content/site";
import { openEnquiry } from "@/components/forms/EnquiryModal";
import { track } from "@/lib/analytics";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.66-1.74A12.94 12.94 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-1.98 0-3.92-.53-5.61-1.54l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.62 10.64-10.62 5.86 0 10.6 4.76 10.6 10.62 0 5.86-4.75 10.62-10.6 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.83.67.77.25 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

/** Floating WhatsApp (desktop + mobile) and a sticky Call · WhatsApp · Visit bar on phones. */
export function FloatingActions() {
  const wa = whatsappLink("Hello Guntha Mantri, I'd like to know more about land opportunities in Mumbai 3.0 / Navi Mumbai.");
  const phone = tel();

  const waClick = (where: string) => track("whatsapp_click", { location: where, page: location.pathname });

  return (
    <>
      {/* Floating WhatsApp – always visible on desktop; above the mobile bar on phones */}
      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => waClick("floating")}
          aria-label="Chat with Guntha Mantri on WhatsApp"
          className="animate-pulse-ring fixed bottom-24 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-lift)] transition-transform hover:scale-105 md:bottom-8 md:right-8"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => openEnquiry({ formType: "callback", title: "Chat with an advisor" })}
          aria-label="Chat with Guntha Mantri (WhatsApp number to be configured)"
          className="animate-pulse-ring fixed bottom-24 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-lift)] transition-transform hover:scale-105 md:bottom-8 md:right-8"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </button>
      )}

      {/* Sticky mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-navy/97 pb-[env(safe-area-inset-bottom)] text-warm backdrop-blur md:hidden">
        {phone ? (
          <a href={phone} onClick={() => track("phone_click", { location: "mobile_bar" })} className="flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold tracking-wider">
            <Phone className="h-5 w-5 text-gold" aria-hidden /> CALL
          </a>
        ) : (
          <button type="button" onClick={() => openEnquiry({ formType: "callback" })} className="flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold tracking-wider">
            <Phone className="h-5 w-5 text-gold" aria-hidden /> CALLBACK
          </button>
        )}
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => waClick("mobile_bar")} className="flex min-h-16 flex-col items-center justify-center gap-1 border-x border-white/10 text-[11px] font-semibold tracking-wider">
            <MessageCircle className="h-5 w-5 text-gold" aria-hidden /> WHATSAPP
          </a>
        ) : (
          <button type="button" onClick={() => openEnquiry({ formType: "enquiry" })} className="flex min-h-16 flex-col items-center justify-center gap-1 border-x border-white/10 text-[11px] font-semibold tracking-wider">
            <MessageCircle className="h-5 w-5 text-gold" aria-hidden /> ENQUIRE
          </button>
        )}
        <button type="button" onClick={() => openEnquiry({ formType: "site-visit" })} className="flex min-h-16 flex-col items-center justify-center gap-1 bg-gold text-[11px] font-bold tracking-wider text-navy">
          <CalendarCheck className="h-5 w-5" aria-hidden /> SITE VISIT
        </button>
      </div>
    </>
  );
}
