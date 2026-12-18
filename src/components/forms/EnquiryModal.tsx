"use client";

import { useEffect, useRef, useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { whatsappLink, whatsappDisplay } from "@/content/site";
import { EnquiryForm } from "./EnquiryForm";
import type { FormType } from "@/lib/lead-schema";

export type OpenEnquiryDetail = { formType?: FormType; propertyId?: string; propertyTitle?: string; title?: string };

export const openEnquiry = (detail: OpenEnquiryDetail = {}) =>
  window.dispatchEvent(new CustomEvent<OpenEnquiryDetail>("gm:enquiry", { detail }));

const headings: Partial<Record<FormType, [string, string]>> = {
  "site-visit": ["Schedule a site visit", "Choose a date and we will confirm the visit, the meeting point and the documents available for review."],
  callback: ["Request a callback", "Share your number and an advisor will call you back during business hours."],
  brochure: ["Download the brochure", "Tell us where to reach you and we will share the brochure and current opportunities."],
  property: ["Enquire about this land", "Ask for documents, price details or a site visit for this listing."],
  welcome: ["Looking for land?", "Share your details and requirement, and a Guntha Mantri advisor will get in touch with suitable options."],
};

/** One accessible dialog for every lead CTA on the site (native <dialog>, focus-trapped by the browser). */
export function EnquiryModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<OpenEnquiryDetail>({});
  const [key, setKey] = useState(0);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setDetail((e as CustomEvent<OpenEnquiryDetail>).detail || {});
      setKey((k) => k + 1);
      ref.current?.showModal();
    };
    window.addEventListener("gm:enquiry", onOpen);
    return () => window.removeEventListener("gm:enquiry", onOpen);
  }, []);

  const ft = detail.formType || "enquiry";
  const [h, p] = headings[ft] || ["Enquire with Guntha Mantri", "Tell us what you are looking for and an advisor will get back to you."];
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="gm-modal-title"
      onClick={(e) => e.target === ref.current && close()}
      className="m-auto max-h-[92svh] w-[min(640px,calc(100vw-24px))] overflow-y-auto bg-warm p-0 text-ink shadow-[var(--shadow-lift)] backdrop:bg-navy/70 backdrop:backdrop-blur-sm open:animate-fadeup"
    >
      <div className="relative border-t-4 border-gold p-6 sm:p-10">
        <button type="button" onClick={close} className="absolute right-3 top-3 grid h-11 w-11 place-items-center text-navy hover:text-gold-700" aria-label="Close">
          <X className="h-5 w-5" />
        </button>
        <p className="eyebrow">Guntha Mantri</p>
        <h2 id="gm-modal-title" className="mt-3 pr-10 font-display text-3xl">{detail.title || h}</h2>
        <p className="mt-2 mb-8 text-sm text-muted">{p}</p>
        <EnquiryForm key={key} formType={ft} propertyId={detail.propertyId} propertyTitle={detail.propertyTitle} onDone={close} />
        {whatsappLink("x") && (
          <a
            href={whatsappLink("Hello Guntha Mantri, I'm looking for land. Please guide me.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-[#25D366] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-5 w-5" aria-hidden /> Prefer WhatsApp? Chat on {whatsappDisplay()}
          </a>
        )}
      </div>
    </dialog>
  );
}
