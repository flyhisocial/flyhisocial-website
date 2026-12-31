import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import TransitionLink from "@/components/TransitionLink";
import ApplyForm from "@/components/ApplyForm";
import { Arrow, Reveal, SplitReveal } from "@/components/effects";
import { roles, terms } from "@/lib/careers";
import { site } from "@/lib/content";
import { jsonLd as toJsonLd } from "@/lib/jsonld";

const TITLE = "Careers and paid internships at FlyHi Social";
const DESCRIPTION =
  "Paid internships at FlyHi Social, Bhubaneswar: event desk, live streaming, marketing and client outreach, client calling, and brand and social media with AI tools. Certificate, recommendation letter and first pick for permanent roles.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/careers" },
  openGraph: { title: `${TITLE}`, description: DESCRIPTION, url: "/careers", type: "website" },
};

const PAGE = `${site.url}/careers`;
const posted = "2027-01-01";
const structured = [
  ...roles.map((r) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: r.title,
    description: `<p>${r.summary}</p><ul>${r.work.map((w) => `<li>${w}</li>`).join("")}</ul><p>${r.where} ${r.pay}</p>`,
    datePosted: posted,
    validThrough: "2027-03-31",
    employmentType: "INTERN",
    hiringOrganization: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, sameAs: site.url },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", postalCode: "751014", addressCountry: "IN" } },
    ...(r.where.startsWith("Remote") || r.where.startsWith("Anywhere") ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "India" } } : {}),
    directApply: true,
    url: `${PAGE}#${r.slug}`,
  })),
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Careers", item: PAGE },
    ],
  },
];

export default function CareersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(structured) }} />
      <section className="wrap flex flex-col gap-8 pb-16 pt-32 md:pb-24 md:pt-40">
        <Reveal delay={0.4}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] font-semibold text-mute">
            <TransitionLink href="/" className="hover:text-white">Home</TransitionLink><span>/</span>
            <span className="text-white" aria-current="page">Careers</span>
          </nav>
        </Reveal>
        <SplitReveal as="h1" onLoad delay={0.5} className="display text-[clamp(46px,7vw,112px)]"
          lines={["Paid internships", <span key="r" className="text-red">on real events.</span>]} />
        <Reveal delay={0.8} as="p" className="max-w-[720px] text-[18px] leading-relaxed text-[#b5b5b5] md:text-[20px]">
          FlyHi Social runs registration desks, live streams and recordings at conferences across Odisha, and builds websites, brands and AI tools for clients.
          We are a small team and want interns for event days and for finding new clients. You get paid for every event, a certificate, and first pick when we hire permanent staff.
        </Reveal>
        <Reveal delay={0.9}>
          <a href="#apply" className="btn btn-red">Apply now <Arrow /></a>
        </Reveal>
      </section>

      <section className="wrap pb-16 md:pb-24" aria-labelledby="how">
        <h2 id="how" className="mb-8 text-[12px] font-bold tracking-[0.16em] text-white">HOW THE INTERNSHIP WORKS</h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((t) => (
            <div key={t.name} className="flex flex-col gap-2">
              <dt className="text-[22px] font-extrabold tracking-[-0.02em]">{t.name}</dt>
              <dd className="max-w-[380px] text-[16px] leading-relaxed text-[#b5b5b5]">{t.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-label="Open internships">
        <h2 className="mb-8 text-[12px] font-bold tracking-[0.16em] text-white">OPEN INTERNSHIPS</h2>
        <ul className="flex flex-col border-t border-line">
          {roles.map((r) => (
            <li key={r.slug} id={r.slug} className="scroll-mt-28 border-b border-line py-10 md:py-14">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
                <div className="flex flex-col gap-4 lg:col-span-5">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-mute">{r.kind}</span>
                  <h3 className="text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.02] tracking-[-0.03em]">{r.title}</h3>
                  <p className="max-w-[460px] text-[17px] leading-relaxed text-[#d6d6d6]">{r.summary}</p>
                  <dl className="flex flex-col gap-2 text-[15px] leading-relaxed text-[#b5b5b5]">
                    <div><dt className="inline font-bold text-white">Where: </dt><dd className="inline">{r.where}</dd></div>
                    <div><dt className="inline font-bold text-white">Pay: </dt><dd className="inline">{r.pay}</dd></div>
                  </dl>
                  <a href={`#apply-${r.slug}`} className="btn btn-ghost mt-2 self-start">Apply for this internship <Arrow /></a>
                </div>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
                  <div className="flex flex-col gap-3">
                    <h4 className="text-[12px] font-bold tracking-[0.16em] text-white">WHAT YOU WILL DO</h4>
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-[16px] leading-relaxed text-[#cfcfcf]">{r.work.map((w) => <li key={w}>{w}</li>)}</ul>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h4 className="text-[12px] font-bold tracking-[0.16em] text-white">WHAT WE LOOK FOR</h4>
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-[16px] leading-relaxed text-[#cfcfcf]">{r.want.map((w) => <li key={w}>{w}</li>)}</ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="apply" className="wrap grid scroll-mt-20 grid-cols-1 gap-14 bg-red py-24 text-black md:py-32 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <Reveal className="eyebrow on-red font-bold">Apply</Reveal>
          <SplitReveal className="display text-[clamp(52px,7.5vw,120px)]" lines={["Tell us", "about you."]} />
          <p className="max-w-[440px] text-[17px] font-semibold leading-relaxed">
            No CV needed. Fill the form and we will call you. Questions first? WhatsApp us on{" "}
            <a href={`${site.whatsapp}?text=${encodeURIComponent("Hi FlyHi, I have a question about the open roles.")}`} className="underline underline-offset-4">{site.whatsappDisplay}</a>{" "}
            or email <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>.
          </p>
        </div>
        <Reveal className="lg:col-span-6 lg:col-start-7">
          <span id="apply-event_desk" /><span id="apply-live_streaming" /><span id="apply-client_outreach" /><span id="apply-telecaller" /><span id="apply-brand_ai" />
          <ApplyForm />
        </Reveal>
      </section>
      <Footer />
    </>
  );
}
