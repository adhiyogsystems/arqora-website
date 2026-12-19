/**
 * Design tiers, colour palettes and logos for the demo websites.
 * Shared by the public website builder (client) and the demo pages (server),
 * so everything a visitor chooses lives in the preview link. No database.
 *
 * Link parameters on /demo/{niche}:
 *   s  design: simple | motion | signature | custom
 *   b  base layout for custom: simple | motion | signature
 *   t  palette key (see palettes)
 *   ac accent colour, bg background colour (custom only, 6-digit hex without #)
 *   f  font for custom: serif | sans
 *   l  logo image link (https only)
 *   e  1 = shown inside the builder preview (hides the demo banner)
 */

import type { Niche } from "@/demo/niches";

export type DesignKey = "simple" | "motion" | "signature" | "custom";
export type Colors = Niche["colors"];

export type Tier = {
  key: DesignKey;
  name: { en: string; de: string };
  price: { en: string; de: string };
  short: { en: string; de: string };
  points: { en: string[]; de: string[] };
};

export const tiers: Tier[] = [
  {
    key: "simple",
    name: { en: "Simple", de: "Simple" },
    price: { en: "₹4,999", de: "ab ₹4,999" },
    short: { en: "Clean, fast and ready for customers.", de: "Klar, schnell und bereit für Kunden." },
    points: {
      en: ["Mobile-first design for your industry", "WhatsApp booking or ordering", "Google Maps, call button, reviews", "Pick from ready colour combinations"],
      de: ["Mobiles Design für Ihre Branche", "Buchung oder Bestellung per WhatsApp", "Google Maps, Anruf-Button, Bewertungen", "Fertige Farbkombinationen zur Auswahl"],
    },
  },
  {
    key: "motion",
    name: { en: "Motion", de: "Motion" },
    price: { en: "₹15,000", de: "₹15,000" },
    short: { en: "Smooth animation that makes people stay.", de: "Sanfte Animation, die Besucher hält." },
    points: {
      en: ["Everything in Simple", "Scroll reveals, moving hero and live ticker", "Domain name included", "Feels premium on every phone"],
      de: ["Alles aus Simple", "Scroll-Effekte, bewegter Hero und Laufband", "Domain inklusive", "Wirkt hochwertig auf jedem Handy"],
    },
  },
  {
    key: "signature",
    name: { en: "Signature", de: "Signature" },
    price: { en: "Quoted on a call", de: "Preis im Gespräch" },
    short: { en: "A branded, luxury look built around your logo.", de: "Ein Marken-Look rund um Ihr Logo." },
    points: {
      en: ["Everything in Motion", "Your logo as the centrepiece", "Editorial serif typography", "Luxury palettes: obsidian, ivory, emerald"],
      de: ["Alles aus Motion", "Ihr Logo im Mittelpunkt", "Edle Serifen-Typografie", "Luxus-Paletten: Obsidian, Elfenbein, Smaragd"],
    },
  },
  {
    key: "custom",
    name: { en: "Custom", de: "Custom" },
    price: { en: "Quoted on a call", de: "Preis im Gespräch" },
    short: { en: "Your exact brand colours, font and logo.", de: "Exakt Ihre Markenfarben, Schrift und Logo." },
    points: {
      en: ["Any layout: Simple, Motion or Signature", "Your own brand colours", "Your logo embedded everywhere", "Font style of your choice"],
      de: ["Jedes Layout: Simple, Motion oder Signature", "Ihre eigenen Markenfarben", "Ihr Logo überall eingebunden", "Schriftstil nach Wahl"],
    },
  },
];

export type Palette = { key: string; name: { en: string; de: string }; dark?: boolean; colors: Colors };

const p = (key: string, en: string, de: string, colors: Colors, dark?: boolean): Palette => ({ key, name: { en, de }, colors, dark });

/** Light combinations for Simple and Motion (plus the industry's own colours). */
export const lightPalettes: Palette[] = [
  p("ivory", "Ivory & gold", "Elfenbein & Gold", { bg: "#faf6ee", surface: "#ffffff", ink: "#1f1a12", muted: "#6f6556", accent: "#a9822f", onAccent: "#ffffff" }),
  p("ocean", "Ocean", "Ozean", { bg: "#f2f8fb", surface: "#ffffff", ink: "#0c2433", muted: "#4d6574", accent: "#0e7490", onAccent: "#ffffff" }),
  p("forest", "Forest", "Wald", { bg: "#f4f8f2", surface: "#ffffff", ink: "#132a17", muted: "#526a56", accent: "#2f6b3a", onAccent: "#ffffff" }),
  p("plum", "Plum", "Pflaume", { bg: "#faf5f9", surface: "#ffffff", ink: "#2a1426", muted: "#735d6f", accent: "#7b2d6b", onAccent: "#ffffff" }),
  p("coral", "Coral", "Koralle", { bg: "#fff7f3", surface: "#ffffff", ink: "#2b1510", muted: "#7a5d55", accent: "#e2553f", onAccent: "#ffffff" }),
];

/** Dark luxury combinations for Signature (also offered on Motion). */
export const darkPalettes: Palette[] = [
  p("obsidian", "Obsidian & gold", "Obsidian & Gold", { bg: "#0d0b08", surface: "#17130e", ink: "#f3ead8", muted: "#b3a68e", accent: "#d6b16a", onAccent: "#1a1308" }, true),
  p("midnight", "Midnight", "Mitternacht", { bg: "#0b1020", surface: "#141b30", ink: "#e9edf7", muted: "#9aa5c0", accent: "#8fb0ff", onAccent: "#0b1020" }, true),
  p("emerald", "Emerald & brass", "Smaragd & Messing", { bg: "#08140f", surface: "#11211a", ink: "#e8f1ea", muted: "#9db5a7", accent: "#c9a55a", onAccent: "#0b1510" }, true),
];

export const signatureLight = p("parchment", "Ivory & bronze", "Elfenbein & Bronze", { bg: "#f6f0e4", surface: "#fffaf0", ink: "#221a10", muted: "#6e6250", accent: "#8a6326", onAccent: "#fffaf0" });

/** Which palettes each design offers. "default" is the industry's own colours. */
export function palettesFor(design: DesignKey): Palette[] {
  if (design === "signature") return [darkPalettes[0], signatureLight, darkPalettes[2], darkPalettes[1]];
  if (design === "motion") return [...lightPalettes.slice(0, 3), darkPalettes[0], darkPalettes[1]];
  if (design === "simple") return lightPalettes;
  return [];
}

const allPalettes = [...lightPalettes, ...darkPalettes, signatureLight];

/* ---------- colour maths for custom colours ---------- */

const hexRe = /^[0-9a-f]{6}$/i;
export const cleanHex = (v: string | undefined | null) => {
  const s = (v ?? "").replace(/^#/, "").trim();
  return hexRe.test(s) ? s.toLowerCase() : "";
};
const rgb = (h: string) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c: number[]) => `#${c.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("")}`;
const mix = (a: string, b: string, t: number) => {
  const A = rgb(a.replace("#", ""));
  const B = rgb(b.replace("#", ""));
  return toHex(A.map((x, i) => x + (B[i] - x) * t));
};
export const luminance = (h: string) => {
  const [r, g, b] = rgb(h.replace("#", "")).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Builds a full, readable palette from just a background and an accent colour. */
export function customColors(bgHex: string, accentHex: string): Colors {
  const bg = `#${bgHex}`;
  const accent = `#${accentHex}`;
  const dark = luminance(bg) < 0.25;
  const ink = dark ? "#f4eee3" : "#17140f";
  return {
    bg,
    surface: dark ? mix(bg, "#ffffff", 0.06) : mix(bg, "#ffffff", 0.7),
    ink,
    muted: mix(ink, bg, 0.38),
    accent,
    onAccent: luminance(accent) > 0.45 ? "#14110c" : "#ffffff",
  };
}

/* ---------- logos ---------- */

/**
 * Accepts an https image link. Google Drive share links are turned into a direct image link
 * (the file must be shared as "Anyone with the link").
 */
export function cleanLogo(v: string | undefined | null): string {
  const s = (v ?? "").trim().slice(0, 400);
  if (!s) return "";
  let u: URL;
  try {
    u = new URL(s);
  } catch {
    return "";
  }
  if (u.protocol !== "https:") return "";
  if (u.hostname === "drive.google.com") {
    const id = u.pathname.match(/\/d\/([\w-]{10,})/)?.[1] ?? u.searchParams.get("id");
    if (id && /^[\w-]{10,}$/.test(id)) return `https://lh3.googleusercontent.com/d/${id}`;
  }
  return u.toString();
}

/* ---------- resolve everything for a demo page ---------- */

export type Design = {
  key: DesignKey;
  /** Layout actually used: custom picks one of the other three. */
  layout: Exclude<DesignKey, "custom">;
  motion: boolean;
  signature: boolean;
  serif: boolean;
  dark: boolean;
  colors: Colors;
  palette: string;
  logo: string;
  embed: boolean;
};

const designKeys: DesignKey[] = ["simple", "motion", "signature", "custom"];
export const isDesign = (v: string): v is DesignKey => (designKeys as string[]).includes(v);

export function resolveDesign(niche: Niche, get: (k: string) => string): Design {
  const s = get("s");
  const key: DesignKey = isDesign(s) ? s : "simple";
  const b = get("b");
  const layout: Design["layout"] = key === "custom" ? (b === "simple" || b === "signature" ? b : "motion") : key;
  let colors = niche.colors;
  let palette = "default";
  let dark = Boolean(niche.dark);

  if (key === "custom") {
    const bg = cleanHex(get("bg")) || niche.colors.bg.slice(1);
    const ac = cleanHex(get("ac")) || niche.colors.accent.slice(1);
    colors = customColors(bg, ac);
    dark = luminance(colors.bg) < 0.25;
    palette = "custom";
  } else {
    const offered = palettesFor(key);
    const t = get("t");
    const chosen = offered.find((x) => x.key === t) ?? (key === "signature" ? offered[0] : undefined);
    if (chosen) {
      colors = chosen.colors;
      palette = chosen.key;
      dark = Boolean(chosen.dark);
    }
  }

  const f = get("f");
  return {
    key,
    layout,
    motion: layout !== "simple",
    signature: layout === "signature",
    serif: key === "custom" ? f !== "sans" && (f === "serif" || layout === "signature" || niche.serif) : layout === "signature" || niche.serif,
    dark,
    colors,
    palette,
    logo: cleanLogo(get("l")),
    embed: get("e") === "1",
  };
}

/** Everything the builder can put into a preview link. */
export type BuilderState = {
  niche: string;
  design: DesignKey;
  base: Exclude<DesignKey, "custom">;
  palette: string;
  bg: string;
  accent: string;
  font: "serif" | "sans";
  name: string;
  city: string;
  phone: string;
  logo: string;
};

export function demoQuery(st: BuilderState, embed = false): string {
  const q = new URLSearchParams();
  if (st.name.trim()) q.set("n", st.name.trim().slice(0, 60));
  if (st.city.trim()) q.set("c", st.city.trim().slice(0, 40));
  const digits = st.phone.replace(/\D/g, "");
  if (digits.length >= 10) q.set("p", digits.slice(0, 13));
  if (st.design !== "simple") q.set("s", st.design);
  if (st.design === "custom") {
    q.set("b", st.base);
    const bg = cleanHex(st.bg);
    const ac = cleanHex(st.accent);
    if (bg) q.set("bg", bg);
    if (ac) q.set("ac", ac);
    q.set("f", st.font);
  } else if (st.palette !== "default" && allPalettes.some((x) => x.key === st.palette)) {
    q.set("t", st.palette);
  }
  const logo = cleanLogo(st.logo);
  if (logo) q.set("l", logo);
  if (embed) q.set("e", "1");
  return q.toString();
}

export const demoHref = (st: BuilderState, embed = false) => {
  const q = demoQuery(st, embed);
  return `/demo/${st.niche}${q ? `?${q}` : ""}`;
};

/** German industry names (the demo websites themselves are in English). */
export const deLabels: Record<string, string> = {
  salon: "Kosmetik- & Friseursalon",
  coaching: "Nachhilfe & Kurse",
  school: "Schule",
  supermarket: "Supermarkt & Lebensmittel",
  bookshop: "Buchhandlung & Schreibwaren",
  clinic: "Arztpraxis & Klinik",
  gym: "Fitnessstudio",
  restaurant: "Restaurant & Café",
  hotel: "Hotel & Pension",
  bakery: "Bäckerei & Konditorei",
};
