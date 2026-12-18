import { leadEmail } from "@/content/site";

const labels: Record<string, string> = {
  welcome: "Website pop-up enquiry",
  enquiry: "General enquiry",
  "site-visit": "Site visit request",
  callback: "Callback request",
  property: "Property enquiry",
  brochure: "Brochure request",
  contact: "Contact page enquiry",
  location: "Location enquiry",
};

/**
 * Sends the enquiry to the owner's inbox through FormSubmit.co (browser → FormSubmit → Gmail).
 * Returns true when FormSubmit accepted it. The very first submission only sends FormSubmit's
 * one-time activation email; enquiries are delivered after the owner clicks "Activate Form".
 */
export async function emailLead(payload: Record<string, unknown>): Promise<boolean> {
  if (!leadEmail) return false;
  const type = String(payload.formType || "enquiry");
  const rows: Record<string, string> = {
    "Enquiry type": labels[type] || type,
    Name: String(payload.fullName || ""),
    Mobile: String(payload.mobile || ""),
    Email: String(payload.email || ""),
    Requirement: String(payload.message || ""),
    Location: String(payload.location || ""),
    "Property type": String(payload.propertyType || ""),
    Budget: String(payload.budget || ""),
    "Land area": String(payload.landArea || ""),
    "Preferred date": String(payload.preferredDate || ""),
    "Preferred time": String(payload.preferredTime || ""),
    Property: payload.propertyTitle ? `${payload.propertyTitle} (${payload.propertyId})` : "",
    "Sent from page": typeof window !== "undefined" ? window.location.href : String(payload.sourcePage || ""),
  };
  const body = Object.fromEntries(Object.entries(rows).filter(([, v]) => v));
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(leadEmail)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...body,
        _subject: `New ${labels[type] || "enquiry"} – ${rows.Name} – Guntha Mantri website`,
        _template: "table",
        _captcha: "false",
        ...(rows.Email ? { _replyto: rows.Email } : {}),
      }),
      signal: AbortSignal.timeout(10000),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
    return res.ok && String(data.success) === "true";
  } catch {
    return false;
  }
}
