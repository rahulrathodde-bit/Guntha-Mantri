import { NextResponse, type NextRequest } from "next/server";
import { leadSchema } from "@/lib/lead-schema";
import { deliverLead, verifyTurnstile, type StoredLead } from "@/lib/leads";

/**
 * POST /api/enquiry
 * Server-side validation (zod), honeypot, minimum fill time, per-IP rate limit and optional
 * Cloudflare Turnstile, then fan-out to Supabase / email / CRM webhook (whichever are configured).
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;
// Best-effort in-memory limiter (per server instance). Use Upstash/Vercel KV or WAF rules for a global limit.
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  const now = Date.now();
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  if (Number(req.headers.get("content-length") || 0) > 20_000) {
    return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot / timing: answer like a success so bots learn nothing, but deliver nothing.
  const raw = body as { website?: string; startedAt?: number };
  if ((raw?.website && String(raw.website).length > 0) || (typeof raw?.startedAt === "number" && now - raw.startedAt < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  if (rateLimited(ip, now)) {
    return NextResponse.json({ ok: false, error: "Too many enquiries from this connection. Please try again in a few minutes, or reach us on WhatsApp." }, { status: 429 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      if (!fieldErrors[k]) fieldErrors[k] = issue.message;
    }
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  if (!(await verifyTurnstile(parsed.data.turnstileToken, ip))) {
    return NextResponse.json({ ok: false, error: "Spam check failed. Please refresh and try again." }, { status: 400 });
  }

  const { website: _hp, turnstileToken: _t, startedAt: _s, ...data } = parsed.data;
  void _hp; void _t; void _s;
  const lead: StoredLead = {
    ...data,
    mobile: `+91${data.mobile.slice(-10)}`,
    id: crypto.randomUUID(),
    receivedAt: new Date(now).toISOString(),
    ip,
    userAgent: req.headers.get("user-agent")?.slice(0, 200) || undefined,
  };

  const out = await deliverLead(lead);
  if (!out.configured) {
    console.warn("[enquiry] No lead destination configured – lead not delivered", { id: lead.id, formType: lead.formType, sourcePage: lead.sourcePage });
    return NextResponse.json({ ok: true, id: lead.id, mode: "unconfigured" });
  }
  if (!out.delivered) {
    console.error("[enquiry] All destinations failed", out.results);
    return NextResponse.json({ ok: false, error: "We couldn't submit your enquiry right now. Please try again shortly, or contact us on WhatsApp." }, { status: 502 });
  }
  const failed = out.results.filter((r) => !r.ok);
  if (failed.length) console.error("[enquiry] Partial delivery failure", failed);
  return NextResponse.json({ ok: true, id: lead.id });
}

export function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed" }, { status: 405 });
}
