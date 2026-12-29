"use client";

import { saasProducts } from "@/lib/content";
import { SplitReveal, Reveal, Arrow, Magnetic } from "../effects";
import TransitionLink from "../TransitionLink";
import ProductDemo from "../ProductDemo";

// Spotlight follows the cursor across each card.
function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/* Our own products, event tools first. Sits above the AI section on the home page. */
export default function Products() {
  return (
    <section id="products" className="wrap py-24 md:py-40">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-5">
            <Reveal className="eyebrow text-mute">Our own products</Reveal>
            <SplitReveal className="text-[clamp(34px,4vw,60px)] font-extrabold leading-none tracking-[-0.035em]" lines={["Products we build and run."]} />
          </div>
          <Magnetic><TransitionLink href="/#packages" className="btn btn-ghost">Use them at your event <Arrow /></TransitionLink></Magnetic>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saasProducts.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article onPointerMove={spot}
                className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-[22px] border border-line bg-[#0b0b0b] p-7">
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "radial-gradient(300px circle at var(--mx) var(--my), rgba(255,255,255,.08), transparent 60%)" }} />
                <ProductDemo art={p.art} />
                <span className={`w-fit rounded-full px-3 py-1 text-[12px] font-bold ${p.status === "Live" ? "bg-[#0E9D6A] text-black" : "bg-white/10 text-[#d0d0d0]"}`}>{p.status}</span>
                <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">{p.name}</h3>
                <p className="text-[16px] leading-relaxed text-[#b5b5b5]">{p.body}</p>
                {(p.demo || p.url) && (
                  <div className="mt-auto flex flex-col gap-2 pt-2">
                    {p.demo && (
                      <a href={p.demo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[15px] font-semibold text-red hover:text-white">
                        {p.demo.label} <Arrow />
                      </a>
                    )}
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[15px] font-semibold hover:text-red">
                        Visit {p.url.replace("https://", "").replace(/\/$/, "")} <Arrow />
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
