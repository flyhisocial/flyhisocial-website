import { NextResponse, type NextRequest } from "next/server";

// Private leads page (flyhisocial.com/leads). Every action carries the PIN, which is checked
// inside the database (flyhi_leads_* functions); this route only relays it. Wrong PINs are
// counted there and the page locks for 15 minutes after 8 misses.
const SUPABASE_URL = "https://ctocstcndzasusicazzy.supabase.co";
const SUPABASE_KEY = "sb_publishable_4DwFotfLWPPD7B38iOE91w_1FvH9K8t";
const STATUSES = new Set(["new", "called", "customer", "not_interested"]);
const JOB_STATUSES = new Set(["new", "called", "shortlisted", "hired", "not_now"]);
const hits = new Map<string, number[]>();
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max) : "");
const out = (status: number, body: unknown) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function rpc(fn: string, args: Record<string, unknown>) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(8000),
  });
  const text = await r.text();
  if (!r.ok) {
    const msg = /locked/.test(text) ? "locked" : /bad_pin/.test(text) ? "bad_pin" : "upstream";
    return { error: msg };
  }
  return { data: text ? JSON.parse(text) : null };
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return out(403, { error: "forbidden" });
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now); hits.set(ip, list);
  if (list.length > 60) return out(429, { error: "too_many_requests" });

  let b: Record<string, unknown>;
  try { b = JSON.parse((await req.text()).slice(0, 5000)); } catch { return out(400, { error: "invalid" }); }
  const pin = clean(b.pin, 12);
  if (!/^\d{4,12}$/.test(pin)) return out(401, { error: "bad_pin" });

  let res;
  if (b.action === "list") res = await rpc("flyhi_leads_list", { p_pin: pin });
  else if (b.action === "update") {
    const status = clean(b.status, 20);
    if (!STATUSES.has(status) || !Number.isInteger(b.id)) return out(422, { error: "invalid" });
    res = await rpc("flyhi_leads_update", { p_pin: pin, p_id: b.id, p_status: status, p_remark: clean(b.remark, 500) });
  } else if (b.action === "add") {
    const name = clean(b.name, 80), contact = clean(b.contact, 120);
    if (name.length < 2 || contact.length < 5) return out(422, { error: "invalid" });
    res = await rpc("flyhi_leads_add", { p_pin: pin, p_name: name, p_contact: contact, p_company: clean(b.company, 100), p_note: clean(b.note, 500) });
  } else if (b.action === "jobs_list") res = await rpc("flyhi_jobs_list", { p_pin: pin });
  else if (b.action === "jobs_update") {
    // Job applications from /careers, shown on /applicants with the same PIN.
    const status = clean(b.status, 20);
    if (!JOB_STATUSES.has(status) || !Number.isInteger(b.id)) return out(422, { error: "invalid" });
    res = await rpc("flyhi_jobs_update", { p_pin: pin, p_id: b.id, p_status: status, p_remark: clean(b.remark, 500) });
  } else return out(400, { error: "invalid" });

  if (res.error) return out(res.error === "bad_pin" ? 401 : res.error === "locked" ? 423 : 502, { error: res.error });
  return out(200, { ok: true, data: res.data });
}
