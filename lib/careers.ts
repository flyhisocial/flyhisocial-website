// Open roles on flyhisocial.com/careers. The apply form and /api/apply use these slugs,
// and the database only accepts these five (flyhi_job_applications.role).
export type Role = {
  slug: "event_desk" | "live_streaming" | "client_outreach" | "telecaller" | "brand_ai";
  title: string;
  short: string;
  kind: string;
  where: string;
  pay: string;
  summary: string;
  work: string[];
  want: string[];
};

export const roles: Role[] = [
  {
    slug: "event_desk",
    short: "Event desk",
    title: "Event desk intern",
    kind: "Internship, paid per event day",
    where: "Conferences across Odisha. Bhubaneswar based is best.",
    pay: "Fixed pay for every event day, agreed before the event. Food on event days. Travel and stay covered for events outside Bhubaneswar.",
    summary: "Run the registration desk at medical and academic conferences with our Event Desk system.",
    work: [
      "Check in delegates by scanning their QR pass on a phone or laptop",
      "Hand out ID cards, kits and meal coupons, and register walk-ins",
      "Guide delegates to halls and answer simple questions",
    ],
    want: [
      "Polite, on time and comfortable talking to doctors and guests",
      "Can use a smartphone well. We train you on our system before the event",
      "Odia and English, Hindi is a plus",
    ],
  },
  {
    slug: "live_streaming",
    short: "Live streaming",
    title: "Live streaming intern",
    kind: "Internship, paid per event day",
    where: "Events across Odisha. Bhubaneswar based is best.",
    pay: "Fixed pay for every event day, agreed before the event. Travel covered for events outside Bhubaneswar.",
    summary: "Help us stream and record conferences, cultural programmes and matches.",
    work: [
      "Set up and run cameras, tripods, cables and wireless transmitters",
      "Run the switcher and OBS, or assist the person who does",
      "Join Zoom or YouTube streams and keep sound and picture clean",
    ],
    want: [
      "Some camera, video or AV work, even at college events",
      "Ready for long days and early setups",
      "Freshers who learn fast are welcome as assistants",
    ],
  },
  {
    slug: "client_outreach",
    short: "Client outreach",
    title: "Marketing and client outreach intern",
    kind: "Internship, commission",
    where: "Anywhere in India. Odisha contacts are a big plus.",
    pay: "A share of every job that comes through you, paid when the client pays us.",
    summary: "Bring us clients who need events, live streaming, websites, branding or AI tools.",
    work: [
      "Introduce FlyHi to conference organisers, colleges, hospitals, companies and banks",
      "Set up a call or meeting between the client and our team",
      "Follow up until the client decides",
    ],
    want: [
      "A good network, or the drive to build one",
      "Clear and honest when you talk about our work",
      "Students and freshers are welcome",
    ],
  },
  {
    slug: "telecaller",
    short: "Client calling",
    title: "Client calling intern (telecaller)",
    kind: "Internship, base pay plus commission",
    where: "Work from home or from our Bhubaneswar office.",
    pay: "A small fixed monthly amount, plus a share of every client you bring who gives us work.",
    summary: "Call organisers and businesses, explain what FlyHi does and book calls with our team.",
    work: [
      "Call from our lead lists and note each answer",
      "Explain our services: event production and live streaming, registration desks and live Q&A, websites, branding and social media, AI automation, and video and photo shoots",
      "Book a call or visit for interested clients and send them our profile on WhatsApp",
    ],
    want: [
      "Clear, friendly speaking in Odia, Hindi and English",
      "Patient with people who say no",
      "Calling or sales experience helps but is not a must",
    ],
  },
  {
    slug: "brand_ai",
    short: "Brand and social media",
    title: "Brand and social media intern (AI tools)",
    kind: "Internship, paid per project",
    where: "Remote, anywhere in India.",
    pay: "Paid for each client project you work on, agreed before it starts.",
    summary: "Look after the brand, posts and reels of FlyHi's clients, using AI tools to work faster.",
    work: [
      "Plan monthly content calendars and write captions",
      "Make posts, carousels and short reels with Canva, CapCut and AI image and video tools",
      "Keep each client on brand and report what worked",
    ],
    want: [
      "A portfolio, Instagram page or Drive folder of your work",
      "Knows ChatGPT, Claude, Canva AI or similar, and still checks every word",
      "Writes natural captions, not robotic ones",
    ],
  },
];

// How every internship works. CERT_EVENTS is the number of events (or projects) before the certificate.
export const CERT_EVENTS = 5;
export const terms = [
  { name: "Paid work", text: "You are paid for every event day or project, at a rate we agree before you start. No unpaid trial days." },
  { name: "Certificate", text: `A FlyHi Social internship certificate after your first ${CERT_EVENTS} events or projects with us.` },
  { name: "Recommendation letter", text: "Interns who do strong, reliable work get a signed letter they can show colleges and employers." },
  { name: "Written agreement", text: "A short agreement before you start: your pay, your hours, and that client details and work files stay with FlyHi." },
  { name: "First pick for paid roles", text: "As FlyHi grows, our best interns are the first people we offer permanent roles to." },
];

export const roleBySlug = Object.fromEntries(roles.map((r) => [r.slug, r])) as Record<Role["slug"], Role>;
