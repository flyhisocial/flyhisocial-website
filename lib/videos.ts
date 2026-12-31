// Videos on the /work page. Newest first within each group is not required: the page sorts by date.
//
// To add one, copy a line below:
// - A YouTube video or Short: put its id (the part after watch?v= or shorts/) in `youtube`.
// - A phone recording kept on this site: put the file in public/work/ and use `file` and `poster`.
// `format` is "vertical" for phone and Shorts videos (9:16), "wide" for 16:9.

export type VideoCategory = "Live streams" | "Products" | "Films";
export type Video = {
  title: string;
  blurb: string;
  category: VideoCategory;
  format: "vertical" | "wide";
  date: string; // YYYY-MM-DD
  duration?: string; // ISO 8601, e.g. PT45S, PT7H28M35S. Leave out if not known.
  youtube?: string;
  file?: string;
  poster?: string;
};

export const CHANNEL_URL = "https://www.youtube.com/@flyhisocial";

export const videos: Video[] = [
  {
    title: "16 events in 43 days, run from the table nobody looks at",
    blurb: "Auditoriums, convention halls, a meeting room and a stadium. The cameras, switching and live stream all ran from this one desk.",
    category: "Live streams", format: "vertical", date: "2026-12-31", youtube: "FKmW5vg9JWs",
  },
  {
    title: "An Odissi dance evening streamed on software we built",
    blurb: "Three cameras and one laptop, run live on FlyHi Live Studio with no outside streaming software.",
    category: "Live streams", format: "vertical", date: "2026-12-29", duration: "PT22S", youtube: "8rYud_0L2gQ",
  },
  {
    title: "169 guests found their event photos with one selfie",
    blurb: "FaceFind's first event: guests scanned the QR, took a selfie and downloaded their own photos.",
    category: "Products", format: "vertical", date: "2026-11-03", duration: "PT31S", youtube: "M_iOzBn0YF4",
  },
  {
    title: "FlyHi Social showreel 2026",
    blurb: "Our practices in under a minute: broadcast, events, brand, AI and software.",
    category: "Films", format: "wide", date: "2026-11-02", duration: "PT52S", youtube: "vJx0ydBxadM",
  },
  {
    title: "Live broadcast kit for the Vibrant Gujarat Roadshow",
    blurb: "The multi-camera kit we ran for the roadshow in Bhubaneswar: switcher, recorders and crew intercom.",
    category: "Live streams", format: "vertical", date: "2026-10-26", duration: "PT45S", youtube: "ITwO5ziXO6w",
  },
  {
    title: "Behind the broadcast: 7th Odisha Tourism Conclave",
    blurb: "The control room behind the conclave's multi-camera live stream.",
    category: "Live streams", format: "vertical", date: "2026-10-25", duration: "PT26S", youtube: "vJ9ZWUIO-oo",
  },
  {
    title: "Event Desk: QR registration, check-in and badge printing",
    blurb: "Delegates register, get a QR pass, are checked in at the desk and claim meals once.",
    category: "Products", format: "vertical", date: "2026-10-23", duration: "PT53S", youtube: "vdyx0kQgenQ",
  },
  {
    title: "FaceFind: find your event photos with one selfie",
    blurb: "How a guest finds every photo they are in from a studio's album.",
    category: "Products", format: "vertical", date: "2026-10-18", duration: "PT37S", youtube: "6_naXkzY_fA",
  },
  {
    title: "Streaming a full auditorium from one laptop",
    blurb: "A conference hall streamed live with a compact laptop setup.",
    category: "Live streams", format: "vertical", date: "2026-10-15", duration: "PT12S", youtube: "xAipAnZc-_o",
  },
  {
    title: "Chintan Shivir: Ayushman Bharat Digital Mission, live",
    blurb: "A full day streamed live on YouTube: seven and a half hours of sessions, start to finish.",
    category: "Live streams", format: "wide", date: "2026-01-19", duration: "PT7H28M35S", youtube: "VqofJxc3s5s",
  },
];

export const videoCategories: VideoCategory[] = ["Live streams", "Products", "Films"];

export function thumbOf(v: Video) {
  if (v.poster) return v.poster;
  return `https://i.ytimg.com/vi/${v.youtube}/${v.format === "wide" ? "maxresdefault" : "hqdefault"}.jpg`;
}

export function watchUrlOf(v: Video) {
  return v.youtube ? `https://www.youtube.com/watch?v=${v.youtube}` : v.file!;
}

/** "PT7H28M35S" → "7:28:35", "PT45S" → "0:45" */
export function clockOf(iso: string) {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return "";
  const [h, mm, s] = [Number(m[1] || 0), Number(m[2] || 0), Number(m[3] || 0)];
  const pad = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${pad(mm)}:${pad(s)}` : `${mm}:${pad(s)}`;
}
