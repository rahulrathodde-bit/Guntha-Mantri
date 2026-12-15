import "server-only";
import type { Lead } from "./lead-schema";

export type StoredLead = Omit<Lead, "website" | "turnstileToken" | "startedAt"> & {
  id: string;
  receivedAt: string;
  ip?: string;
  userAgent?: string;
};

type Result = { channel: string; ok: boolean; error?: string };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Generic CRM / automation webhook (Zapier, Make, n8n, HubSpot/Zoho/LeadSquared forms, Google Apps Script…). */
async function toWebhook(lead: StoredLead): Promise<Result | null> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEAD_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.LEAD_WEBHOOK_SECRET } : {}),
    },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(8000),
  });
  return { channel: "webhook", ok: res.ok, error: res.ok ? undefined : `HTTP ${res.status}` };
}

/** Email notification via Resend's HTTP API (no SDK dependency). */
async function toEmail(lead: StoredLead): Promise<Result | null> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!key || !to || !from) return null;
  const rows = Object.entries({
    Type: lead.formType, Name: lead.fullName, Mobile: lead.mobile, Email: lead.email, Location: lead.location,
    "Property type": lead.propertyType, Budget: lead.budget, "Land area": lead.landArea, "Preferred date": lead.preferredDate,
    "Preferred time": lead.preferredTime, Property: lead.propertyTitle ? `${lead.propertyTitle} (${lead.propertyId})` : "",
    "Source page": lead.sourcePage, Message: lead.message, UTM: lead.utm ? Object.entries(lead.utm).map(([k, v]) => `${k}=${v}`).join(", ") : "",
  }).filter(([, v]) => v);
  const html = `<h2 style="font-family:Georgia">New ${esc(lead.formType)} enquiry</h2><table cellpadding="6" style="border-collapse:collapse;font-family:Arial;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#666;border-bottom:1px solid #eee">${esc(k)}</td><td style="border-bottom:1px solid #eee"><b>${esc(String(v))}</b></td></tr>`)
    .join("")}</table><p style="color:#999;font-size:12px">Lead ${lead.id} · ${lead.receivedAt}</p>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: lead.email || undefined,
      subject: `New ${lead.formType} enquiry – ${lead.fullName}${lead.propertyId ? ` – ${lead.propertyId}` : ""}`,
      html,
    }),
    signal: AbortSignal.timeout(8000),
  });
  return { channel: "email", ok: res.ok, error: res.ok ? undefined : `HTTP ${res.status}` };
}

/** Store in Supabase (table `leads`, see docs/supabase.sql) via PostgREST. */
async function toSupabase(lead: StoredLead): Promise<Result | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/leads`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      id: lead.id, received_at: lead.receivedAt, form_type: lead.formType, full_name: lead.fullName, mobile: lead.mobile,
      email: lead.email || null, location: lead.location || null, property_type: lead.propertyType || null, budget: lead.budget || null,
      land_area: lead.landArea || null, preferred_date: lead.preferredDate || null, preferred_time: lead.preferredTime || null,
      message: lead.message || null, source_page: lead.sourcePage, property_id: lead.propertyId || null,
      property_title: lead.propertyTitle || null, utm: lead.utm || null, consent: true,
    }),
    signal: AbortSignal.timeout(8000),
  });
  return { channel: "supabase", ok: res.ok, error: res.ok ? undefined : `HTTP ${res.status}` };
}

export async function deliverLead(lead: StoredLead) {
  const settled = await Promise.allSettled([toSupabase(lead), toEmail(lead), toWebhook(lead)]);
  const results = settled
    .map((s) => (s.status === "fulfilled" ? s.value : { channel: "unknown", ok: false, error: String(s.reason) }))
    .filter((r): r is Result => r !== null);
  return { configured: results.length > 0, delivered: results.some((r) => r.ok), results };
}

export async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured → rely on honeypot, timing and rate limit
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    signal: AbortSignal.timeout(6000),
  });
  const data = (await res.json()) as { success?: boolean };
  return !!data.success;
}
