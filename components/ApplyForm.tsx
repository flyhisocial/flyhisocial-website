"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { roles, type Role } from "@/lib/careers";
import { site } from "@/lib/content";
import { Arrow } from "./effects";
import TransitionLink from "./TransitionLink";

// Apply form on /careers. Posts to /api/apply; if that fails, the applicant can send the same
// details to FlyHi's WhatsApp in one tap, so no application is lost.
export default function ApplyForm() {
  const [role, setRole] = useState<Role["slug"]>(roles[0].slug);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "busy">("idle");
  const [last, setLast] = useState("");
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
    // "Apply for this role" buttons link to #apply-<slug>.
    const pick = () => {
      const m = window.location.hash.match(/^#apply-(\w+)$/);
      if (m && roles.some((r) => r.slug === m[1])) setRole(m[1] as Role["slug"]);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const data = {
      role, name: get("name"), phone: get("phone"), city: get("city"), experience: get("experience"),
      availability: get("availability"), link: get("link"), website: get("website"), startedAt: started.current,
    };
    const title = roles.find((r) => r.slug === role)?.title ?? "";
    setLast(`Hi FlyHi, I want to apply for ${title}.\nName: ${data.name}\nPhone: ${data.phone}\nCity: ${data.city}\nExperience: ${data.experience}${data.availability ? `\nAvailable: ${data.availability}` : ""}${data.link ? `\nMy work: ${data.link}` : ""}`);
    setState("sending");
    try {
      const r = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setState(r.ok ? "sent" : r.status === 429 ? "busy" : "error");
    } catch { setState("error"); }
  };

  const field = "w-full border-b border-black/60 bg-transparent py-4 text-[18px] text-black placeholder:text-black/75 focus:border-black focus:outline-none";

  if (state === "sent") {
    return (
      <div className="flex flex-col justify-center gap-4 rounded-[22px] bg-black p-10 text-white" role="status">
        <div className="text-[34px] font-extrabold tracking-[-0.02em]">Thank you.</div>
        <p className="text-[17px] leading-relaxed text-[#b5b5b5]">We read every application. If your profile fits, we will call or WhatsApp you from {site.phoneDisplay} or {site.whatsappDisplay}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative flex flex-col gap-6" aria-label="Job application">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-[14px] font-bold uppercase tracking-[0.16em]">I&apos;m applying for</legend>
        <div className="flex flex-wrap gap-2">
          {roles.map((r) => (
            <button key={r.slug} type="button" aria-pressed={role === r.slug} onClick={() => setRole(r.slug)}
              className={`min-h-11 rounded-full border px-4 text-[14px] font-semibold transition-colors ${
                role === r.slug ? "border-black bg-black text-white" : "border-black/60 hover:border-black"}`}>{r.short}</button>
          ))}
        </div>
      </fieldset>
      <label className="sr-only" htmlFor="a-name">Your name</label>
      <input id="a-name" name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name" className={field} />
      <label className="sr-only" htmlFor="a-phone">Phone or WhatsApp number</label>
      <input id="a-phone" name="phone" required type="tel" inputMode="tel" pattern="\+?[0-9\s\-]{8,16}" maxLength={20} autoComplete="tel" placeholder="Phone or WhatsApp number" className={field} />
      <label className="sr-only" htmlFor="a-city">City</label>
      <input id="a-city" name="city" required minLength={2} maxLength={60} autoComplete="address-level2" placeholder="City you live in" className={field} />
      <label className="sr-only" htmlFor="a-exp">Your experience</label>
      <textarea id="a-exp" name="experience" required rows={3} maxLength={600} placeholder="Your experience. Fresher is fine, tell us what you have done" className={`${field} resize-none`} />
      <label className="sr-only" htmlFor="a-when">When you can work</label>
      <input id="a-when" name="availability" maxLength={60} placeholder="When can you work? For example weekends, full time" className={field} />
      <label className="sr-only" htmlFor="a-link">Link to your work</label>
      <input id="a-link" name="link" maxLength={200} inputMode="url" placeholder="Link to your work or Instagram (optional)" className={field} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="a-website">Website</label>
        <input id="a-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="text-[14px] leading-relaxed">We use these details only to consider you for work with FlyHi. See our <TransitionLink href="/privacy" className="font-semibold underline underline-offset-4">privacy policy</TransitionLink>.</p>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="btn btn-ink">
          {state === "sending" ? "Sending…" : "Send application"} <Arrow />
        </button>
        {(state === "error" || state === "busy") && (
          <span role="alert" className="text-[15px] font-semibold">
            {state === "busy" ? "Too many tries." : "Couldn't send. Check your number."}{" "}
            <a className="underline underline-offset-4" href={`${site.whatsapp}?text=${encodeURIComponent(last)}`}>Send it on WhatsApp instead</a>
          </span>
        )}
      </div>
    </form>
  );
}
