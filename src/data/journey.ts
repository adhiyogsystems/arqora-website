import type { Lang } from "@/i18n/config";

/** Section 04: projects from vision to reality. Order runs live → beta → in the studio. */
export type Stage = "live" | "beta" | "studio";
export type Blueprint = "phone" | "data" | "site" | "dash" | "academy";
export type Venture = { slug: string; stage: Stage; name: string; sector: string; line: string; url?: string; image?: string; blueprint?: Blueprint; tag?: string };

type Base = Pick<Venture, "slug" | "stage" | "name" | "url" | "image" | "blueprint">;
const base: Base[] = [
  { slug: "akkalkot", stage: "live", name: "Akkalkot Yatra", url: "https://www.akkalkotyatra.com", image: "/work/akkalkot-yatra.jpg" },
  { slug: "sukharogyam", stage: "live", name: "Sukh-Arogyam", url: "https://www.sukharogyam.com", image: "/work/sukharogyam.jpg" },
  { slug: "sukharogyam-app", stage: "live", name: "Sukh-Arogyam App", url: "https://app.sukharogyam.com", image: "/work/sukharogyam-app.jpg" },
  { slug: "gurueducircle", stage: "live", name: "Guru EduCircle", url: "https://gurueducircle.in", image: "/work/gurueducircle.jpg" },
  { slug: "agnihotra", stage: "live", name: "Agnihotra Homa", url: "https://agnihotrahoma.com", image: "/work/agnihotrahoma.jpg" },
  { slug: "homelai", stage: "beta", name: "Homelai", blueprint: "phone" },
  { slug: "dataset", stage: "beta", name: "Sukh-Arogyam Dataset", blueprint: "data" },
  { slug: "smile-savers", stage: "studio", name: "Smile Savers", blueprint: "site" },
  { slug: "dental", stage: "studio", name: "Dental Clinic System", blueprint: "dash" },
  { slug: "ss-academy", stage: "studio", name: "SS Academy", blueprint: "academy" },
];

const text: Record<Lang, Record<string, Pick<Venture, "sector" | "line" | "tag">>> = {
  en: {
    akkalkot: { sector: "Pilgrimage & travel", line: "A bilingual pilgrim guide and offline app for Akkalkot." },
    sukharogyam: { sector: "Holistic wellness", line: "The home of a well-being movement built on the Seven Petals." },
    "sukharogyam-app": { sector: "Wellness app · PWA", line: "A 3-minute Petal Scan and a personal daily practice." },
    gurueducircle: { sector: "Education & careers", line: "Exam guidance for 52+ exams, free guides and an AI assistant." },
    agnihotra: { sector: "Wellness & e-commerce", line: "Agnihotra explained, exact sun timings, and a shop for materials." },
    homelai: { sector: "Flutter mobile app", line: "One codebase for Android and iOS, now in beta testing." },
    dataset: { sector: "AI-ready data", line: "A cleaned, structured wellness dataset, ready to train AI.", tag: "Ready" },
    "smile-savers": { sector: "Dental clinic website", line: "Treatments, trust and easy booking for a dental practice." },
    dental: { sector: "Clinic management software", line: "Appointments, patient charts, treatment plans and billing." },
    "ss-academy": { sector: "Coaching institute", line: "Courses, batches and results for a growing coaching institute." },
  },
  de: {
    akkalkot: { sector: "Pilgerreisen & Reisen", line: "Ein zweisprachiger Pilgerführer und eine Offline-App für Akkalkot." },
    sukharogyam: { sector: "Ganzheitliches Wohlbefinden", line: "Das Zuhause einer Wohlfühlbewegung rund um die Sieben Blütenblätter." },
    "sukharogyam-app": { sector: "Wellness-App · PWA", line: "Ein 3-Minuten-Petal-Scan und eine persönliche tägliche Praxis." },
    gurueducircle: { sector: "Bildung & Karriere", line: "Prüfungsberatung für über 52 Prüfungen, Gratis-Leitfäden und ein KI-Assistent." },
    agnihotra: { sector: "Wellness & E-Commerce", line: "Agnihotra erklärt, exakte Sonnenzeiten und ein Shop für Materialien." },
    homelai: { sector: "Flutter-App", line: "Eine Codebasis für Android und iOS, jetzt im Betatest." },
    dataset: { sector: "KI-fertige Daten", line: "Ein bereinigter, strukturierter Wellness-Datensatz, bereit für KI.", tag: "Bereit" },
    "smile-savers": { sector: "Website für Zahnarztpraxis", line: "Behandlungen, Vertrauen und einfache Terminbuchung." },
    dental: { sector: "Praxisverwaltung", line: "Termine, Patientenakten, Behandlungspläne und Abrechnung." },
    "ss-academy": { sector: "Nachhilfeinstitut", line: "Kurse, Gruppen und Ergebnisse für ein wachsendes Institut." },
  },
};

export const getVentures = (lang: Lang): Venture[] => base.map((b) => ({ ...b, ...text[lang][b.slug] }));
