import type { Lang } from "@/i18n/config";

/**
 * One place for everything that identifies the business.
 *
 * The public address is www.arqoratech.com (arqoratech.com and the old
 * arqoratech.vercel.app both redirect there). Canonical links, hreflang and
 * the sitemap all use it. NEXT_PUBLIC_SITE_URL overrides it if ever needed.
 */
const PRODUCTION_URL = "https://www.arqoratech.com";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000";
}

export const siteUrl = new URL(resolveSiteUrl());

export const site = {
  name: "Arqora Technology Solutions",
  shortName: "Arqora",
  // Digits only, with country code, e.g. "919876543210". Empty hides WhatsApp links.
  whatsapp: "918421488114",
  phone: "+91 84214 88114",
  email: "adhiyogsystems@gmail.com",
} as const;

/**
 * How clients pay. Fill in what you have; empty values are hidden.
 * - upi: your UPI ID, e.g. "adhiyogsystems@okaxis" (shows a QR and a pay button)
 * - upiName: the name shown in the payer's UPI app
 * - razorpay: a Razorpay payment page link for cards/netbanking, e.g. "https://rzp.io/l/arqora"
 */
export const payments = {
  upi: "",
  upiName: "Adhiyog Systems",
  razorpay: "",
};

export const siteText: Record<Lang, { tagline: string; description: string; location: string; seoTitle: string; seoDescription: string }> = {
  en: {
    tagline: "Software, AI and digital growth for businesses that lead.",
    description:
      "Arqora Technology Solutions is a full-stack technology company: custom software and apps, AI automation, hospital management software, Google Business Profile and digital management, and tech consulting for businesses worldwide.",
    location: "India · Germany · USA",
    seoTitle: "Arqora | Software, AI, Hospital Software & Google Growth",
    seoDescription:
      "Full-stack software company in India, Germany and USA: custom software, mobile apps, AI chatbots and automation, hospital management software (offline and online), Google Business Profile, SEO and tech consulting.",
  },
  de: {
    tagline: "Software, KI und digitales Wachstum für Unternehmen mit Anspruch.",
    description:
      "Arqora Technology Solutions ist ein Full-Stack-Technologieunternehmen: individuelle Software und Apps, KI-Automatisierung, Krankenhaus-Software, Google-Unternehmensprofil und Digitalmanagement sowie IT-Beratung für Unternehmen weltweit.",
    location: "Indien · Deutschland · USA",
    seoTitle: "Arqora | Software, KI, Klinik-Software & Google-Wachstum",
    seoDescription:
      "Full-Stack-Softwareunternehmen in Indien, Deutschland und den USA: individuelle Software, Apps, KI-Chatbots und Automatisierung, Krankenhaus-Software (offline und online), Google-Profil, SEO und IT-Beratung.",
  },
};

/**
 * Details for the Impressum (legal notice). Fill these in: German law expects
 * the name of the owner or legal representative. Empty fields are hidden.
 */
export const legal = {
  /** The legal entity behind the Arqora brand. All legal matters are handled under Indian jurisdiction. */
  operator: "Adhiyog Systems",
  operatorCountry: { en: "India", de: "Indien" } as Record<Lang, string>,
  /** Owner or authorised representative, e.g. "Dr. Firstname Lastname". */
  owner: "",
  /** e.g. "Sole proprietorship (India)" or "Private Limited Company (India)". */
  legalForm: { en: "", de: "" } as Record<Lang, string>,
  /** Company registration, e.g. "CIN U12345MH2026PTC123456" or Udyam number. */
  registration: "",
  /** GST or EU VAT number, if any. */
  taxId: "",
  /** Shown before the Kiel address, e.g. "c/o Friend's Company GmbH". */
  careOf: "",
  updated: { en: "November 2026", de: "November 2026" } as Record<Lang, string>,
};

export type Office = {
  key: string;
  country: Record<Lang, string>;
  label: Record<Lang, string>;
  /** Postal address lines, shown as written. Empty for an office without a public address. */
  lines: Record<Lang, string[]>;
  /** Display format, e.g. "+49 151 2345 6789". Empty hides it. */
  phone: string;
  /** Office-specific email. Empty hides it. */
  email?: string;
  /** For search engines. */
  postal?: { street: string; postalCode: string; city: string; region?: string; countryCode: string };
};

const kielStreet = ["KITZ – Kieler Innovations- und Technologiezentrum", "Schauenburgerstraße 116"];

export const offices: Office[] = [
  {
    key: "in",
    country: { en: "India", de: "Indien" },
    label: { en: "Headquarters", de: "Hauptsitz" },
    lines: { en: [], de: [] },
    phone: site.phone,
  },
  {
    key: "de",
    country: { en: "Germany", de: "Deutschland" },
    label: { en: "Kiel office", de: "Büro Kiel" },
    lines: {
      en: [site.name, ...(legal.careOf ? [legal.careOf] : []), ...kielStreet, "24118 Kiel, Germany"],
      de: [site.name, ...(legal.careOf ? [legal.careOf] : []), ...kielStreet, "24118 Kiel, Deutschland"],
    },
    phone: "", // TODO: add the German mobile number
    email: "arqoratech@gmx.de",
    postal: { street: "Schauenburgerstraße 116", postalCode: "24118", city: "Kiel", countryCode: "DE" },
  },
  {
    key: "us",
    country: { en: "USA", de: "USA" },
    label: { en: "San Carlos office", de: "Büro San Carlos" },
    lines: {
      en: [site.name, "1500 Laurel Street", "San Carlos, CA 94070, USA"],
      de: [site.name, "1500 Laurel Street", "San Carlos, CA 94070, USA"],
    },
    phone: "",
    postal: { street: "1500 Laurel Street", postalCode: "94070", city: "San Carlos", region: "CA", countryCode: "US" },
  },
];

export const germanOffice = offices.find((o) => o.key === "de")!;

/** The main email for a language: German visitors see the German address first. */
export const primaryEmail = (lang: Lang) => (lang === "de" && germanOffice.email ? germanOffice.email : site.email);

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export function whatsappLink(message: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
