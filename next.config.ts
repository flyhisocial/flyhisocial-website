import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Content Security Policy: only our own scripts, styles, fonts, media and API,
// plus YouTube thumbnails and the privacy-enhanced YouTube player on /work.
// 'unsafe-inline' is needed for Next's inline bootstrap scripts on a statically rendered site.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com",
  "frame-src https://www.youtube-nocookie.com",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

// Security tripwires: a bait .env and the fake admin API it points at. Both are proxied to the
// shared FlyHi canary endpoint, which serves the bait and emails the owner when the fake keys are used.
// Nothing links to these. Do not remove; the keys in the bait are fake on purpose.
const CANARY = "https://facefind.flyhisocial.com/api/canary";
const canaryRewrites = [
  ...["/.env", "/.env.local", "/.env.production", "/.env.backup", "/.env.bak"].map((source) => ({ source, destination: `${CANARY}?bait=env&site=web` })),
  { source: "/api/internal/:p*", destination: `${CANARY}?bait=api&site=web&p=:p*` },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,            // don't advertise the framework
  productionBrowserSourceMaps: false, // don't ship source maps to visitors
  reactStrictMode: true,
  images: { unoptimized: true },
  // Addresses the old site (or people) may use, sent to the matching service or solution page.
  async redirects() {
    const map: Record<string, string> = {
      "cloud-computing-ai": "cloud-erp-enterprise", "cloud-computing": "cloud-erp-enterprise", "cloud-computing-and-ai": "cloud-erp-enterprise",
      "erp-solutions": "erp-solutions", "erp": "erp-solutions",
      "app-web-development": "web-app-development", "app-and-web-development": "web-app-development", "app-development": "web-app-development",
      "digital-marketing": "branding-digital-marketing", "event-management": "event-management",
      "marine-consultancy": "marine-consultancy", "marine": "marine-consultancy",
    };
    return [
      // One canonical address: www.flyhisocial.com → flyhisocial.com, so Google doesn't see two copies of every page.
      { source: "/:path*", has: [{ type: "host", value: "www.flyhisocial.com" }], destination: "https://flyhisocial.com/:path*", permanent: true },
      ...Object.entries(map).map(([from, to]) => ({ source: `/${from}`, destination: `/services/${to}`, permanent: true })),
      { source: "/services/app-web-development", destination: "/services/web-app-development", permanent: true },
      // These solution pages were merged into their service pages so the two stop competing on Google.
      { source: "/services/app-development", destination: "/services/web-app-development", permanent: true },
      { source: "/services/digital-marketing", destination: "/services/branding-digital-marketing", permanent: true },
      { source: "/services/cloud-computing-ai", destination: "/services/cloud-erp-enterprise", permanent: true },
    ];
  },
  // Link-in-bio page (Instagram bio, invoice QR code). Static file in /public, served at /links.
  async rewrites() {
    return {
      beforeFiles: canaryRewrites,
      afterFiles: [{ source: "/links", destination: "/links.html" }, { source: "/leads", destination: "/leads.html" }, { source: "/applicants", destination: "/applicants.html" }],
      fallback: [],
    };
  },
  async headers() {
    if (!isProd) return []; // dev tooling needs eval; production gets the full set
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
      // Private leads page: its card scanner runs the Tesseract text reader as WebAssembly.
      { source: "/vendor/tesseract/:path*", headers: [{ key: "Content-Security-Policy", value: csp.replace("script-src 'self' 'unsafe-inline'", "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'") }] },
      { source: "/leads", headers: [{ key: "Content-Security-Policy", value: csp.replace("script-src 'self' 'unsafe-inline'", "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'") }, { key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
      // Private page for internship applications from /careers (same PIN as /leads).
      { source: "/applicants", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

export default nextConfig;
