"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { videos, videoCategories, thumbOf, clockOf, type Video } from "@/lib/videos";
import { getLenis, gsap, prefersReducedMotion } from "@/lib/motion";

const FILTERS = ["All", ...videoCategories] as const;
const dateText = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function WorkGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [playing, setPlaying] = useState<Video | null>(null);
  const grid = useRef<HTMLUListElement>(null);

  const list = useMemo(
    () => videos.filter((v) => filter === "All" || v.category === filter).sort((a, b) => b.date.localeCompare(a.date)),
    [filter],
  );

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const items = grid.current?.querySelectorAll("li");
    if (!items?.length || prefersReducedMotion()) return;
    gsap.fromTo(items, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out", stagger: 0.05, overwrite: true });
  }, [filter]);

  return (
    <>
      <div role="group" aria-label="Filter videos" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const n = f === "All" ? videos.length : videos.filter((v) => v.category === f).length;
          return (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
              className={`flex h-11 items-center gap-2 rounded-full border px-5 text-[15px] font-semibold transition-colors ${
                filter === f ? "border-white bg-white text-black" : "border-[#333] text-white hover:border-white"}`}>
              {f}<span className={`text-[12px] tabular-nums ${filter === f ? "text-black/50" : "text-mute"}`}>{n}</span>
            </button>
          );
        })}
      </div>

      <ul ref={grid} className="grid grid-flow-dense grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {list.map((v) => (
          <li key={v.youtube || v.file} className={v.format === "wide" ? "col-span-2" : ""}>
            <button type="button" onClick={() => setPlaying(v)} data-cursor="Play"
              className="group flex w-full flex-col gap-3 text-left" aria-label={`Play: ${v.title}`}>
              <span className={`relative block w-full overflow-hidden rounded-[18px] bg-[#141414] ${v.format === "wide" ? "aspect-video" : "aspect-[9/16]"}`}>
                <img src={thumbOf(v)} alt="" loading="lazy" decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (v.youtube && !img.src.includes("hqdefault")) img.src = `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`;
                    else img.style.visibility = "hidden";
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red/95 transition-transform duration-300 group-hover:scale-110">
                  <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M2 1.5v17L17 10z" fill="#fff" /></svg>
                </span>
                {v.duration && <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-[12px] font-semibold tabular-nums">{clockOf(v.duration)}</span>}
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#e8e8e8]">{v.category}</span>
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="text-[17px] font-bold leading-snug tracking-[-0.01em] transition-colors group-hover:text-red md:text-[19px]">{v.title}</span>
                <span className="text-[14px] leading-relaxed text-[#9a9a9a]">{v.blurb}</span>
                <span className="text-[13px] text-mute">{dateText(v.date)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {playing && <Player video={playing} onClose={() => setPlaying(null)} />}
    </>
  );
}

function Player({ video: v, onClose }: { video: Video; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    getLenis()?.stop();
    closeBtn.current?.focus();
    if (!prefersReducedMotion()) gsap.fromTo(box.current, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" });
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); getLenis()?.start(); };
  }, [onClose]);

  const size = v.format === "wide" ? "aspect-video w-full max-w-[1200px]" : "aspect-[9/16] h-[84svh] max-w-full";
  return (
    <div role="dialog" aria-modal="true" aria-label={v.title} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-4" onClick={onClose}>
      <div ref={box} onClick={(e) => e.stopPropagation()} className={`relative overflow-hidden rounded-2xl bg-black ${size}`}>
        {v.youtube ? (
          <iframe className="h-full w-full" title={v.title} allowFullScreen
            src={`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <video className="h-full w-full" src={v.file} poster={v.poster} controls autoPlay playsInline aria-label={v.title} />
        )}
      </div>
      <button ref={closeBtn} type="button" aria-label="Close video" onClick={onClose}
        className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black md:right-12 md:top-10">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" /></svg>
      </button>
    </div>
  );
}
