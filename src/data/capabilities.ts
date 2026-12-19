import type { Lang } from "@/i18n/config";

/**
 * One list of everything we engineer. Section 03 on the home page shows all of it; the header
 * tray shows the first few per aspect. Edit here and both places update.
 */
export type CapKey = "build" | "ai" | "integ" | "grow" | "advise" | "hospital";
export type CapGroup = { key: CapKey; title: string; line: string; href: string; items: string[]; badge?: string };

const en: CapGroup[] = [
  {
    key: "build",
    title: "Software Engineering",
    line: "Web, mobile and business systems, built to scale.",
    href: "/build",
    items: ["Business websites", "Web apps & SaaS", "Progressive web apps", "Android & iOS apps", "E-commerce", "CRM", "ERP", "Billing & inventory", "HR & payroll", "School management", "Customer portals", "Admin dashboards", "Cloud & DevOps", "Legacy modernisation"],
  },
  {
    key: "ai",
    title: "AI & Intelligence",
    line: "AI that answers, reads, predicts and acts.",
    href: "/ai",
    items: ["AI chatbots", "WhatsApp & voice bots", "RAG on your documents", "AI agents", "LLM integration", "Document AI & OCR", "Computer vision", "Forecasting", "Recommendations & search", "Speech AI", "Analytics dashboards", "AI evaluation & guardrails"],
  },
  {
    key: "integ",
    title: "Integration",
    line: "Every app, payment and message, connected.",
    href: "/ai#workflows",
    items: ["API & webhook integration", "Workflow automation", "Payment gateways", "WhatsApp, SMS & email", "Tally, Zoho & QuickBooks", "ABDM & HL7 / FHIR", "Single sign-on", "Data sync & ETL", "Third-party SaaS"],
  },
  {
    key: "grow",
    title: "Digital Growth",
    line: "Found on Google, chosen by customers.",
    href: "/grow",
    items: ["SEO", "Local SEO & Google Maps", "Google Ads", "Meta Ads", "Social media", "Content marketing", "Email & WhatsApp marketing", "Landing pages & CRO", "GA4 & tracking", "Branding", "UI/UX design", "Reputation management"],
  },
  {
    key: "advise",
    title: "Technology Consulting",
    line: "Clear decisions before you spend.",
    href: "/advise",
    items: ["Technology strategy", "Architecture review", "Code & security audit", "Digital transformation", "Build vs buy", "Cloud cost optimisation", "MVP & product scoping", "Fractional CTO", "Team training"],
  },
  {
    key: "hospital",
    title: "Hospital Platform",
    line: "Arqora HMS: the whole hospital, even offline.",
    href: "/products/hospital-management",
    badge: "Launching soon",
    items: ["Patient records (EMR)", "OPD & appointments", "IPD, beds & discharge", "Billing & insurance", "Pharmacy", "Lab & radiology", "Staff & doctors", "Patient app", "WhatsApp reminders", "Owner dashboards"],
  },
];

const de: CapGroup[] = [
  {
    key: "build",
    title: "Software-Entwicklung",
    line: "Web, Mobile und Unternehmenssysteme, gebaut zum Wachsen.",
    href: "/build",
    items: ["Unternehmenswebsites", "Web-Apps & SaaS", "Progressive Web-Apps", "Android- & iOS-Apps", "E-Commerce", "CRM", "ERP", "Rechnungen & Lager", "Personal & Lohn", "Schulverwaltung", "Kundenportale", "Admin-Dashboards", "Cloud & DevOps", "Modernisierung von Altsystemen"],
  },
  {
    key: "ai",
    title: "KI & Intelligenz",
    line: "KI, die antwortet, liest, vorhersagt und handelt.",
    href: "/ai",
    items: ["KI-Chatbots", "WhatsApp- & Sprach-Bots", "RAG mit Ihren Dokumenten", "KI-Agenten", "LLM-Integration", "Dokumenten-KI & OCR", "Bilderkennung", "Prognosen", "Empfehlungen & Suche", "Sprach-KI", "Analyse-Dashboards", "KI-Tests & Leitplanken"],
  },
  {
    key: "integ",
    title: "Integration",
    line: "Jede App, jede Zahlung, jede Nachricht, verbunden.",
    href: "/ai#workflows",
    items: ["API- & Webhook-Integration", "Workflow-Automatisierung", "Zahlungsanbieter", "WhatsApp, SMS & E-Mail", "Tally, Zoho & QuickBooks", "ABDM & HL7 / FHIR", "Single Sign-on", "Datensync & ETL", "SaaS von Drittanbietern"],
  },
  {
    key: "grow",
    title: "Digitales Wachstum",
    line: "Bei Google gefunden, von Kunden gewählt.",
    href: "/grow",
    items: ["SEO", "Lokale SEO & Google Maps", "Google Ads", "Meta Ads", "Social Media", "Content-Marketing", "E-Mail- & WhatsApp-Marketing", "Landingpages & CRO", "GA4 & Tracking", "Branding", "UI/UX-Design", "Reputationsmanagement"],
  },
  {
    key: "advise",
    title: "Technologieberatung",
    line: "Klare Entscheidungen, bevor Sie investieren.",
    href: "/advise",
    items: ["Technologiestrategie", "Architektur-Review", "Code- & Sicherheitsaudit", "Digitale Transformation", "Kaufen oder bauen", "Cloud-Kostenoptimierung", "MVP- & Produktplanung", "Fractional CTO", "Teamschulung"],
  },
  {
    key: "hospital",
    title: "Klinik-Plattform",
    line: "Arqora HMS: die ganze Klinik, auch offline.",
    href: "/products/hospital-management",
    badge: "Bald verfügbar",
    items: ["Patientenakte (EMR)", "Ambulanz & Termine", "Station, Betten & Entlassung", "Abrechnung & Versicherung", "Apotheke", "Labor & Radiologie", "Personal & Ärzte", "Patienten-App", "WhatsApp-Erinnerungen", "Leitungs-Dashboards"],
  },
];

export const capabilities: Record<Lang, CapGroup[]> = { en, de };

/** Which capability groups the header tray shows under each aspect. */
export const aspectCaps: Record<string, CapKey[]> = { build: ["build"], ai: ["ai", "integ"], grow: ["grow"], advise: ["advise"] };
