import { NextResponse, type NextRequest } from "next/server";
import { roleBySlug } from "@/lib/careers";

// Job applications from flyhisocial.com/careers. Saved to Supabase (flyhi_job_applications,
// insert-only for this public key) and, when CONTACT_WEBHOOK_URL is set, forwarded to n8n
// like the contact form. Applications are read on the PIN-protected /applicants page.
const SUPABASE_URL = "https://ctocstcndzasusicazzy.supabase.co";
const SUPABASE_KEY = "sb_publishable_4DwFotfLWPPD7B38iOE91w_1FvH9K8t";
const PHONE = /^\+?[0-9\s-]{8,16}$/;
const LINK = /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";
const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return fail(403, "forbidden");

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now); hits.set(ip, list);
  if (list.length > 5) return fail(429, "too_many_requests");

  const raw = await req.text();
  if (raw.length > 5000) return fail(413, "too_large");
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return fail(400, "invalid"); }

  // Bots fill the hidden field or submit instantly; pretend success.
  const elapsed = now - Number(body.startedAt ?? 0);
  if (clean(body.website, 200) || !Number.isFinite(elapsed) || elapsed < 3000) return NextResponse.json({ ok: true });

  const role = typeof body.role === "string" && body.role in roleBySlug ? (body.role as keyof typeof roleBySlug) : null;
  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const city = clean(body.city, 60);
  const experience = clean(body.experience, 600);
  const availability = clean(body.availability, 60);
  const link = clean(body.link, 200);
  if (!role || name.length < 2 || !PHONE.test(phone) || city.length < 2 || experience.length < 2) return fail(422, "invalid");
  if (link && !LINK.test(link)) return fail(422, "invalid");

  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/flyhi_job_applications`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ role, name, phone, city, experience, availability: availability || null, link: link || null }),
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) return fail(502, "upstream");
  } catch { return fail(502, "upstream"); }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (url) {
    const message = [`Job application: ${roleBySlug[role].title}`, `City: ${city}`, availability && `Available: ${availability}`, `Experience: ${experience}`, link && `Work: ${link}`].filter(Boolean).join("\n");
    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(process.env.CONTACT_WEBHOOK_SECRET ? { "X-FlyHi-Secret": process.env.CONTACT_WEBHOOK_SECRET } : {}) },
        body: JSON.stringify({ name, contact: phone, message, interest: "Something else", source: "flyhisocial.com/careers", receivedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(6000),
      });
    } catch { /* saved already; the alert is best-effort */ }
  }
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
