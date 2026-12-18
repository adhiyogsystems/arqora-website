import type { Lang } from "@/i18n/config";

/**
 * The flagship hospital management product.
 * The name "Arqora HMS" is a working name: change it here and it updates everywhere.
 * Feature wording describes what the product is designed to do. Keep it in step with what has actually shipped.
 */
export const hospital = {
  slug: "hospital-management",
  name: "Arqora HMS",
  /** Shown as the product status badge. */
  status: { en: "Early access", de: "Early Access" } as Record<Lang, string>,
};

export type HospitalCopy = {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  cta: string;
  cta2: string;
  modulesTitle: string;
  modules: [string, string][];
  offlineEyebrow: string;
  offlineTitle: string;
  offlineAccent: string;
  offlineText: string;
  offlinePoints: string[];
  forEyebrow: string;
  forTitle: string;
  forItems: string[];
  stepsTitle: string;
  steps: [string, string][];
  earlyTitle: string;
  earlyText: string;
  faqs: { q: string; a: string }[];
};

export const hospitalCopy: Record<Lang, HospitalCopy> = {
  en: {
    seoTitle: "Hospital Management Software (HMS): Offline & Online | Arqora HMS",
    seoDescription:
      "Hospital management software that works offline and online: OPD, IPD, billing, pharmacy, lab, patient app and dashboards. Join early access to Arqora HMS.",
    eyebrow: "arqora hms · early access",
    title: "hospital management software",
    accent: "that keeps working offline.",
    intro:
      "One system for patient registration, OPD and IPD, billing, pharmacy, lab and reports. It runs on your own server so the hospital never stops when the internet does, and syncs to the cloud so owners can see everything from anywhere.",
    cta: "join early access",
    cta2: "book a demo call",
    modulesTitle: "every department, one system",
    modules: [
      ["Patient registration & records", "One patient ID, full history, documents and consent in a single record."],
      ["OPD, tokens & appointments", "Doctor schedules, online bookings, queue tokens and WhatsApp reminders."],
      ["IPD, wards & beds", "Admissions, bed allocation, transfers, nursing notes and discharge summaries."],
      ["Billing, packages & insurance", "Itemised bills, deposits, packages, TPA and insurance claim tracking."],
      ["Pharmacy & inventory", "Batch and expiry tracking, purchase orders, low-stock alerts and returns."],
      ["Laboratory & radiology", "Test orders, sample tracking, result entry and printable reports."],
      ["Doctor & staff management", "Roles, rosters, attendance, payroll and doctor-wise revenue."],
      ["Reports & owner dashboards", "Daily revenue, occupancy, department performance and outstanding dues."],
    ],
    offlineEyebrow: "offline + online",
    offlineTitle: "no internet?",
    offlineAccent: "no problem.",
    offlineText:
      "Most hospital software stops when the connection drops. Arqora HMS is built offline-first: the hospital works from a local server, and every change is queued and synced to the cloud when the connection returns.",
    offlinePoints: [
      "Front desk, billing, pharmacy and wards keep working during outages",
      "Automatic two-way sync, with conflict handling and a visible sync status",
      "Cloud access for owners, doctors on the move and the patient app",
      "Role-based access, audit trail and scheduled backups by design",
    ],
    forEyebrow: "who it is for",
    forTitle: "built for hospitals of every size",
    forItems: ["Single-doctor clinics", "Nursing homes and polyclinics", "Multi-speciality hospitals", "Hospital groups with several branches", "Diagnostic and pathology centres", "Dental and eye-care chains"],
    stepsTitle: "from first call to go-live",
    steps: [
      ["Discovery", "We map your departments, workflows and existing records."],
      ["Setup & import", "We configure the system and import patients, doctors and price lists."],
      ["Training", "Hands-on training for front desk, nurses, doctors and billing staff."],
      ["Go-live & support", "On-site or remote launch support, then monthly care and updates."],
    ],
    earlyTitle: "join the early-access programme",
    earlyText:
      "We are onboarding a small number of hospitals and clinics first. Early-access partners get priority onboarding, direct access to the engineers and a say in what we build next.",
    faqs: [
      { q: "Does the hospital software work without internet?", a: "Yes. Arqora HMS is designed offline-first. Your team works from a local server, and data syncs to the cloud automatically when the connection is back." },
      { q: "Is Arqora HMS available now?", a: "It is in early access. We are onboarding the first hospitals and clinics now. Contact us to join the programme and see a live demo." },
      { q: "Can we customise it for our hospital?", a: "Yes. Departments, forms, bill formats, reports and workflows can be configured, and we build custom modules when you need them." },
      { q: "Can we move our existing patient data across?", a: "Yes. We import patients, doctors, services and price lists from Excel, other software or paper registers as part of setup." },
      { q: "Who owns the data?", a: "You do. Patient data stays under your control, and you can export it at any time." },
    ],
  },
  de: {
    seoTitle: "Krankenhaus-Software (KIS): offline & online | Arqora HMS",
    seoDescription:
      "Krankenhaus-Verwaltungssoftware, die offline und online funktioniert: Ambulanz, Station, Abrechnung, Apotheke, Labor, Patienten-App und Dashboards. Early Access für Arqora HMS.",
    eyebrow: "arqora hms · early access",
    title: "krankenhaus-software,",
    accent: "die auch offline weiterläuft.",
    intro:
      "Ein System für Patientenaufnahme, Ambulanz und Station, Abrechnung, Apotheke, Labor und Berichte. Es läuft auf Ihrem eigenen Server, damit der Betrieb nie stoppt, wenn das Internet ausfällt, und synchronisiert sich mit der Cloud, damit die Leitung alles von überall sieht.",
    cta: "early access sichern",
    cta2: "demo-gespräch buchen",
    modulesTitle: "jede abteilung, ein system",
    modules: [
      ["Patientenaufnahme & Akte", "Eine Patienten-ID, vollständige Historie, Dokumente und Einwilligungen in einer Akte."],
      ["Ambulanz, Aufruf & Termine", "Arztpläne, Online-Buchung, Warteschlangen-Aufruf und WhatsApp-Erinnerungen."],
      ["Station & Betten", "Aufnahme, Bettenzuteilung, Verlegung, Pflegenotizen und Entlassbriefe."],
      ["Abrechnung & Versicherung", "Detaillierte Rechnungen, Anzahlungen, Pauschalen und Nachverfolgung von Versicherungsabrechnungen."],
      ["Apotheke & Lager", "Chargen- und Verfallsverfolgung, Bestellungen, Mindestbestandswarnungen und Retouren."],
      ["Labor & Radiologie", "Laboraufträge, Probenverfolgung, Ergebniserfassung und druckbare Befunde."],
      ["Ärzte & Personal", "Rollen, Dienstpläne, Anwesenheit, Gehaltsabrechnung und Umsatz je Arzt."],
      ["Berichte & Leitungs-Dashboards", "Tagesumsatz, Auslastung, Abteilungsleistung und offene Posten."],
    ],
    offlineEyebrow: "offline + online",
    offlineTitle: "kein internet?",
    offlineAccent: "kein problem.",
    offlineText:
      "Die meiste Klinik-Software steht still, wenn die Verbindung abbricht. Arqora HMS ist Offline-First gebaut: Das Haus arbeitet über einen lokalen Server, und jede Änderung wird vorgemerkt und mit der Cloud synchronisiert, sobald die Verbindung zurück ist.",
    offlinePoints: [
      "Empfang, Abrechnung, Apotheke und Stationen arbeiten bei Ausfällen weiter",
      "Automatische Zwei-Wege-Synchronisation mit Konfliktbehandlung und sichtbarem Status",
      "Cloud-Zugriff für Leitung, Ärzte unterwegs und die Patienten-App",
      "Rollenbasierter Zugriff, Protokollierung und geplante Backups von Grund auf",
    ],
    forEyebrow: "für wen",
    forTitle: "für Häuser jeder Größe gebaut",
    forItems: ["Einzelpraxen", "Pflegeheime und Poliklinik", "Krankenhäuser mit mehreren Fachrichtungen", "Klinikgruppen mit mehreren Standorten", "Diagnostik- und Pathologiezentren", "Zahnarzt- und Augenklinik-Ketten"],
    stepsTitle: "vom ersten gespräch bis zum go-live",
    steps: [
      ["Analyse", "Wir erfassen Ihre Abteilungen, Abläufe und vorhandenen Akten."],
      ["Einrichtung & Import", "Wir konfigurieren das System und importieren Patienten, Ärzte und Preislisten."],
      ["Schulung", "Praxisnahe Schulung für Empfang, Pflege, Ärzte und Abrechnung."],
      ["Go-live & Support", "Unterstützung beim Start vor Ort oder remote, danach monatliche Betreuung und Updates."],
    ],
    earlyTitle: "am early-access-programm teilnehmen",
    earlyText:
      "Wir nehmen zunächst nur wenige Kliniken und Praxen auf. Early-Access-Partner erhalten bevorzugte Einführung, direkten Kontakt zu den Entwicklern und ein Mitspracherecht bei der Weiterentwicklung.",
    faqs: [
      { q: "Funktioniert die Software ohne Internet?", a: "Ja. Arqora HMS ist Offline-First konzipiert. Ihr Team arbeitet über einen lokalen Server, und die Daten werden automatisch mit der Cloud synchronisiert, sobald die Verbindung zurück ist." },
      { q: "Ist Arqora HMS schon verfügbar?", a: "Es befindet sich im Early Access. Wir nehmen derzeit die ersten Kliniken auf. Kontaktieren Sie uns für das Programm und eine Live-Demo." },
      { q: "Lässt sich die Software anpassen?", a: "Ja. Abteilungen, Formulare, Rechnungsformate, Berichte und Abläufe sind konfigurierbar, und wir entwickeln eigene Module, wenn Sie sie brauchen." },
      { q: "Können wir vorhandene Patientendaten übernehmen?", a: "Ja. Wir importieren Patienten, Ärzte, Leistungen und Preislisten aus Excel, anderer Software oder Papierregistern im Rahmen der Einrichtung." },
      { q: "Wem gehören die Daten?", a: "Ihnen. Patientendaten bleiben unter Ihrer Kontrolle und lassen sich jederzeit exportieren." },
    ],
  },
};
