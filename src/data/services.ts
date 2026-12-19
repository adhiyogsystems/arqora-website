import type { Lang } from "@/i18n/config";

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  includes: string[];
  goodFor: string[];
};

/** Set false to hide a service on the site (both languages). */
const live: Record<string, boolean> = {
  websites: true,
  apps: true,
  "crm-software": true,
  "data-automation": true,
  "ai-automation": true,
  "google-growth": true,
  consulting: true,
  "government-projects": true,
};

const en: Service[] = [
  {
    slug: "websites",
    title: "Websites & SEO",
    short: "Fast, modern business websites that show up on Google.",
    intro:
      "A website that loads fast on any phone, explains what you do in plain words, and helps customers find you on Google Search and Maps.",
    includes: [
      "Business websites for shops, clinics, schools and hotels",
      "Multilingual websites in any language",
      "Google Search and Google Maps setup",
      "Landing pages for ads, events and launches",
      "Online catalogs with online payments",
      "Hosting, domain and monthly maintenance plans",
    ],
    goodFor: ["Local businesses", "Clinics and hospitals", "Temples and tourism", "Schools and coaching classes"],
  },
  {
    slug: "apps",
    title: "Apps (PWA, Android, iOS)",
    short: "App-style websites that install on phones, plus native apps.",
    intro:
      "Start with a progressive web app: it installs from your website like a normal app, works on weak networks, and costs far less than a Play Store app. Move to native apps when you need them.",
    includes: [
      "Installable web apps (PWA) that work offline",
      "Booking apps for appointments, rooms and tables",
      "Ordering and delivery apps for local businesses",
      "Android and iOS apps",
      "Admin panels for running the app day to day",
    ],
    goodFor: ["Service businesses", "Restaurants and stores", "Travel and stays", "Startups"],
  },
  {
    slug: "crm-software",
    title: "CRM & Business Software",
    short: "Leads, billing, stock and staff, in one simple system.",
    intro:
      "Software shaped around how your business already works, not the other way round. Replace registers and scattered Excel files with one system your team can use from a phone.",
    includes: [
      "CRM for leads, follow-ups and customers",
      "Billing, invoices and GST reports",
      "Inventory and stock management",
      "Staff attendance, payroll and tasks",
      "School, clinic, society and trust management",
      "WhatsApp and email reminders",
    ],
    goodFor: ["Traders and distributors", "Clinics", "Schools", "Societies and trusts"],
  },
  {
    slug: "data-automation",
    title: "Data, Dashboards & Automation",
    short: "Turn messy sheets into clear reports that update themselves.",
    intro:
      "We clean and organise your data, build dashboards that show what matters, and automate the repetitive work: reports, reminders and messages that go out on their own.",
    includes: [
      "Excel and Google Sheets to live dashboards",
      "Data cleaning and dataset preparation",
      "Sales, expense and trend reports",
      "Automated WhatsApp and email messages",
      "AI chatbots for websites and WhatsApp",
    ],
    goodFor: ["Owners who want numbers at a glance", "Teams drowning in spreadsheets", "Research and data projects"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation & Chatbots",
    short: "AI agents, WhatsApp chatbots and automated workflows that save hours every week.",
    intro:
      "We find the repetitive work in your business and hand it to software: AI chatbots that answer customers on WhatsApp and your website, agents that read documents and emails, and workflows that connect your tools and run on their own.",
    includes: [
      "AI chatbots for WhatsApp and websites, trained on your content",
      "Lead capture, follow-up and appointment booking on autopilot",
      "Document and email processing with AI (invoices, forms, enquiries)",
      "Workflow automation with n8n, APIs and your existing tools",
      "AI Automation Sprint: 2–3 workflows live in two weeks",
      "Monitoring and monthly improvements",
    ],
    goodFor: ["Clinics and service businesses", "Sales and support teams", "E-commerce and retail", "Agencies"],
  },
  {
    slug: "google-growth",
    title: "Digital Marketing & Brand Growth",
    short: "SEO, paid ads, social media, branding, photography and reputation: one team grows your brand and your Google presence.",
    intro:
      "Everything that makes customers find you, trust you and choose you, under one team: SEO and Google Business Profile, paid ads, social media management, branding, photography and reputation management, with a simple report every month.",
    includes: [
      "SEO: local, technical and content SEO, schema and Search Console",
      "Paid ads on Google, Meta and YouTube, with tracked leads",
      "Social media management: strategy, content calendar, posting and community",
      "Web development that converts, built for speed and search",
      "Photography and video: business, product, hospital and team shoots",
      "Reputation management: review generation, replies and monitoring",
      "Branding: create your brand, logo, colours, voice and guidelines",
      "Google Business Profile setup, verification and weekly posts",
    ],
    goodFor: ["Clinics and hospitals", "Restaurants, hotels and shops", "Schools and coaching classes", "New brands and startups"],
  },
  {
    slug: "consulting",
    title: "Tech Consultation & Digital Strategy",
    short: "Clear technical advice before you spend: what to build, in which order, and with which stack.",
    intro:
      "Not sure what to build or who to trust? Our engineers review your idea, your current systems and your budget, and give you a written plan: the right architecture, a realistic roadmap and honest costs, whether or not you build it with us.",
    includes: [
      "Product and architecture review for new ideas",
      "Audit of your existing website, software and data",
      "Technology stack, cloud and security recommendations",
      "Roadmap, budget and phased delivery plan",
      "Digital transformation for clinics, hospitals and institutions",
      "Fractional CTO and technical due diligence",
    ],
    goodFor: ["Founders and startups", "Hospitals and institutions", "Owners replacing old software", "Teams that need a second opinion"],
  },
  {
    slug: "government-projects",
    title: "Government & Institutional Projects",
    short: "Portals, digitisation and public-sector projects, with trusted partners.",
    intro:
      "Websites and software for government offices, local bodies, cooperatives and institutions, delivered with experienced partners for tender and GeM work.",
    includes: [
      "Websites for local bodies, cooperatives and offices",
      "Record digitisation and data entry",
      "Citizen forms and e-governance portals",
      "Accessible, multilingual websites",
      "Tender and GeM support through partners",
    ],
    goodFor: ["Government offices", "Gram panchayats", "Cooperative societies", "Institutions"],
  },
];

const de: Service[] = [
  {
    slug: "websites",
    title: "Websites & SEO",
    short: "Schnelle, moderne Unternehmenswebsites, die bei Google gefunden werden.",
    intro:
      "Eine Website, die auf jedem Smartphone schnell lädt, in klaren Worten erklärt, was Sie tun, und Kunden hilft, Sie über die Google-Suche und Google Maps zu finden.",
    includes: [
      "Websites für Geschäfte, Praxen, Schulen und Hotels",
      "Mehrsprachige Websites in jeder Sprache",
      "Einrichtung von Google-Suche und Google Maps",
      "Landingpages für Werbung, Events und Produktstarts",
      "Online-Kataloge mit Online-Zahlung",
      "Hosting, Domain und monatliche Wartungspakete",
    ],
    goodFor: ["Lokale Unternehmen", "Praxen und Kliniken", "Tourismus und Reisen", "Schulen und Bildungsanbieter"],
  },
  {
    slug: "apps",
    title: "Apps (PWA, Android, iOS)",
    short: "App-ähnliche Websites, die sich auf Smartphones installieren lassen, sowie native Apps.",
    intro:
      "Starten Sie mit einer Progressive Web App: Sie lässt sich wie eine normale App über Ihre Website installieren, funktioniert auch bei schwachem Netz und kostet deutlich weniger als eine App im Play Store. Wechseln Sie zu nativen Apps, wenn Sie sie brauchen.",
    includes: [
      "Installierbare Web-Apps (PWA) mit Offline-Funktion",
      "Buchungs-Apps für Termine, Zimmer und Tische",
      "Bestell- und Liefer-Apps für lokale Unternehmen",
      "Android- und iOS-Apps",
      "Admin-Bereiche für den täglichen Betrieb",
    ],
    goodFor: ["Dienstleister", "Restaurants und Geschäfte", "Reisen und Unterkünfte", "Start-ups"],
  },
  {
    slug: "crm-software",
    title: "CRM & Unternehmenssoftware",
    short: "Leads, Rechnungen, Lager und Personal in einem einfachen System.",
    intro:
      "Software, die sich nach Ihren bestehenden Abläufen richtet, nicht umgekehrt. Ersetzen Sie Ordner und verstreute Excel-Dateien durch ein System, das Ihr Team vom Smartphone aus nutzen kann.",
    includes: [
      "CRM für Leads, Nachverfolgung und Kunden",
      "Rechnungen, Angebote und Steuerberichte",
      "Lager- und Bestandsverwaltung",
      "Anwesenheit, Gehaltsabrechnung und Aufgaben",
      "Verwaltung für Schulen, Praxen, Vereine und Stiftungen",
      "Erinnerungen per WhatsApp und E-Mail",
    ],
    goodFor: ["Handel und Großhandel", "Praxen", "Schulen", "Vereine und Stiftungen"],
  },
  {
    slug: "data-automation",
    title: "Daten, Dashboards & Automatisierung",
    short: "Aus unübersichtlichen Tabellen werden klare Berichte, die sich selbst aktualisieren.",
    intro:
      "Wir bereinigen und strukturieren Ihre Daten, bauen Dashboards, die das Wesentliche zeigen, und automatisieren wiederkehrende Aufgaben: Berichte, Erinnerungen und Nachrichten, die von selbst verschickt werden.",
    includes: [
      "Excel und Google Sheets als Live-Dashboards",
      "Datenbereinigung und Aufbereitung von Datensätzen",
      "Umsatz-, Kosten- und Trendberichte",
      "Automatisierte WhatsApp- und E-Mail-Nachrichten",
      "KI-Chatbots für Websites und WhatsApp",
    ],
    goodFor: ["Inhaber, die Zahlen auf einen Blick wollen", "Teams mit zu vielen Tabellen", "Forschungs- und Datenprojekte"],
  },
  {
    slug: "ai-automation",
    title: "KI-Automatisierung & Chatbots",
    short: "KI-Agenten, WhatsApp-Chatbots und automatisierte Abläufe, die jede Woche Stunden sparen.",
    intro:
      "Wir finden die wiederkehrende Arbeit in Ihrem Unternehmen und übergeben sie an Software: KI-Chatbots, die Kunden auf WhatsApp und Ihrer Website antworten, Agenten, die Dokumente und E-Mails verarbeiten, und Workflows, die Ihre Werkzeuge verbinden und von selbst laufen.",
    includes: [
      "KI-Chatbots für WhatsApp und Websites, trainiert mit Ihren Inhalten",
      "Lead-Erfassung, Nachfassen und Terminbuchung automatisch",
      "Dokumenten- und E-Mail-Verarbeitung mit KI (Rechnungen, Formulare, Anfragen)",
      "Workflow-Automatisierung mit n8n, APIs und Ihren bestehenden Werkzeugen",
      "KI-Automatisierungs-Sprint: 2–3 Workflows in zwei Wochen live",
      "Überwachung und monatliche Verbesserungen",
    ],
    goodFor: ["Praxen und Dienstleister", "Vertriebs- und Supportteams", "E-Commerce und Handel", "Agenturen"],
  },
  {
    slug: "google-growth",
    title: "Digital-Marketing & Markenaufbau",
    short: "SEO, bezahlte Anzeigen, Social Media, Branding, Fotografie und Reputation: ein Team für Marke und Google-Präsenz.",
    intro:
      "Alles, was Kunden dazu bringt, Sie zu finden, Ihnen zu vertrauen und Sie zu wählen, in einem Team: SEO und Google-Unternehmensprofil, bezahlte Anzeigen, Social-Media-Management, Branding, Fotografie und Reputationsmanagement, mit einem einfachen Monatsbericht.",
    includes: [
      "SEO: lokale, technische und Content-SEO, strukturierte Daten und Search Console",
      "Bezahlte Anzeigen auf Google, Meta und YouTube mit messbaren Anfragen",
      "Social-Media-Management: Strategie, Redaktionsplan, Posting und Community",
      "Webentwicklung, die konvertiert, schnell und suchmaschinenfreundlich",
      "Fotografie und Video: Unternehmens-, Produkt-, Klinik- und Teamshootings",
      "Reputationsmanagement: Bewertungen gewinnen, beantworten und überwachen",
      "Branding: Marke, Logo, Farben, Tonalität und Richtlinien entwickeln",
      "Einrichtung, Verifizierung und wöchentliche Beiträge im Google-Unternehmensprofil",
    ],
    goodFor: ["Praxen und Kliniken", "Restaurants, Hotels und Geschäfte", "Schulen und Bildungsanbieter", "Unternehmen mit mehreren Standorten"],
  },
  {
    slug: "consulting",
    title: "IT-Beratung & Digitalstrategie",
    short: "Klare technische Beratung vor der Investition: was gebaut wird, in welcher Reihenfolge und mit welchem Stack.",
    intro:
      "Sie sind unsicher, was Sie bauen sollen oder wem Sie vertrauen können? Unsere Entwickler prüfen Ihre Idee, Ihre Systeme und Ihr Budget und liefern einen schriftlichen Plan: die passende Architektur, eine realistische Roadmap und ehrliche Kosten, egal ob Sie mit uns bauen oder nicht.",
    includes: [
      "Produkt- und Architekturprüfung für neue Ideen",
      "Analyse Ihrer bestehenden Website, Software und Daten",
      "Empfehlungen zu Technologie-Stack, Cloud und Sicherheit",
      "Roadmap, Budget und Plan für die schrittweise Umsetzung",
      "Digitalisierung für Praxen, Kliniken und Institutionen",
      "Fractional CTO und technische Due Diligence",
    ],
    goodFor: ["Gründer und Start-ups", "Kliniken und Institutionen", "Inhaber, die alte Software ersetzen", "Teams, die eine zweite Meinung brauchen"],
  },
  {
    slug: "government-projects",
    title: "Projekte für Behörden & Institutionen",
    short: "Portale, Digitalisierung und öffentliche Aufträge, mit erfahrenen Partnern.",
    intro:
      "Websites und Software für Behörden, Kommunen, Genossenschaften und Institutionen, umgesetzt mit erfahrenen Partnern für Ausschreibungen und öffentliche Aufträge.",
    includes: [
      "Websites für Kommunen, Genossenschaften und Ämter",
      "Digitalisierung von Akten und Datenerfassung",
      "Bürgerformulare und E-Government-Portale",
      "Barrierefreie, mehrsprachige Websites",
      "Unterstützung bei Ausschreibungen über Partner",
    ],
    goodFor: ["Behörden", "Kommunen", "Genossenschaften", "Institutionen"],
  },
];

const all: Record<Lang, Service[]> = { en, de };

export type ServiceSeo = { seoTitle: string; seoDescription: string; faqs: { q: string; a: string }[] };

/** Search titles, descriptions and service FAQs: written around what people actually search for. */
const seo: Record<Lang, Record<string, ServiceSeo>> = {
  en: {
    websites: {
      seoTitle: "Website Development & SEO Services",
      seoDescription:
        "Fast, mobile-first business websites with technical SEO, Google Business setup and multilingual content. Hand-coded website development by ArqoraTech, from ₹4,999.",
      faqs: [
        { q: "How much does a business website cost?", a: "In India, a starter business website is ₹4,999 (domain name, hosting and other third-party charges are paid by the customer). A premium motion website is ₹15,000 with the domain name included. Dynamic websites with a backend, admin panel, logins or payments are priced on a call." },
        { q: "Will my website rank on Google?", a: "Every site we build includes technical SEO: fast loading, clean URLs, structured data, a sitemap and Google Search Console setup. Rankings also depend on content and competition, and we can help with both." },
        { q: "Can you build a multilingual website?", a: "Yes. We build websites in any language, with proper language tags so search engines show each visitor the right version, as on our own English and German site." },
      ],
    },
    apps: {
      seoTitle: "PWA & Mobile App Development (Android, iOS)",
      seoDescription:
        "Progressive web apps and native Android and iOS apps: booking, ordering and business apps that install on any phone. App development from India and Germany.",
      faqs: [
        { q: "What is a PWA, and do I need a native app?", a: "A progressive web app installs from your website like a normal app, works on weak networks and costs much less. Many businesses start with a PWA and add native Android and iOS apps later." },
        { q: "Can you publish my app on Google Play and the App Store?", a: "Yes. We prepare and submit native apps to both stores using your developer accounts, so the apps stay yours." },
        { q: "Do you build booking and ordering apps?", a: "Yes: appointment, room and table bookings, food and product ordering, with payments, notifications and an admin panel." },
      ],
    },
    "crm-software": {
      seoTitle: "Custom CRM & Business Software Development",
      seoDescription:
        "Custom CRM, billing, inventory and staff management software built around your workflow. Cloud-based, mobile-friendly, and you own the code.",
      faqs: [
        { q: "Why a custom CRM instead of off-the-shelf software?", a: "Custom software fits how your team already works, has no per-user licence fees and grows with you. You own the code and the data." },
        { q: "Can it connect to WhatsApp, email and payments?", a: "Yes. We integrate WhatsApp and email reminders, payment gateways and your existing tools through their APIs." },
        { q: "Can my team use it on their phones?", a: "Yes. Everything we build works in the browser on phones, tablets and computers, and can be installed like an app." },
      ],
    },
    "data-automation": {
      seoTitle: "Data Analytics, Dashboards & Business Automation",
      seoDescription:
        "Turn Excel and Google Sheets into live dashboards, clean your datasets, and automate reports, reminders and WhatsApp messages. AI chatbots for websites and WhatsApp.",
      faqs: [
        { q: "Can you turn our Excel sheets into a dashboard?", a: "Yes. We clean and structure your sheets, connect them to a database or Google Sheets, and build live dashboards that update automatically." },
        { q: "What can be automated?", a: "Recurring reports, reminders, follow-ups, WhatsApp and email messages, data entry between tools and simple approvals." },
        { q: "Do you build AI chatbots?", a: "Yes: chatbots for your website or WhatsApp that answer common questions from your own content and hand over to your team when needed." },
      ],
    },
    "ai-automation": {
      seoTitle: "AI Automation Agency: WhatsApp Chatbots, AI Agents & n8n Workflows",
      seoDescription:
        "AI chatbots for WhatsApp and websites, AI agents for documents and emails, and n8n workflow automation for small and mid-sized businesses. Fixed-price AI Automation Sprints.",
      faqs: [
        { q: "What can AI automation do for a small business?", a: "Answer customer questions 24/7, capture and follow up leads, book appointments, read invoices and forms, and move data between your tools. Most businesses start with the one task that takes the most staff time." },
        { q: "What is an AI Automation Sprint?", a: "A fixed-price, two-week project: we pick 2–3 high-value workflows with you, build and test them, and hand them over with monitoring. You see results in days, not months." },
        { q: "Do you use n8n, Zapier or custom code?", a: "Whatever fits. We often use n8n because it is flexible and can run on your own server, and we write custom code where reliability or cost matters." },
      ],
    },
    "google-growth": {
      seoTitle: "Digital Marketing Agency: SEO, Paid Ads, Social Media, Branding & Reputation",
      seoDescription:
        "Full-service digital marketing: SEO, Google Ads and Meta ads, social media management, branding, photography, reputation management and Google Business Profile for clinics, hospitals, hotels, schools and local businesses.",
      faqs: [
        { q: "How do I get my business to show on Google Maps?", a: "We create and verify your Google Business Profile, complete every field, add photos, services and posts, and build consistent listings so Google trusts and ranks you in your area." },
        { q: "How long does local SEO take to show results?", a: "Profile and review improvements often show within weeks. Competitive searches usually take three to six months of steady work, which is why we report calls, direction requests and rankings every month." },
        { q: "Can you manage everything for us?", a: "Yes. Our digital management plan covers your Google profile, SEO, reviews, social pages, ads and website updates, with one monthly report." },
        { q: "Do you run paid ads and social media?", a: "Yes. We plan and run Google, Meta and YouTube ads with tracked leads, and manage your social media with a content calendar, posting and community replies." },
        { q: "Can you create a brand from scratch?", a: "Yes. We build your brand: name support, logo, colours, voice and guidelines, plus brand photography and a website to match." },
      ],
    },
    consulting: {
      seoTitle: "Technology Consulting & Digital Transformation Services",
      seoDescription:
        "Independent technology consulting: architecture review, software audits, technology stack advice, roadmaps and fractional CTO support for startups, hospitals and institutions.",
      faqs: [
        { q: "What do I get from a tech consultation?", a: "A written plan: recommended architecture and stack, a phased roadmap, realistic costs and risks. You can use it with us or with any other team." },
        { q: "Do I have to build with Arqora afterwards?", a: "No. The advice is yours to use however you like, and we say so plainly if a simpler or cheaper option fits better." },
        { q: "Can you review software we already have?", a: "Yes. We audit code, hosting, security, performance and data, then tell you what to keep, fix or replace." },
      ],
    },
    "government-projects": {
      seoTitle: "Government & Public Sector Software Development",
      seoDescription:
        "E-governance portals, record digitisation and accessible, multilingual websites for government offices, local bodies and institutions.",
      faqs: [
        { q: "Do you work on government tenders?", a: "Yes, through experienced partners for tender, GeM and public procurement processes, while we handle design and development." },
        { q: "Are your websites accessible?", a: "We build to accessibility best practice: readable contrast, keyboard navigation, screen-reader labels and multilingual content." },
        { q: "Can you digitise paper records?", a: "Yes. We plan the data structure, organise data entry and build searchable systems so records are easy to find and kept secure." },
      ],
    },
  },
  de: {
    websites: {
      seoTitle: "Webentwicklung & SEO",
      seoDescription:
        "Schnelle, mobile Unternehmenswebsites mit technischer SEO, Google-Unternehmensprofil und mehrsprachigen Inhalten. Webentwicklung zum Festpreis von Arqora.",
      faqs: [
        { q: "Was kostet eine Unternehmenswebsite?", a: "In Indien kostet eine Einstiegs-Website ₹4.999 (Domain, Hosting und andere Drittkosten trägt der Kunde). Eine hochwertige Motion-Website kostet ₹15.000 inklusive Domain. Dynamische Websites mit Backend, Admin-Bereich, Logins oder Zahlungen werden im Gespräch kalkuliert." },
        { q: "Wird meine Website bei Google gefunden?", a: "Jede Website enthält technische SEO: schnelle Ladezeiten, saubere URLs, strukturierte Daten, eine Sitemap und die Einrichtung der Google Search Console. Rankings hängen auch von Inhalten und Wettbewerb ab, und wir helfen bei beidem." },
        { q: "Können Sie eine mehrsprachige Website erstellen?", a: "Ja. Wir bauen Websites in jeder Sprache, mit korrekten Sprachangaben, damit Suchmaschinen jedem Besucher die passende Version zeigen, wie auf unserer eigenen deutschen und englischen Website." },
      ],
    },
    apps: {
      seoTitle: "App-Entwicklung: PWA, Android & iOS",
      seoDescription:
        "Progressive Web Apps und native Android- und iOS-Apps: Buchungs-, Bestell- und Business-Apps für jedes Smartphone. App-Entwicklung aus Indien und Deutschland.",
      faqs: [
        { q: "Was ist eine PWA, und brauche ich eine native App?", a: "Eine Progressive Web App lässt sich wie eine normale App über Ihre Website installieren, funktioniert bei schwachem Netz und kostet deutlich weniger. Viele Unternehmen starten mit einer PWA und ergänzen später native Apps." },
        { q: "Veröffentlichen Sie meine App bei Google Play und im App Store?", a: "Ja. Wir bereiten native Apps vor und reichen sie über Ihre eigenen Entwicklerkonten ein, damit die Apps Ihnen gehören." },
        { q: "Entwickeln Sie Buchungs- und Bestell-Apps?", a: "Ja: Termin-, Zimmer- und Tischbuchungen sowie Bestellungen von Speisen und Produkten, mit Zahlung, Benachrichtigungen und Admin-Bereich." },
      ],
    },
    "crm-software": {
      seoTitle: "CRM- & Individualsoftware-Entwicklung",
      seoDescription:
        "Individuelle CRM-, Rechnungs-, Lager- und Personalsoftware, gebaut für Ihre Abläufe. Cloudbasiert, mobil nutzbar, und der Code gehört Ihnen.",
      faqs: [
        { q: "Warum ein individuelles CRM statt Standardsoftware?", a: "Individuelle Software passt zu den Abläufen Ihres Teams, hat keine Lizenzkosten pro Nutzer und wächst mit Ihnen. Code und Daten gehören Ihnen." },
        { q: "Lässt sich die Software mit WhatsApp, E-Mail und Zahlungen verbinden?", a: "Ja. Wir binden WhatsApp- und E-Mail-Erinnerungen, Zahlungsanbieter und Ihre bestehenden Werkzeuge über deren Schnittstellen an." },
        { q: "Kann mein Team die Software auf dem Smartphone nutzen?", a: "Ja. Alles, was wir bauen, läuft im Browser auf Smartphones, Tablets und Computern und lässt sich wie eine App installieren." },
      ],
    },
    "data-automation": {
      seoTitle: "Datenanalyse, Dashboards & Automatisierung",
      seoDescription:
        "Aus Excel und Google Sheets werden Live-Dashboards: Datenbereinigung, automatisierte Berichte, Erinnerungen und WhatsApp-Nachrichten sowie KI-Chatbots.",
      faqs: [
        { q: "Können Sie aus unseren Excel-Tabellen ein Dashboard machen?", a: "Ja. Wir bereinigen und strukturieren Ihre Tabellen, verbinden sie mit einer Datenbank oder Google Sheets und bauen Live-Dashboards, die sich automatisch aktualisieren." },
        { q: "Was lässt sich automatisieren?", a: "Wiederkehrende Berichte, Erinnerungen, Nachfassaktionen, WhatsApp- und E-Mail-Nachrichten, Datenübertragung zwischen Werkzeugen und einfache Freigaben." },
        { q: "Entwickeln Sie KI-Chatbots?", a: "Ja: Chatbots für Ihre Website oder WhatsApp, die häufige Fragen aus Ihren eigenen Inhalten beantworten und bei Bedarf an Ihr Team übergeben." },
      ],
    },
    "ai-automation": {
      seoTitle: "KI-Automatisierung: WhatsApp-Chatbots, KI-Agenten & n8n-Workflows",
      seoDescription:
        "KI-Chatbots für WhatsApp und Websites, KI-Agenten für Dokumente und E-Mails sowie n8n-Workflow-Automatisierung für KMU. KI-Automatisierungs-Sprints zum Festpreis.",
      faqs: [
        { q: "Was kann KI-Automatisierung für ein kleines Unternehmen leisten?", a: "Kundenfragen rund um die Uhr beantworten, Leads erfassen und nachfassen, Termine buchen, Rechnungen und Formulare auslesen und Daten zwischen Ihren Werkzeugen übertragen. Die meisten starten mit der Aufgabe, die am meisten Arbeitszeit kostet." },
        { q: "Was ist ein KI-Automatisierungs-Sprint?", a: "Ein zweiwöchiges Projekt zum Festpreis: Wir wählen mit Ihnen 2–3 wertvolle Workflows aus, bauen und testen sie und übergeben sie mit Überwachung. Ergebnisse sehen Sie in Tagen, nicht Monaten." },
        { q: "Nutzen Sie n8n, Zapier oder eigenen Code?", a: "Was am besten passt. Oft setzen wir n8n ein, weil es flexibel ist und auf Ihrem eigenen Server laufen kann, und schreiben eigenen Code, wo Zuverlässigkeit oder Kosten es erfordern." },
      ],
    },
    "google-growth": {
      seoTitle: "Digital-Marketing-Agentur: SEO, Anzeigen, Social Media, Branding & Reputation",
      seoDescription:
        "Digital-Marketing aus einer Hand: SEO, Google- und Meta-Anzeigen, Social-Media-Management, Branding, Fotografie, Reputationsmanagement und Google-Unternehmensprofil für Praxen, Kliniken, Hotels, Schulen und lokale Unternehmen.",
      faqs: [
        { q: "Wie erscheint mein Unternehmen bei Google Maps?", a: "Wir legen Ihr Google-Unternehmensprofil an, verifizieren es, füllen alle Felder aus, ergänzen Fotos, Leistungen und Beiträge und bauen konsistente Einträge auf, damit Google Ihnen in Ihrer Region vertraut." },
        { q: "Wie lange dauert lokale SEO bis zu Ergebnissen?", a: "Verbesserungen bei Profil und Bewertungen zeigen sich oft nach Wochen. Umkämpfte Suchbegriffe brauchen meist drei bis sechs Monate stetiger Arbeit, deshalb berichten wir monatlich über Anrufe, Routenanfragen und Rankings." },
        { q: "Können Sie alles für uns übernehmen?", a: "Ja. Unser Digitalmanagement umfasst Google-Profil, SEO, Bewertungen, Social-Media-Seiten, Anzeigen und Website-Pflege, mit einem Monatsbericht." },
        { q: "Schalten Sie bezahlte Anzeigen und betreuen Social Media?", a: "Ja. Wir planen und schalten Google-, Meta- und YouTube-Anzeigen mit messbaren Anfragen und betreuen Ihre Social-Media-Kanäle mit Redaktionsplan, Posting und Community-Antworten." },
        { q: "Können Sie eine Marke von Grund auf entwickeln?", a: "Ja. Wir bauen Ihre Marke auf: Logo, Farben, Tonalität und Richtlinien, dazu Markenfotografie und eine passende Website." },
      ],
    },
    consulting: {
      seoTitle: "IT-Beratung & digitale Transformation",
      seoDescription:
        "Unabhängige IT-Beratung: Architekturprüfung, Software-Audits, Stack-Empfehlungen, Roadmaps und Fractional-CTO-Unterstützung für Start-ups, Kliniken und Institutionen.",
      faqs: [
        { q: "Was erhalte ich von einer IT-Beratung?", a: "Einen schriftlichen Plan: empfohlene Architektur und Stack, eine schrittweise Roadmap, realistische Kosten und Risiken. Sie können ihn mit uns oder jedem anderen Team umsetzen." },
        { q: "Muss ich danach mit Arqora bauen?", a: "Nein. Der Rat gehört Ihnen, und wir sagen offen, wenn eine einfachere oder günstigere Lösung besser passt." },
        { q: "Können Sie bestehende Software prüfen?", a: "Ja. Wir prüfen Code, Hosting, Sicherheit, Performance und Daten und sagen Ihnen, was Sie behalten, reparieren oder ersetzen sollten." },
      ],
    },
    "government-projects": {
      seoTitle: "Software für Behörden & öffentliche Einrichtungen",
      seoDescription:
        "E-Government-Portale, Digitalisierung von Akten und barrierefreie, mehrsprachige Websites für Behörden, Kommunen und Institutionen.",
      faqs: [
        { q: "Arbeiten Sie an öffentlichen Ausschreibungen?", a: "Ja, über erfahrene Partner für Ausschreibungen und öffentliche Vergabe, während wir Design und Entwicklung übernehmen." },
        { q: "Sind Ihre Websites barrierefrei?", a: "Wir arbeiten nach den Grundsätzen der Barrierefreiheit: gut lesbare Kontraste, Tastaturbedienung, Beschriftungen für Screenreader und mehrsprachige Inhalte." },
        { q: "Können Sie Papierakten digitalisieren?", a: "Ja. Wir planen die Datenstruktur, organisieren die Erfassung und bauen durchsuchbare Systeme, damit Akten schnell auffindbar und sicher sind." },
      ],
    },
  },
};

export const serviceSeo = (lang: Lang, slug: string): ServiceSeo | undefined => seo[lang][slug];

export const liveServices = (lang: Lang) => all[lang].filter((s) => live[s.slug]);
export const getService = (lang: Lang, slug: string) => liveServices(lang).find((s) => s.slug === slug);
