import type { ReactNode } from "react";
import Footer from "@/components/sections/Footer";
import TransitionLink from "@/components/TransitionLink";
import { site } from "@/lib/content";

export default function LegalPage({ title, updated, intro, children }: { title: string; updated: string; intro: string; children: ReactNode }) {
  return (
    <>
      <article className="wrap legal flex flex-col pb-20 pt-32 md:pb-28 md:pt-40">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] font-semibold text-mute">
          <TransitionLink href="/" className="hover:text-white">Home</TransitionLink><span>/</span>
          <span className="text-white" aria-current="page">{title}</span>
        </nav>
        <h1 className="display mt-7 text-[clamp(44px,6.5vw,92px)]">{title}</h1>
        <p className="muted">Last updated {updated}</p>
        <p className="lead">{intro}</p>
        {children}
        <h2>Contact</h2>
        <p>
          {site.name}, {site.address.join(", ")}, India. Email <a href={`mailto:${site.email}`}>{site.email}</a>, call{" "}
          <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a> or WhatsApp <a href={site.whatsapp}>{site.whatsappDisplay}</a>.
          We reply to privacy requests and complaints within 7 days.
        </p>
      </article>
      <Footer />
    </>
  );
}
