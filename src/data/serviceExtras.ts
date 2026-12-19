/* Optional extra content for individual service pages: industry use cases, how pricing works, extra FAQs. */
import type { Lang } from "@/i18n/config";

export type ServiceExtra = {
  casesEyebrow: string;
  casesTitle: [string, string];
  casesLead: string;
  cases: [string, string, string][]; // industry, what it automates, what it replaces
  replacesLabel: string;
  priceEyebrow: string;
  priceTitle: [string, string];
  priceLead: string;
  priceSteps: [string, string][];
  priceFactorsTitle: string;
  priceFactors: string[];
  faqs: { q: string; a: string }[];
};

export const serviceExtras: Record<string, Record<Lang, ServiceExtra>> = {
  "ai-automation": {
    en: {
      casesEyebrow: "AI automation for small business",
      casesTitle: ["What AI can do", "in your business."],
      casesLead: "Start with the one task that eats the most staff time. These are the automations small businesses ask us for most.",
      replacesLabel: "Replaces",
      cases: [
        ["Clinics and hospitals", "A WhatsApp assistant answers timings, fees and doctor availability, books appointments and sends reminders the day before.", "Reception phone calls and no-shows"],
        ["Restaurants and cafés", "Takes orders on WhatsApp, confirms them, replies to Google reviews and sends offers to regular customers.", "Missed calls at rush hour and order mistakes"],
        ["Schools and coaching", "Answers admission questions day and night, collects enquiries and follows up with parents until they visit.", "Leads lost after office hours"],
        ["Hotels and homestays", "Replies to booking enquiries instantly in English, Hindi and other languages, and sends check-in details.", "Slow replies that lose direct bookings"],
        ["Shops and supermarkets", "Confirms orders, sends delivery updates, and alerts you when popular items run low.", "Manual calls, notes and stock surprises"],
        ["Offices and accounts", "Reads invoices, bills and forms with AI and enters the data into Excel, Google Sheets or your accounting software.", "Hours of typing and copy-paste errors"],
        ["Sales and service teams", "Captures every lead from your website, ads and WhatsApp into one place and follows up automatically.", "Leads forgotten in phones and notebooks"],
        ["Any business", "Daily and weekly reports sent to your WhatsApp or email, built from the data you already have.", "Evenings spent making reports"],
      ],
      priceEyebrow: "How AI automation is priced",
      priceTitle: ["A clear price,", "before any work begins."],
      priceLead: "Every business has different tools and tasks, so we do not sell AI from a price list. We look at your workflow first, then give you a fixed price in writing.",
      priceSteps: [
        ["Free call", "Tell us the task that takes the most time. We ask how it works today and which tools you use."],
        ["Written scope and fixed price", "You get what will be automated, how long it takes and the exact price, before you pay anything."],
        ["Build and test in about two weeks", "We build 1–3 workflows, test them with your real messages and data, and train your team."],
        ["Optional monthly care", "Monitoring, fixes and improvements as your business changes."],
      ],
      priceFactorsTitle: "What affects the price",
      priceFactors: [
        "How many workflows, and how many steps each one has",
        "Which tools must connect: WhatsApp, Google Sheets, Tally, CRM, website",
        "How much AI is needed: simple rules, or reading documents and answering in natural language",
        "Running costs paid to others, such as WhatsApp Business messages, AI usage and hosting, which stay in your name",
      ],
      faqs: [
        { q: "How much does AI automation cost for a small business?", a: "It depends on how many tasks you automate and which tools have to connect, so we price each project after a free call. You get a fixed price in writing before any work begins, and running costs such as WhatsApp messages and AI usage are shown separately and billed to you directly." },
        { q: "Do I need the WhatsApp Business API for a chatbot?", a: "For a chatbot that replies automatically, yes: it runs on Meta's WhatsApp Business Platform. We set it up on your business number. Meta charges for some message types, billed directly to you." },
        { q: "Is our customer data safe with AI automation?", a: "We send AI services only the data a task needs, can run workflows on your own server with n8n, and keep your accounts and data in your name. We explain where your data goes before we build." },
      ],
    },
    de: {
      casesEyebrow: "KI-Automatisierung für kleine Unternehmen",
      casesTitle: ["Was KI in Ihrem", "Unternehmen leisten kann."],
      casesLead: "Beginnen Sie mit der Aufgabe, die am meisten Zeit kostet. Diese Automatisierungen fragen kleine Unternehmen am häufigsten an.",
      replacesLabel: "Ersetzt",
      cases: [
        ["Arztpraxen und Kliniken", "Ein WhatsApp-Assistent beantwortet Fragen zu Sprechzeiten und Terminen, bucht Termine und erinnert am Vortag.", "Telefonate am Empfang und versäumte Termine"],
        ["Restaurants und Cafés", "Nimmt Bestellungen per WhatsApp an, bestätigt sie, antwortet auf Google-Bewertungen und sendet Angebote an Stammgäste.", "Verpasste Anrufe zur Stoßzeit"],
        ["Schulen und Nachhilfe", "Beantwortet Fragen zur Anmeldung rund um die Uhr, sammelt Anfragen und fasst bei Eltern nach.", "Verlorene Anfragen nach Büroschluss"],
        ["Hotels und Pensionen", "Beantwortet Buchungsanfragen sofort in mehreren Sprachen und sendet Check-in-Informationen.", "Langsame Antworten, die Direktbuchungen kosten"],
        ["Handel", "Bestätigt Bestellungen, sendet Lieferupdates und meldet, wenn gefragte Artikel knapp werden.", "Manuelle Anrufe und Notizen"],
        ["Büro und Buchhaltung", "Liest Rechnungen und Formulare mit KI und überträgt die Daten in Excel, Google Sheets oder Ihre Buchhaltung.", "Stunden des Abtippens"],
        ["Vertrieb und Service", "Sammelt alle Anfragen von Website, Anzeigen und WhatsApp an einem Ort und fasst automatisch nach.", "Vergessene Anfragen"],
        ["Jedes Unternehmen", "Tägliche und wöchentliche Berichte per WhatsApp oder E-Mail, aus Ihren vorhandenen Daten.", "Abende mit Berichten"],
      ],
      priceEyebrow: "So entsteht der Preis",
      priceTitle: ["Ein klarer Preis,", "bevor die Arbeit beginnt."],
      priceLead: "Jedes Unternehmen hat andere Werkzeuge und Aufgaben. Deshalb verkaufen wir KI nicht von der Preisliste: Wir sehen uns Ihren Ablauf an und nennen Ihnen dann einen Festpreis schriftlich.",
      priceSteps: [
        ["Kostenloses Gespräch", "Sie nennen die Aufgabe, die am meisten Zeit kostet. Wir fragen, wie sie heute läuft und welche Werkzeuge Sie nutzen."],
        ["Schriftlicher Umfang und Festpreis", "Sie erhalten, was automatisiert wird, wie lange es dauert und den genauen Preis, bevor Sie etwas zahlen."],
        ["Bauen und testen in etwa zwei Wochen", "Wir bauen 1–3 Abläufe, testen sie mit echten Nachrichten und Daten und schulen Ihr Team."],
        ["Optionale monatliche Betreuung", "Überwachung, Korrekturen und Verbesserungen, wenn sich Ihr Unternehmen verändert."],
      ],
      priceFactorsTitle: "Was den Preis beeinflusst",
      priceFactors: [
        "Wie viele Abläufe und wie viele Schritte",
        "Welche Werkzeuge verbunden werden: WhatsApp, Google Sheets, CRM, Buchhaltung, Website",
        "Wie viel KI nötig ist: einfache Regeln oder Dokumente lesen und frei antworten",
        "Laufende Kosten an Dritte, etwa WhatsApp-Nachrichten, KI-Nutzung und Hosting, in Ihrem Namen",
      ],
      faqs: [
        { q: "Was kostet KI-Automatisierung für kleine Unternehmen?", a: "Das hängt von der Zahl der Aufgaben und den zu verbindenden Werkzeugen ab. Deshalb nennen wir nach einem kostenlosen Gespräch einen schriftlichen Festpreis. Laufende Kosten wie WhatsApp-Nachrichten und KI-Nutzung werden getrennt ausgewiesen und direkt an Sie abgerechnet." },
        { q: "Brauche ich für einen Chatbot die WhatsApp Business API?", a: "Für automatische Antworten ja: Der Chatbot läuft über die WhatsApp Business Platform von Meta, eingerichtet auf Ihrer Geschäftsnummer. Meta berechnet manche Nachrichten direkt an Sie." },
        { q: "Sind unsere Kundendaten sicher?", a: "Wir senden KI-Diensten nur die Daten, die eine Aufgabe braucht, können Abläufe mit n8n auf Ihrem eigenen Server betreiben und behalten Konten und Daten in Ihrem Namen. Vor dem Bau erklären wir, wohin Ihre Daten gehen." },
      ],
    },
  },
};
