import { homeFaqs, projects, saasProducts, site } from "@/lib/content";
import { videos, watchUrlOf } from "@/lib/videos";
import { services } from "@/lib/services";
import { solutions } from "@/lib/solutions";

export const dynamic = "force-static";

// /llms.txt — a plain-text map of the site for AI assistants (llmstxt.org format).
// Generated from the same content as the pages, so it never goes out of date.
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Founded by ${site.founder.name}. ${site.credentials}. Address: ${site.address.join(", ")}. Phone: ${site.phoneDisplay}. WhatsApp: ${site.whatsappDisplay}. Email: ${site.email}.`,
    "",
    "## Profiles",
    ...site.socials.map((s) => `- [${s.name}](${s.href})`),
    `- [Google Maps](${site.maps})`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.seoTitle}](${site.url}/services/${s.slug}): ${s.metaDescription}`),
    "",
    "## Solutions",
    ...solutions.map((s) => `- [${s.seoTitle}](${site.url}/services/${s.slug}): ${s.metaDescription}`),
    "",
    "## Products",
    ...saasProducts.map((p) => (p.url ? `- [${p.name}](${p.url}): ${p.body}` : `- ${p.name} (${p.status.toLowerCase()}): ${p.body}`)),
    "",
    "## Free tools",
    `- [Free AI Copy Checker](${site.url}/check): scores how AI-written a web page sounds and quotes the lines that give it away.`,
    "",
    "## Work",
    `- [All work and videos](${site.url}/work): live streams, product demos, films and case studies.`,
    ...projects.map((p) => `- [${p.name}](${site.url}/work/${p.slug}): ${p.summary}`),
    "",
    "## Videos",
    ...videos.map((v) => `- [${v.title}](${watchUrlOf(v)}) (${v.category}, ${v.date}): ${v.blurb}`),
    "",
    "## FAQs",
    ...homeFaqs.map((f) => `- ${f.q} ${f.a}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
