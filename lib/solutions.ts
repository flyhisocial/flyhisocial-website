// Specialist solution pages that sit under each practice (e.g. Enterprise → ERP Solutions).
// Each page: what it is, the platforms or practice areas we cover, how we work, proof, FAQs and a direct line.

import type { SceneKind } from "@/components/three/Scenes";
import type { IconName } from "@/components/Icons";

export type SolutionItem = { name: string; body: string; mark?: string; icon?: IconName };
export type SolutionGroup = { title: string; intro: string; items: SolutionItem[] };

export type Solution = {
  slug: string;
  name: string;
  parent: string; // service slug in services.ts
  scene: SceneKind;
  seoTitle: string;
  metaDescription: string;
  headline: [string, string];
  lede: string;
  statement: [string, string];
  overview: string[];
  groups: SolutionGroup[];
  steps: { name: string; body: string }[];
  featured?: string; // project slug
  faqs: { q: string; a: string }[];
  desk: string; // "cloud & AI desk"
  ctaLine: string;
  menu?: false; // kept out of the main menu until there is a case study to show
};

export const solutions: Solution[] = [
  {
    slug: "erp-solutions",
    menu: false,
    name: "ERP Solutions",
    parent: "cloud-erp-enterprise",
    scene: "enterprise",
    seoTitle: "ERP Solutions: SAP, Oracle, Dynamics 365",
    metaDescription:
      "ERP planning, implementation support and integration for SAP S/4HANA, Oracle, Dynamics 365, ServiceNow and Salesforce. FlyHi Social, Bhubaneswar.",
    headline: ["One system for", "the whole business."],
    lede: "ERP planning, implementation support and integration that connect finance, inventory, sales and operations in one place.",
    statement: [
      "Most businesses don't need more software.",
      "They need the software they already have to talk to each other.",
    ],
    overview: [
      "When finance, stock, sales and service live in separate tools, people spend their day re-typing numbers and chasing reports. An ERP puts them on one source of truth, if it's chosen well and set up around how your business really works.",
      "We help you pick the right platform, shape it to your processes, move your data across, and connect it to the website, WhatsApp, e-commerce and reporting tools around it.",
    ],
    groups: [
      {
        title: "Platforms we work with",
        intro: "Enterprise systems we plan around, integrate and extend.",
        items: [
          { name: "SAP S/4HANA", mark: "SAP", body: "Planning, integration and reporting around SAP S/4HANA, including links to the tools your teams use every day." },
          { name: "Oracle", mark: "ORA", body: "Oracle Cloud ERP and NetSuite for finance, procurement and multi-entity operations." },
          { name: "JD Edwards", mark: "JDE", body: "Upgrades, integrations and support for existing JD Edwards installations." },
          { name: "Microsoft Dynamics 365", mark: "D365", body: "Dynamics 365 for businesses already on Microsoft, from finance to field service." },
          { name: "ServiceNow", mark: "SN", body: "IT and service workflows, including tickets, approvals and asset tracking, in one place." },
          { name: "Salesforce", mark: "SF", body: "CRM that connects sales and service to your ERP, so customers and orders stay in sync." },
        ],
      },
      {
        title: "What we deliver",
        intro: "The work that makes an ERP actually get used.",
        items: [
          { name: "Process mapping", icon: "flow", body: "We document how orders, stock and money move today, and design how they should." },
          { name: "Custom modules", icon: "grid", body: "Forms, workflows and approval flows built for the way your business actually runs." },
          { name: "Data migration", icon: "database", body: "Legacy data from spreadsheets or older systems cleaned, mapped and moved without losing history." },
          { name: "Integrations", icon: "link", body: "Your ERP connected to your website, e-commerce, WhatsApp and payment tools." },
          { name: "Dashboards", icon: "chart", body: "Live views of sales, stock and cash that leadership can open on a phone." },
          { name: "Training & support", icon: "users", body: "Hands-on training for each team, and help when questions come up after go-live." },
        ],
      },
    ],
    steps: [
      { name: "Assess", body: "Understand your processes, pain points and the systems you already have." },
      { name: "Choose", body: "Recommend the platform and scope that fit your size and budget." },
      { name: "Implement in phases", body: "Configure, customise and migrate one department at a time." },
      { name: "Train & support", body: "Teach every team, then keep improving as you grow." },
    ],
    faqs: [
      { q: "Which ERP is right for a growing Indian business?", a: "It depends on your size, industry and existing tools. Smaller businesses often do well with a cloud ERP they can grow into, while larger groups may need SAP, Oracle or Dynamics 365. We compare options against your real processes before recommending one." },
      { q: "Can you connect our ERP to our website, WhatsApp or online store?", a: "Yes. We connect ERPs to websites, e-commerce, WhatsApp and payment tools through their APIs or automation platforms, so orders and stock update without re-typing." },
      { q: "Can you move our data from spreadsheets or an older system?", a: "Yes. We clean and map customers, products, stock and history, test the import, and move it across with a rollback plan." },
      { q: "Can you customise an ERP we already use?", a: "Usually, yes. We can add new forms, approval flows, reports and integrations on top of your existing system." },
    ],
    desk: "ERP desk",
    ctaLine: "Ready to connect the business?",
  },
  {
    slug: "event-management",
    name: "Event Management",
    parent: "live-streaming-event-technology",
    scene: "broadcast",
    seoTitle: "Event Management Company in Bhubaneswar",
    metaDescription:
      "Event management for conferences, summits and product launches, with hybrid streaming, AV, logistics and registration. FlyHi Social, Bhubaneswar.",
    headline: ["Events that run", "like clockwork."],
    lede: "End-to-end planning and execution for conferences, corporate summits, product launches and brand activations.",
    statement: [
      "Behind every smooth event is a plan for everything that could go wrong",
      "and a team that has already rehearsed it.",
    ],
    overview: [
      "We plan and run events from the first brief to the final report: venue layout, stage and AV, speaker schedules, registration, live streaming and the people on the ground who keep it all on time.",
      "Because we also build the technology (event websites, registration, streaming and screen content), one team is accountable for the stage and the screen.",
    ],
    groups: [
      {
        title: "What we manage",
        intro: "Every layer of the event, coordinated by one team.",
        items: [
          { name: "Conferences & summits", icon: "mic", body: "Multi-track agendas, speaker coordination, session timing and stage management." },
          { name: "Hybrid sessions", icon: "split", body: "Remote speakers and online audiences joined to the room, with rehearsed backups." },
          { name: "Live broadcasting", icon: "broadcast", body: "Multi-camera streams to YouTube, Zoom or private links, with branded graphics." },
          { name: "AV & stage", icon: "speaker", body: "Sound, lighting, LED walls and screen content planned for your venue." },
          { name: "Logistics & flow", icon: "route", body: "Floor plans, stall layouts, delegate movement, zones and contingency routes." },
          { name: "Registration & reporting", icon: "check", body: "Online registration, QR check-in, badges, attendance data and a post-event report." },
        ],
      },
    ],
    steps: [
      { name: "Brief", body: "Goals, audience, agenda, venue and budget." },
      { name: "Plan", body: "Run-of-show, layouts, vendors and technology, with backups for each." },
      { name: "Rehearse", body: "Venue walk-through, tech checks and speaker tests." },
      { name: "Deliver & report", body: "Run the day, then hand over recordings, photos and attendance data." },
    ],
    featured: "isacon-odisha-2026",
    faqs: [
      { q: "What kinds of events do you manage?", a: "Medical and academic conferences, corporate summits, product launches, exhibitions and brand activations, in person, hybrid or online." },
      { q: "Do you handle registration and delegate check-in?", a: "Yes. We handle online registration, QR passes by email and WhatsApp, fast venue check-in, badge printing and live attendance numbers." },
      { q: "Can you stream our event to remote attendees?", a: "Yes. We run multi-camera streams to YouTube, Zoom or private links, and bring remote speakers into the room." },
      { q: "Do you work outside Bhubaneswar?", a: "Yes. We're based in Bhubaneswar and work across Odisha and other cities in India." },
    ],
    desk: "events desk",
    ctaLine: "Planning an event?",
  },
  {
    slug: "marine-consultancy",
    menu: false,
    name: "Marine Consultancy",
    parent: "cloud-erp-enterprise",
    scene: "marine",
    seoTitle: "Marine Consultancy & Ship Chartering",
    metaDescription:
      "Maritime advisory for shipowners, charterers and operators: chartering, sale and purchase, technical audits, offshore support and CII/EEXI compliance.",
    headline: ["Navigating", "maritime operations."],
    lede: "Advisory for vessel operations, chartering, compliance and offshore logistics, backed by data and technology.",
    statement: [
      "Shipping decisions are expensive to get wrong,",
      "so we bring market data, technical checks and clear advice to each one.",
    ],
    overview: [
      "We advise shipowners, charterers and operators on the decisions that move the numbers: which cargo to fix, which vessel to buy or sell, how a ship is really performing and what regulation will ask of it next.",
      "Our technology practice adds what most advisors can't: dashboards, tracking and systems that turn scattered voyage and fleet data into decisions.",
    ],
    groups: [
      {
        title: "Core maritime practice areas",
        intro: "Advisory across the vessel lifecycle.",
        items: [
          { name: "Chartering & brokerage", icon: "anchor", body: "Connecting cargo owners and operators, with support on spot and time-charter negotiations across dry bulk, tanker and container segments." },
          { name: "Sale & purchase", icon: "ship", body: "Support on second-hand acquisitions, recycling decisions and newbuild placements, with independent valuations." },
          { name: "Technical audits", icon: "inspect", body: "Pre-purchase inspections, condition assessments and flag-state readiness checks to prevent downtime." },
          { name: "Market intelligence", icon: "chart", body: "Trade-lane outlooks, freight-rate trends and fleet valuation reports for owners and financiers." },
          { name: "Offshore solutions", icon: "rig", body: "Support for offshore energy projects, heavy-lift cargo and tug and barge mobilisation." },
          { name: "Green compliance", icon: "leaf", body: "Guidance on CII and EEXI ratings, cleaner-fuel readiness and emissions reporting." },
        ],
      },
    ],
    steps: [
      { name: "Understand", body: "Your fleet, trade and the decision in front of you." },
      { name: "Analyse", body: "Market data, vessel condition and regulatory exposure." },
      { name: "Advise", body: "A clear recommendation with the numbers and risks behind it." },
      { name: "Support", body: "Stay alongside through negotiation, inspection and delivery." },
    ],
    faqs: [
      { q: "What does your marine consultancy cover?", a: "Chartering and brokerage support, ship sale and purchase, technical audits, market intelligence, offshore project support and environmental compliance such as CII and EEXI." },
      { q: "Can you help us prepare for CII and EEXI requirements?", a: "Yes. We review a vessel's current rating, explain what's driving it and outline practical options to improve it, whether operational, technical or fuel-related." },
      { q: "Do you also build software for maritime operations?", a: "Yes. Through our technology practice we build fleet dashboards, tracking tools and systems that bring voyage and vessel data together." },
      { q: "Do you work with owners and operators outside India?", a: "Yes. Shipping is global, and we work with clients remotely across regions." },
    ],
    desk: "marine desk",
    ctaLine: "Facing a maritime decision?",
  },
];

export const solutionsFor = (parentSlug: string) => solutions.filter((s) => s.parent === parentSlug);

/** Solutions shown in the header menu. */
export const menuSolutions = solutions.filter((x) => x.menu !== false);
