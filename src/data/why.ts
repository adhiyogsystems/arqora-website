import type { Lang } from "@/i18n/config";

/**
 * Section 05: why ArqoraTech. Twelve reasons, laid out as a diamond lattice.
 * `image` is optional: put a photo in /public/why/ and set it here to fill that tile with it.
 */
export type WhyKey = "design" | "vision" | "budget" | "code" | "years" | "global" | "evolve" | "systems" | "ai" | "process" | "seo" | "own";
export type Reason = { key: WhyKey; short: string; title: string; text: string; image?: string };

const en: Reason[] = [
  { key: "design", short: "Brand design", title: "Design that builds brands", text: "Beautiful, brand-first design. Every colour, typeface and motion is chosen for your brand, never copied from a template." },
  { key: "vision", short: "Brand vision", title: "A vision for your brand", text: "We start with where your brand is going, then design the website, app and systems that take it there." },
  { key: "budget", short: "Every budget", title: "Every budget, one standard", text: "From lean starter builds to luxury flagship platforms, with the same quality of code and care at every level." },
  { key: "code", short: "Hand-coded", title: "Hand-coded, not plugin-built", text: "Custom code instead of WordPress themes and plugins: faster, more secure, and nothing breaks when a plugin updates." },
  { key: "years", short: "10+ years", title: "More than 10 years of delivery", text: "Over a decade of shipping websites, apps and business software for companies, clinics, schools and institutions." },
  { key: "global", short: "3 continents", title: "India, Germany and the USA", text: "Offices on three continents: engineering depth in India, German standards of precision, and reach in the USA." },
  { key: "evolve", short: "Built to evolve", title: "Built to evolve", text: "Scalable architecture that grows with you. Add features, users and markets without starting again." },
  { key: "systems", short: "Systems thinking", title: "Systems thinking", text: "We design how everything connects: website, CRM, payments, WhatsApp and data working as one system." },
  { key: "ai", short: "Intelligence first", title: "Intelligence first", text: "AI-ready from day one. Chatbots, automation and clean data are part of the foundation, not bolted on later." },
  { key: "process", short: "Pro process", title: "A professional process", text: "Clear scope, fixed milestones, weekly updates and a written handover. No surprises, no vanishing developers." },
  { key: "seo", short: "SEO built in", title: "SEO and speed built in", text: "Technical SEO, structured data, Core Web Vitals and fast loading as standard, so Google and AI search can find you." },
  { key: "own", short: "You own it", title: "You own everything", text: "Your code, your data, your domain. Secure, GDPR-aware and documented, with real support after launch." },
];

const de: Reason[] = [
  { key: "design", short: "Markendesign", title: "Design, das Marken baut", text: "Schönes, markenorientiertes Design. Jede Farbe, Schrift und Bewegung wird für Ihre Marke gewählt, nie aus einer Vorlage kopiert." },
  { key: "vision", short: "Markenvision", title: "Eine Vision für Ihre Marke", text: "Wir beginnen damit, wohin Ihre Marke will, und gestalten dann Website, App und Systeme, die sie dorthin bringen." },
  { key: "budget", short: "Jedes Budget", title: "Jedes Budget, ein Standard", text: "Vom schlanken Einstieg bis zur luxuriösen Flaggschiff-Plattform, mit derselben Code-Qualität und Sorgfalt auf jeder Stufe." },
  { key: "code", short: "Handcodiert", title: "Handcodiert, nicht aus Plugins", text: "Eigener Code statt WordPress-Themes und Plugins: schneller, sicherer, und nichts bricht bei einem Plugin-Update." },
  { key: "years", short: "10+ Jahre", title: "Über 10 Jahre Erfahrung", text: "Mehr als ein Jahrzehnt Websites, Apps und Unternehmenssoftware für Firmen, Praxen, Schulen und Institutionen." },
  { key: "global", short: "3 Kontinente", title: "Indien, Deutschland und USA", text: "Büros auf drei Kontinenten: Entwicklungstiefe in Indien, deutsche Präzision und Reichweite in den USA." },
  { key: "evolve", short: "Wächst mit", title: "Gebaut, um zu wachsen", text: "Skalierbare Architektur, die mit Ihnen wächst. Neue Funktionen, Nutzer und Märkte, ohne neu anzufangen." },
  { key: "systems", short: "Systemdenken", title: "Systemdenken", text: "Wir gestalten, wie alles zusammenspielt: Website, CRM, Zahlungen, WhatsApp und Daten als ein System." },
  { key: "ai", short: "KI zuerst", title: "Intelligenz zuerst", text: "Vom ersten Tag an KI-fähig. Chatbots, Automatisierung und saubere Daten gehören zum Fundament." },
  { key: "process", short: "Klarer Prozess", title: "Ein professioneller Prozess", text: "Klarer Umfang, feste Meilensteine, wöchentliche Updates und eine schriftliche Übergabe. Keine Überraschungen." },
  { key: "seo", short: "SEO inklusive", title: "SEO und Tempo inklusive", text: "Technische SEO, strukturierte Daten, Core Web Vitals und schnelle Ladezeiten als Standard, damit Google und KI-Suche Sie finden." },
  { key: "own", short: "Alles Ihres", title: "Alles gehört Ihnen", text: "Ihr Code, Ihre Daten, Ihre Domain. Sicher, DSGVO-bewusst und dokumentiert, mit echtem Support nach dem Start." },
];

export const reasons: Record<Lang, Reason[]> = { en, de };
