import { NextResponse, type NextRequest } from "next/server";

// "Share your details" on flyhisocial.com/links (visiting card QR and NFC taps).
// Saves the visitor to Supabase (flyhi_card_leads, insert-only for this public key) and,
// when CONTACT_WEBHOOK_URL is set, forwards it to n8n the same way as the contact form.
const SUPABASE_URL = "https://ctocstcndzasusicazzy.supabase.co";
const SUPABASE_KEY = "sb_publishable_4DwFotfLWPPD7B38iOE91w_1FvH9K8t";

const CARDS: Record<string, string> = { santosh: "Santosh Kumar Panigrahi", aditya: "Aditya Barik", company: "FlyHi Social" };
const SOURCES = new Set(["qr", "instagram", "card", "card_aditya", "nfc", "nfc_aditya", "invoice", "direct", "other", "stream"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s-]{8,16}$/;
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
  if (raw.length > 4000) return fail(413, "too_large");
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return fail(400, "invalid"); }

  // Bots fill the hidden field or submit instantly; pretend success.
  const elapsed = now - Number(body.startedAt ?? 0);
  if (clean(body.website, 200) || !Number.isFinite(elapsed) || elapsed < 2500) return NextResponse.json({ ok: true });

  const card = typeof body.card === "string" && body.card in CARDS ? body.card : "company";
  const source = typeof body.source === "string" && SOURCES.has(body.source) ? body.source : "other";
  const name = clean(body.name, 80);
  const contact = clean(body.contact, 120);
  const company = clean(body.company, 100);
  const note = clean(body.note, 500);
  if (name.length < 2 || !(EMAIL.test(contact) || PHONE.test(contact))) return fail(422, "invalid");

  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/flyhi_card_leads`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ card, source, name, contact, company: company || null, note: note || null }),
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) return fail(502, "upstream");
  } catch { return fail(502, "upstream"); }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (url) {
    const message = [`Shared their details on ${CARDS[card]}'s visiting card (${source}).`, company && `Company: ${company}`, note && `Note: ${note}`].filter(Boolean).join("\n");
    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(process.env.CONTACT_WEBHOOK_SECRET ? { "X-FlyHi-Secret": process.env.CONTACT_WEBHOOK_SECRET } : {}) },
        body: JSON.stringify({ name, contact, message, interest: "Something else", source: "flyhisocial.com/links", receivedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(6000),
      });
    } catch { /* saved already; the alert is best-effort */ }
  }
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
