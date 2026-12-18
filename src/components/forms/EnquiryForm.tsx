"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, Loader2, MessageCircle, AlertCircle, ArrowRight } from "lucide-react";
import { btn } from "@/components/ui/Button";
import {
  INDIAN_MOBILE,
  normaliseMobile,
  locationOptions,
  propertyTypeOptions,
  budgetOptions,
  areaOptions,
  type FormType,
} from "@/lib/lead-schema";
import { track, getUtm } from "@/lib/analytics";
import { whatsappLink } from "@/content/site";
import { emailLead } from "@/lib/email-lead";

type Props = {
  formType?: FormType;
  propertyId?: string;
  propertyTitle?: string;
  defaultLocation?: string;
  tone?: "light" | "dark";
  compact?: boolean;
  submitLabel?: string;
  onDone?: () => void;
};

type Errors = Partial<Record<string, string>>;

/** WhatsApp message pre-filled with the visitor's details, so the advisor sees the full requirement in the chat. */
function waSummary(p: Record<string, unknown>) {
  const line = (k: string, v: unknown) => (v ? `\n${k}: ${String(v)}` : "");
  return (
    "Hello Guntha Mantri, I just sent an enquiry on your website." +
    line("Name", p.fullName) +
    line("Mobile", p.mobile) +
    line("Email", p.email) +
    line("Requirement", p.message) +
    line("Location", p.location) +
    line("Property", p.propertyTitle ? `${p.propertyTitle} (${p.propertyId})` : "")
  );
}

const titles: Record<FormType, string> = {
  enquiry: "Enquire now",
  "site-visit": "Request site visit",
  callback: "Request a callback",
  brochure: "Get the brochure",
  property: "Enquire about this land",
  contact: "Send enquiry",
  location: "Get matching land",
  welcome: "Submit",
};

export function EnquiryForm({
  formType = "enquiry",
  propertyId,
  propertyTitle,
  defaultLocation,
  tone = "dark",
  compact = false,
  submitLabel,
  onDone,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const startedAt = useRef<number>(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverMsg, setServerMsg] = useState("");
  const [demoMode, setDemoMode] = useState(false);
  const [lastName, setLastName] = useState("");
  const [waText, setWaText] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const dark = tone === "light"; // "light" text on dark background
  const field = `field ${dark ? "field-dark" : ""}`;
  const label = `label ${dark ? "text-white/60!" : ""}`;
  const err = "mt-1.5 text-xs font-medium text-[#c0392b]";
  const errDark = "mt-1.5 text-xs font-medium text-[#ff9d8f]";

  const showDate = formType === "site-visit";
  const showDetails = !compact && formType !== "callback" && formType !== "welcome";
  const isWelcome = formType === "welcome";

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const name = String(fd.get("fullName") || "").trim();
    if (name.length < 2) e.fullName = "Please enter your full name";
    const mob = normaliseMobile(String(fd.get("mobile") || ""));
    if (!INDIAN_MOBILE.test(mob)) e.mobile = "Enter a valid 10-digit Indian mobile number";
    const email = String(fd.get("email") || "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Enter a valid email address";
    if (isWelcome && String(fd.get("message") || "").trim().length < 3) e.message = "Please tell us your requirement";
    if (!fd.get("consent")) e.consent = "Please agree to be contacted about your enquiry";
    if (showDate) {
      const d = String(fd.get("preferredDate") || "");
      if (!d) e.preferredDate = "Choose a preferred date";
    }
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
      return;
    }
    setState("sending");
    setServerMsg("");
    const payload = {
      formType,
      fullName: fd.get("fullName"),
      mobile: fd.get("mobile"),
      email: fd.get("email") || "",
      location: fd.get("location") || defaultLocation || "",
      propertyType: fd.get("propertyType") || "",
      budget: fd.get("budget") || "",
      landArea: fd.get("landArea") || "",
      preferredDate: fd.get("preferredDate") || "",
      preferredTime: fd.get("preferredTime") || "",
      message: fd.get("message") || "",
      consent: fd.get("consent") === "on",
      sourcePage: pathname,
      propertyId,
      propertyTitle,
      utm: getUtm(),
      website: fd.get("website") || "",
      startedAt: startedAt.current,
    };
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true") {
      // Static design preview has no server: validate locally and show the success state in demo mode.
      await new Promise((r) => setTimeout(r, 500));
      setDemoMode(true);
      setLastName(String(payload.fullName || "").split(" ")[0]);
      track("generate_lead", { form_type: formType, property_id: propertyId, source_page: pathname });
      setState("done");
      form.reset();
      return;
    }
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Errors; mode?: string };
      // Server validated it (spam checks passed): also email it to the owner's inbox.
      const emailed = res.ok && data.ok ? await emailLead({ ...payload, mobile: `+91${String(payload.mobile || "").replace(/\D/g, "").slice(-10)}` }) : false;
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerMsg(data.error || "Something went wrong. Please try again, or reach us on WhatsApp.");
        setState("error");
        return;
      }
      setDemoMode(data.mode === "unconfigured" && !emailed);
      setLastName(String(payload.fullName || "").split(" ")[0]);
      setWaText(waSummary(payload));
      track("generate_lead", { form_type: formType, property_id: propertyId, source_page: pathname });
      setState("done");
      form.reset();
    } catch {
      setServerMsg("We couldn't reach the server. Check your connection and try again.");
      setState("error");
    }
  }

  if (state === "done") {
    const wa = whatsappLink(
      waText ||
        `Hello Guntha Mantri, I just submitted an enquiry${propertyTitle ? ` about "${propertyTitle}" (${propertyId})` : ""}. My name is ${lastName}.`,
    );
    return (
      <div role="status" aria-live="polite" className={`flex flex-col items-start gap-4 py-6 ${dark ? "text-warm" : "text-navy"}`}>
        <CheckCircle2 className="h-10 w-10 text-gold" aria-hidden />
        <p className="font-display text-2xl">Thank you{lastName ? `, ${lastName}` : ""}.</p>
        <p className={dark ? "text-white/75" : "text-muted"}>
          Your {formType === "site-visit" ? "site-visit request" : "enquiry"} has been received. A Guntha Mantri advisor will contact you
          on the number you shared.
        </p>
        {demoMode && (
          <p className="border-l-2 border-gold pl-3 text-xs leading-relaxed opacity-80">
            Preview mode: the enquiry was validated, but no email, CRM or database is connected yet, so it was not delivered anywhere.
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className={btn("outline-dark", dark ? "border-white/30! text-white!" : "")} onClick={() => track("whatsapp_click", { location: "form_success" })}>
              <MessageCircle className="h-4 w-4" aria-hidden /> Continue on WhatsApp
            </a>
          )}
          <button type="button" className={btn("ghost", dark ? "text-gold!" : "")} onClick={() => { setState("idle"); onDone?.(); }}>
            {onDone ? "Close" : "Send another enquiry"}
          </button>
        </div>
      </div>
    );
  }

  const e = (k: string) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className={dark ? errDark : err}>{errors[k]}</p>
    ) : null;
  const aria = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${id}-${k}-err` } : {});

  return (
    <form noValidate onSubmit={onSubmit} className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2" aria-label={titles[formType]}>
      {propertyId && (
        <p className={`sm:col-span-2 text-xs ${dark ? "text-white/60" : "text-muted"}`}>
          Regarding: <strong className={dark ? "text-gold" : "text-navy"}>{propertyTitle}</strong> · Ref {propertyId}
        </p>
      )}
      <div>
        <label htmlFor={`${id}-name`} className={label}>Full name *</label>
        <input id={`${id}-name`} name="fullName" autoComplete="name" className={field} placeholder="Your name" {...aria("fullName")} />
        {e("fullName")}
      </div>
      <div>
        <label htmlFor={`${id}-mobile`} className={label}>Mobile number *</label>
        <input id={`${id}-mobile`} name="mobile" type="tel" inputMode="tel" autoComplete="tel" className={field} placeholder="98XXXXXXXX" {...aria("mobile")} />
        {e("mobile")}
      </div>
      {formType !== "callback" && (
        <div className={compact ? "sm:col-span-2" : ""}>
          <label htmlFor={`${id}-email`} className={label}>Email address</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" {...aria("email")} />
          {e("email")}
        </div>
      )}
      {showDetails && !propertyId && (
        <div>
          <label htmlFor={`${id}-loc`} className={label}>Interested location</label>
          <select id={`${id}-loc`} name="location" className={`${field} ${dark ? "[&>option]:text-navy" : ""}`} defaultValue={defaultLocation || ""}>
            <option value="">Select a location</option>
            {locationOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      )}
      {showDetails && !propertyId && (
        <div>
          <label htmlFor={`${id}-type`} className={label}>Property type</label>
          <select id={`${id}-type`} name="propertyType" className={`${field} ${dark ? "[&>option]:text-navy" : ""}`} defaultValue="">
            <option value="">Select a type</option>
            {propertyTypeOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      )}
      {showDetails && (
        <div>
          <label htmlFor={`${id}-budget`} className={label}>Approximate budget</label>
          <select id={`${id}-budget`} name="budget" className={`${field} ${dark ? "[&>option]:text-navy" : ""}`} defaultValue="">
            <option value="">Select a range</option>
            {budgetOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      )}
      {showDetails && !propertyId && (
        <div>
          <label htmlFor={`${id}-area`} className={label}>Required land area</label>
          <select id={`${id}-area`} name="landArea" className={`${field} ${dark ? "[&>option]:text-navy" : ""}`} defaultValue="">
            <option value="">Select an area</option>
            {areaOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      )}
      {showDate && (
        <>
          <div>
            <label htmlFor={`${id}-date`} className={label}>Preferred date *</label>
            <input id={`${id}-date`} name="preferredDate" type="date" className={`${field} ${dark ? "[color-scheme:dark]" : ""}`} {...aria("preferredDate")} />
            {e("preferredDate")}
          </div>
          <div>
            <label htmlFor={`${id}-time`} className={label}>Preferred time</label>
            <select id={`${id}-time`} name="preferredTime" className={`${field} ${dark ? "[&>option]:text-navy" : ""}`} defaultValue="">
              <option value="">Any time</option>
              <option>Morning (9 am – 12 pm)</option>
              <option>Afternoon (12 – 4 pm)</option>
              <option>Evening (4 – 7 pm)</option>
            </select>
          </div>
        </>
      )}
      {!compact && (
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-msg`} className={label}>{isWelcome ? "Your requirement *" : "Message"}</label>
          <textarea id={`${id}-msg`} name="message" rows={3} maxLength={1500} className={`${field} resize-y`} placeholder={isWelcome ? "E.g. 10 guntha NA plot near Panvel for a bungalow" : "Tell us what you are looking for"} {...(isWelcome ? aria("message") : {})} />
          {isWelcome && e("message")}
        </div>
      )}
      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <label className={`flex items-start gap-3 text-[13px] leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0 accent-[#C5A46D]" {...aria("consent")} />
          <span>
            I agree that Guntha Mantri may contact me by phone, WhatsApp or email about this enquiry, as described in the{" "}
            <a href="/privacy-policy" className="underline decoration-gold underline-offset-2">Privacy Policy</a>.
          </span>
        </label>
        {e("consent")}
      </div>
      {state === "error" && serverMsg && (
        <p role="alert" className={`sm:col-span-2 flex items-start gap-2 text-sm ${dark ? "text-[#ff9d8f]" : "text-[#c0392b]"}`}>
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {serverMsg}
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className={btn("gold", "w-full sm:w-auto")}>
          {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {state === "sending" ? "Sending…" : submitLabel || titles[formType]}
          {state !== "sending" && <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />}
        </button>
      </div>
    </form>
  );
}
