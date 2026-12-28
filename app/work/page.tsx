import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import TransitionLink from "@/components/TransitionLink";
import WorkGallery from "@/components/WorkGallery";
import { Cover } from "@/components/Brand";
import { Arrow, Reveal, SplitReveal } from "@/components/effects";
import { projects, site } from "@/lib/content";
import { CHANNEL_URL, thumbOf, videos, watchUrlOf } from "@/lib/videos";
import { jsonLd as toJsonLd } from "@/lib/jsonld";

const TITLE = "Our work: live streams, product demos and films";
const DESCRIPTION =
  "Watch FlyHi Social's work: conference live streams from Bhubaneswar and across Odisha, demos of FaceFind and Event Desk, our showreel, and case studies of what we built for clients.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work" },
  openGraph: { title: `${TITLE} · FlyHi Social`, description: DESCRIPTION, url: "/work", type: "website" },
};

const PAGE = `${site.url}/work`;
const structured = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${PAGE}#page`,
    name: TITLE,
    url: PAGE,
    description: DESCRIPTION,
    publisher: { "@id": `${site.url}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: videos.map((v, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "VideoObject",
          name: v.title,
          description: v.blurb,
          thumbnailUrl: v.poster ? `${site.url}${v.poster}` : thumbOf(v),
          uploadDate: v.date,
          duration: v.duration,
          ...(v.youtube ? { embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtube}`, url: watchUrlOf(v) } : { contentUrl: `${site.url}${v.file}` }),
          publisher: { "@id": `${site.url}/#organization` },
        },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Work", item: PAGE },
    ],
  },
];

export default function WorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(structured) }} />
      <section className="wrap flex flex-col gap-10 pb-20 pt-32 md:gap-14 md:pb-28 md:pt-40">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex max-w-[900px] flex-col gap-6">
            <Reveal delay={0.4}>
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] font-semibold text-mute">
                <TransitionLink href="/" className="hover:text-white">Home</TransitionLink><span>/</span>
                <span className="text-white" aria-current="page">Work</span>
              </nav>
            </Reveal>
            <SplitReveal as="h1" onLoad delay={0.5} className="display text-[clamp(46px,7vw,112px)]"
              lines={["Watch the work.", <span key="r" className="text-red">Then read how.</span>]} />
            <Reveal delay={0.8} as="p" className="max-w-[640px] text-[18px] leading-relaxed text-[#b5b5b5] md:text-[20px]">
              Conference live streams, demos of the products we run, and our showreel. Below them, the case studies of what we built for clients.
            </Reveal>
          </div>
          <Reveal delay={0.9}>
            <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">More on our YouTube <Arrow /></a>
          </Reveal>
        </div>
        <WorkGallery />
      </section>

      <section className="wrap bg-white py-20 text-black md:py-32">
        <div className="mb-12 flex flex-col gap-6">
          <Reveal className="eyebrow text-mute-dark">Case studies</Reveal>
          <SplitReveal className="h2" lines={["What we built, and why."]} />
        </div>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <TransitionLink href={`/work/${p.slug}`} data-cursor="View" className="group flex flex-col gap-5">
                <span className="relative block aspect-[16/10] overflow-hidden rounded-[22px]">
                  <span className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105">
                    <Cover cover={p.cover} sub={p.coverSub} bg={p.bg} accent={p.accent} image={p.image} alt={p.alt} />
                  </span>
                </span>
                <span className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-mute-dark">{p.kicker}</span>
                  <span className="text-[30px] font-extrabold tracking-[-0.02em] transition-colors group-hover:text-red-deep">{p.name}</span>
                  <span className="max-w-[560px] text-[16px] leading-relaxed text-[#3d3d3d]">{p.summary}</span>
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap flex flex-col items-start gap-8 bg-red py-20 text-black md:py-28">
        <Reveal className="eyebrow on-red font-bold">Your event next</Reveal>
        <SplitReveal className="display text-[clamp(44px,6.5vw,104px)]" lines={["Want it streamed", "like this?"]} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={`${site.whatsapp}?text=${encodeURIComponent("Hi FlyHi, I saw your work page and want to talk about an event.")}`} className="btn btn-ink">Chat on WhatsApp <Arrow /></a>
          <TransitionLink href="/#contact" className="btn btn-line">Send an enquiry</TransitionLink>
        </div>
      </section>
      <Footer />
    </>
  );
}
