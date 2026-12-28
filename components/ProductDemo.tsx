"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ProductArt } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";

// Steps through a short scripted demo while the card is on screen.
// With reduced motion it shows the finished state and stays still.
function useLoop(steps: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { setStep(steps - 1); return; }
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.3 });
    io.observe(el);
    const t = setInterval(() => { if (visible && !document.hidden) setStep((s) => (s + 1) % steps); }, ms);
    return () => { clearInterval(t); io.disconnect(); };
  }, [steps, ms]);
  return [ref, step] as const;
}

const show = (on: boolean) => `transition-all duration-500 ease-out ${on ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-2"}`;

const LABELS: Record<ProductArt, string> = {
  health: "Animated example: a patient describes symptoms, the AI suggests a General Physician and a slot is booked with a WhatsApp confirmation.",
  desk: "Animated example: a delegate pass is scanned, check-in and lunch are recorded, and a second lunch is refused.",
  face: "Animated example: a guest's selfie is matched and their photos light up in the album.",
  sports: "Animated example: a cricket score bar updates ball by ball and shows a SIX banner.",
  qa: "Animated example: an audience question arrives from a phone and climbs the list on the hall screen.",
  studio: "Animated example: the control room previews a camera, takes it to program and names the speaker on screen.",
  social: "Animated example: posts are scheduled across the week and published to each platform.",
};

export default function ProductDemo({ art }: { art: ProductArt }) {
  const Demo = { health: Health, desk: Desk, face: Face, sports: Sports, qa: QA, studio: Studio, social: Social }[art];
  return (
    <div role="img" aria-label={LABELS[art]} className="relative aspect-[16/10] overflow-hidden rounded-[16px] border border-[#222] bg-[#111]">
      <div aria-hidden="true" className="absolute inset-0"><Demo /></div>
    </div>
  );
}

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex h-full w-full flex-col gap-2 p-4 text-[12px] leading-snug text-[#ddd] ${className}`}>{children}</div>;
}

/* SANHEM Health: symptoms in, doctor booked */
function Health() {
  const [ref, s] = useLoop(6, 1300);
  return (
    <div ref={ref} className="h-full">
      <Frame>
        <div className={`max-w-[78%] self-end rounded-[12px] rounded-br-sm bg-[#0E9D6A] px-3 py-2 text-white ${show(s >= 0)}`}>Dry cough for 3 weeks, mild fever at night</div>
        <div className={`max-w-[82%] rounded-[12px] rounded-bl-sm bg-[#1d1d1d] px-3 py-2 ${show(s >= 1)}`}>A General Physician should check this. 3 doctors near you have slots today.</div>
        <div className={`flex items-center justify-between gap-3 rounded-[12px] border border-[#2a2a2a] bg-[#161616] px-3 py-2 ${show(s >= 2)}`}>
          <span><b className="block text-white">General Physician</b><span className="text-[#9a9a9a]">Clinic visit · Today 4:30 pm</span></span>
          <span className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors duration-300 ${s >= 3 ? "bg-[#0E9D6A] text-white" : "bg-white text-black"}`}>{s >= 3 ? "Booked" : "Book"}</span>
        </div>
        <div className={`mt-auto self-center rounded-full border border-[#0E9D6A]/60 bg-[#0E9D6A]/10 px-3 py-1 text-[11px] font-semibold text-[#7fe0b8] ${show(s >= 3)}`}>WhatsApp confirmation sent · reminder at 3:30 pm</div>
      </Frame>
    </div>
  );
}

/* Event Desk: pass scanned, check-in, meal claim, second lunch refused */
function Desk() {
  const [ref, s] = useLoop(6, 1300);
  const status = [
    { t: "Ready to scan", c: "border-[#333] text-[#9a9a9a]" },
    { t: "Checked in · Hall A", c: "border-[#0E9D6A] bg-[#0E9D6A]/15 text-[#7fe0b8]" },
    { t: "Lunch, Day 1 · claimed", c: "border-[#0E9D6A] bg-[#0E9D6A]/15 text-[#7fe0b8]" },
    { t: "Lunch already claimed at 1:12 pm", c: "border-red bg-red/15 text-[#ffb3a3]" },
  ][Math.min(Math.max(s - 1, 0), 3)];
  return (
    <div ref={ref} className="h-full">
      <Frame className="flex-row items-center gap-4">
        <div className="flex h-full w-[42%] flex-col justify-between rounded-[12px] bg-white p-3 text-black">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#666]">Delegate pass</span>
          <span className="grid aspect-square w-[70%] grid-cols-5 gap-[2px] self-center">
            {Array.from({ length: 25 }, (_, i) => <i key={i} className={(i * 7 + 3) % 3 ? "bg-black" : "bg-transparent"} />)}
          </span>
          <span className="text-[11px] font-bold leading-tight">Dr. Delegate<br /><span className="font-medium text-[#666]">Pass 0142</span></span>
        </div>
        <div className="flex h-full flex-1 flex-col gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#777]">Volunteer scanner</span>
          <div className="relative flex-1 overflow-hidden rounded-[12px] border border-[#2a2a2a] bg-black">
            <span className={`absolute inset-x-3 h-[2px] bg-red shadow-[0_0_12px_#EC3013] transition-all duration-700 ${s % 2 ? "top-[80%]" : "top-[15%]"}`} />
          </div>
          <div key={status.t} className={`rounded-[10px] border px-3 py-2 text-[12px] font-semibold ${status.c} animate-[art-pop_.5s_ease-out]`}>{status.t}</div>
        </div>
      </Frame>
    </div>
  );
}

/* FaceFind: selfie in, the guest's photos light up */
function Face() {
  const [ref, s] = useLoop(6, 1200);
  const found = [1, 4, 6, 8];
  const lit = (i: number) => found.indexOf(i) > -1 && found.indexOf(i) < (s - 1) * 2;
  return (
    <div ref={ref} className="h-full">
      <Frame className="flex-row items-center gap-4">
        <div className="flex w-[34%] flex-col items-center gap-2">
          <span className="relative block aspect-square w-full overflow-hidden rounded-full border-2 border-[#F2A516] bg-[#1d1d1d]">
            <span className="absolute left-1/2 top-[22%] h-[30%] w-[30%] -translate-x-1/2 rounded-full bg-[#F2A516]/80" />
            <span className="absolute bottom-[-12%] left-1/2 h-[45%] w-[62%] -translate-x-1/2 rounded-full bg-[#F2A516]/60" />
            <span className={`absolute inset-x-0 h-[2px] bg-[#F2A516] shadow-[0_0_10px_#F2A516] transition-all duration-1000 ${s % 2 ? "top-[85%]" : "top-[10%]"} ${s >= 1 && s <= 2 ? "opacity-100" : "opacity-0"}`} />
          </span>
          <span className="text-[11px] text-[#9a9a9a]">Your selfie</span>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div className="grid grid-cols-3 gap-1.5">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className={`aspect-[4/3] rounded-[6px] transition-all duration-500 ${lit(i) ? "bg-[#3a3424] ring-2 ring-[#F2A516]" : "bg-[#1d1d1d] opacity-60"}`} />
            ))}
          </div>
          <div className={`rounded-[10px] bg-[#F2A516] px-3 py-1.5 text-center text-[12px] font-bold text-black ${show(s >= 5)}`}>4 photos of you · Download all</div>
        </div>
      </Frame>
    </div>
  );
}

/* Sports Live: broadcast score bar, ball by ball */
function Sports() {
  const [ref, s] = useLoop(6, 1200);
  const balls = ["1", "4", "0", "6", "1", "W"];
  const runs = [138, 139, 143, 143, 149, 150][s];
  const wkts = s === 5 ? 4 : 3;
  return (
    <div ref={ref} className="h-full">
      <div className="relative flex h-full w-full items-end bg-[linear-gradient(180deg,#1b3a1f_0%,#2d5a2f_55%,#3f7a3a_100%)] p-3">
        <span className={`absolute left-1/2 top-[26%] -translate-x-1/2 rounded-[6px] bg-red px-5 py-2 text-[26px] font-extrabold italic tracking-[-0.02em] text-white shadow-lg transition-all duration-300 ${s === 3 ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>SIX</span>
        <div className="flex w-full items-stretch overflow-hidden rounded-[8px] bg-[#0a1020]/95 text-[11px] text-white shadow-xl">
          <span className="flex items-center bg-[#1f6fd1] px-2 font-extrabold">TIG</span>
          <span className="flex flex-col justify-center px-2 py-1.5">
            <b className="text-[15px] leading-none tabular-nums">{runs}/{wkts}</b>
            <span className="text-[#9fb0d0]">{16 + Math.floor((2 + s) / 6)}.{(2 + s) % 6} ov</span>
          </span>
          <span className="flex flex-1 flex-col justify-center border-l border-white/10 px-2">
            <span>Bowler · Ravi 3.{s % 6}</span>
            <span className="mt-0.5 flex gap-1">
              {balls.slice(0, s + 1).map((b, i) => (
                <i key={i} className={`grid h-4 w-4 place-items-center rounded-full text-[9px] font-bold not-italic ${b === "6" ? "bg-red" : b === "4" ? "bg-[#1f6fd1]" : b === "W" ? "bg-white text-black" : "bg-white/15"}`}>{b === "0" ? "•" : b}</i>
              ))}
            </span>
          </span>
          <span className="flex items-center bg-[#c9a227] px-2 font-extrabold text-black">EAG</span>
        </div>
      </div>
    </div>
  );
}

/* Live Q&A: a question from a phone climbs the hall screen */
function QA() {
  const [ref, s] = useLoop(6, 1300);
  const votes = [0, 1, 6, 14, 23, 23][s];
  const rows = [
    { q: "How long is recovery after the procedure?", v: 18 },
    { q: "Is this approach safe for older patients?", v: 11 },
  ];
  const mineOnTop = votes > 18;
  const mine = (
    <div key="mine" className={`flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-1.5 transition-all duration-500 ${s >= 5 ? "bg-red text-white" : "bg-white/10"} ${show(s >= 1)}`}>
      <span className="truncate">Will the slides be shared?</span><b className="tabular-nums">{votes}</b>
    </div>
  );
  return (
    <div ref={ref} className="h-full">
      <Frame className="flex-row gap-3">
        <div className="flex w-[34%] flex-col gap-1.5 rounded-[14px] border border-[#2a2a2a] bg-[#161616] p-2">
          <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#777]">Your phone</span>
          <span className="rounded-[6px] bg-black p-1.5 text-[10px] leading-tight text-[#ccc]">Will the slides be shared?</span>
          <span className={`mt-auto rounded-[6px] py-1 text-center text-[10px] font-bold transition-colors ${s >= 1 ? "bg-[#0E9D6A] text-white" : "bg-white text-black"}`}>{s >= 1 ? "Sent" : "Ask"}</span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5 rounded-[10px] bg-black p-2.5">
          <span className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.1em] text-[#777]"><span>Hall A · LED wall</span>{s >= 5 && <span className="text-red">On stage</span>}</span>
          {mineOnTop && mine}
          {rows.map((r) => (
            <div key={r.q} className="flex items-center justify-between gap-2 rounded-[8px] bg-white/10 px-2.5 py-1.5"><span className="truncate">{r.q}</span><b className="tabular-nums">{r.v}</b></div>
          ))}
          {!mineOnTop && mine}
        </div>
      </Frame>
    </div>
  );
}

/* Live Studio: preview, TAKE, program with a lower third */
function Studio() {
  const [ref, s] = useLoop(6, 1200);
  const cams = ["#3b4b6b", "#6b3b4b", "#3b6b55", "#6b5a3b"];
  const program = s >= 3 ? 1 : 0;
  const preview = s >= 3 ? 2 : 1;
  return (
    <div ref={ref} className="h-full">
      <Frame className="gap-2 p-3">
        <div className="flex items-center gap-2 text-[10px] font-bold">
          <span className="text-red">● LIVE</span>
          <span className="rounded-full bg-[#0E9D6A]/20 px-2 py-0.5 text-[#7fe0b8]">YouTube</span>
          <span className="rounded-full bg-[#0E9D6A]/20 px-2 py-0.5 text-[#7fe0b8]">Facebook</span>
          <span className="rounded-full bg-[#0E9D6A]/20 px-2 py-0.5 text-[#7fe0b8]">Instagram</span>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2">
          <div className="relative overflow-hidden rounded-[6px] border-2 border-[#0E9D6A]" style={{ background: cams[preview] }}>
            <span className="absolute left-1.5 top-1 text-[9px] font-bold text-white/80">PREVIEW</span>
          </div>
          <div className="relative overflow-hidden rounded-[6px] border-2 border-red transition-colors duration-300" style={{ background: cams[program] }}>
            <span className="absolute left-1.5 top-1 text-[9px] font-bold text-white/80">PROGRAM</span>
            <span className={`absolute bottom-1.5 left-1.5 flex items-center gap-1.5 rounded-[3px] bg-black/80 py-0.5 pl-1 pr-2 transition-all duration-500 ${s >= 4 ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}>
              <i className="h-4 w-[3px] bg-red" /><span className="text-[9px] leading-tight"><b className="block text-white">Keynote speaker</b>Hall A</span>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {cams.map((c, i) => (
            <span key={i} className={`grid h-6 flex-1 place-items-center rounded-[4px] text-[10px] font-bold text-white ring-2 ${i === program ? "ring-red" : i === preview ? "ring-[#0E9D6A]" : "ring-transparent"}`} style={{ background: c }}>{i + 1}</span>
          ))}
          <span className={`rounded-[4px] px-3 py-1 text-[10px] font-extrabold transition-colors duration-200 ${s === 2 ? "bg-red text-white" : "bg-white text-black"}`}>TAKE</span>
        </div>
      </Frame>
    </div>
  );
}

/* NexusFlow: a week of posts scheduled and published */
function Social() {
  const [ref, s] = useLoop(7, 1100);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const posts = [["IG", 0], ["FB", 1], ["YT", 2], ["X", 3], ["IG", 4]] as const;
  return (
    <div ref={ref} className="h-full">
      <Frame>
        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#777]">This week</span>
        <div className="grid flex-1 grid-cols-5 gap-1.5">
          {days.map((d, i) => (
            <div key={d} className="flex flex-col gap-1.5 rounded-[8px] bg-[#161616] p-1.5">
              <span className="text-[10px] text-[#888]">{d}</span>
              {posts.filter(([, day]) => day === i).map(([p]) => (
                <span key={p + i} className={`rounded-[4px] py-1 text-center text-[10px] font-bold ${s > i ? "bg-white text-black" : "bg-white/10 text-transparent"} transition-all duration-500`}>{p}</span>
              ))}
            </div>
          ))}
        </div>
        <div className={`self-start rounded-full bg-white/10 px-3 py-1 text-[11px] ${show(s >= 6)}`}>5 posts scheduled · 2 published</div>
      </Frame>
    </div>
  );
}
