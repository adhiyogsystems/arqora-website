import type { Lang } from "@/i18n/config";

export type VisualKind =
  | "site" | "app" | "dashboard" | "hms" | "gov"
  | "chat" | "flow" | "rank" | "ads" | "social" | "photo"
  | "reviews" | "brand" | "roadmap" | "audit" | "call";

export type Section = {
  id: string;
  /** Short name for menus. */
  nav: string;
  title: string;
  /** One line that sells it. */
  hook: string;
  /** Who it is for: the persona who needs to know this. */
  persona: string;
  points: string[];
  visual: VisualKind;
  /** Where the button goes; defaults to the contact form for the aspect's service. */
  href?: string;
  cta?: string;
};

export type Aspect = {
  slug: "build" | "ai" | "grow" | "advise";
  /** Service the contact form is preset to. */
  service: string;
  label: string;
  tagline: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  sections: Section[];
};

export type AspectUi = {
  forLabel: string;
  start: string;
  next: string;
  explore: string;
  jump: string;
  scroll: string;
};

export const aspectUi: Record<Lang, AspectUi> = {
  en: { forLabel: "for", start: "start this", next: "next", explore: "explore", jump: "On this page", scroll: "scroll" },
  de: { forLabel: "für", start: "starten", next: "weiter", explore: "ansehen", jump: "Auf dieser Seite", scroll: "scrollen" },
};

const en: Aspect[] = [
  {
    slug: "build",
    service: "crm-software",
    label: "Build",
    tagline: "Software, apps and hospital systems, built end to end.",
    eyebrow: "01 · build",
    title: "software that",
    accent: "runs your business.",
    intro: "Websites, apps, CRM and hospital systems, engineered end to end by one team that stays after launch.",
    seoTitle: "Full-Stack Software Development: Websites, Apps, CRM & Hospital Software",
    seoDescription: "Custom websites, mobile and web apps, CRM and business software, hospital management software and e-governance portals, built end to end by Arqora.",
    sections: [
      { id: "websites", nav: "Websites", title: "A website that works as hard as you do.", hook: "Fast, beautiful and found on Google.", persona: "Owners whose website is outdated, slow or invisible.", points: ["Mobile-first design in your own brand", "Technical SEO and Google Maps built in", "WhatsApp booking, forms and payments"], visual: "site" },
      { id: "apps", nav: "Apps", title: "An app your customers keep on their home screen.", hook: "Android, iPhone and installable web apps.", persona: "Businesses with bookings, orders or loyal repeat customers.", points: ["Booking, ordering and loyalty apps", "Works on weak networks, even offline", "Admin panel to run it day to day"], visual: "app" },
      { id: "crm", nav: "CRM & software", title: "Software shaped around how you already work.", hook: "Leads, billing, stock and staff in one place.", persona: "Traders, clinics and schools still running on registers and Excel.", points: ["Leads, follow-ups and customers", "Invoices, GST and inventory", "WhatsApp and email reminders"], visual: "dashboard" },
      { id: "hospital", nav: "Hospital software", title: "Hospital software that never stops, even offline.", hook: "OPD, IPD, billing, pharmacy and lab in one system.", persona: "Hospitals and clinics that cannot afford downtime.", points: ["Runs on a local server, syncs to the cloud", "Patient app, WhatsApp reminders, owner dashboards", "Early access with priority onboarding"], visual: "hms", href: "/products/hospital-management", cta: "see Arqora HMS" },
      { id: "government", nav: "Government", title: "Portals and digitisation for institutions.", hook: "Accessible, multilingual and tender-ready.", persona: "Offices, cooperatives and trusts going digital.", points: ["Citizen forms and e-governance portals", "Record digitisation and data entry", "Tender and GeM support through partners"], visual: "gov" },
    ],
  },
  {
    slug: "ai",
    service: "ai-automation",
    label: "AI",
    tagline: "Agents and automation that work while you sleep.",
    eyebrow: "02 · automate",
    title: "AI that does the",
    accent: "work for you.",
    intro: "Chatbots, agents and automations that answer, follow up and process, so your team can focus on people.",
    seoTitle: "AI Automation: WhatsApp Chatbots, AI Agents, Workflows & Dashboards",
    seoDescription: "AI chatbots for WhatsApp and websites, AI agents for documents and email, n8n workflow automation and live dashboards. Fixed-price AI Automation Sprints.",
    sections: [
      { id: "chatbots", nav: "Chatbots & agents", title: "Answer every customer, on WhatsApp, around the clock.", hook: "Trained on your own content.", persona: "Clinics, shops and agencies drowning in the same questions.", points: ["WhatsApp and website chatbots", "Hands over to your team when needed", "Books appointments and captures leads"], visual: "chat" },
      { id: "workflows", nav: "Workflows", title: "Connect your tools. Let them run themselves.", hook: "n8n and API automation, built to be reliable.", persona: "Teams copy-pasting between WhatsApp, Sheets and email.", points: ["Lead follow-up on autopilot", "Documents and emails read by AI", "Monitoring and monthly improvements"], visual: "flow" },
      { id: "data", nav: "Dashboards & data", title: "Turn spreadsheets into live decisions.", hook: "Clean data, live dashboards, automatic reports.", persona: "Owners who want their numbers at a glance.", points: ["Excel and Sheets to live dashboards", "Sales, cost and trend reports", "Reports that send themselves"], visual: "dashboard" },
      { id: "sprint", nav: "AI sprint", title: "Two weeks. Three workflows. Live.", hook: "A fixed-price sprint with results in days.", persona: "Businesses that want proof before a bigger commitment.", points: ["We pick the 2–3 highest-value tasks", "Built, tested and handed over", "You see time saved in the first week"], visual: "roadmap" },
    ],
  },
  {
    slug: "grow",
    service: "google-growth",
    label: "Grow",
    tagline: "Be found, be trusted, be chosen.",
    eyebrow: "03 · digital marketing",
    title: "grow your brand,",
    accent: "own your Google.",
    intro: "SEO, paid ads, social media, photography, reputation and branding: one team, one monthly report.",
    seoTitle: "Digital Marketing Agency: SEO, Paid Ads, Social Media, Photography, Reputation & Branding",
    seoDescription: "Full-service digital marketing: local and technical SEO, Google and Meta ads, social media management, photography, reputation management and brand creation.",
    sections: [
      { id: "seo", nav: "SEO & Google", title: "Be the first name on Google and Maps.", hook: "Local, technical and content SEO that ranks.", persona: "Businesses invisible to people searching nearby.", points: ["Google Business Profile, managed weekly", "Technical SEO, schema and Search Console", "Monthly report: calls, directions, rankings"], visual: "rank" },
      { id: "ads", nav: "Paid ads", title: "Pay only for people who are ready to call.", hook: "Google, Meta and YouTube, tracked to the lead.", persona: "Owners who want customers this month, not next year.", points: ["Campaigns built around one goal", "Every call and form tracked", "Budget moved to what works"], visual: "ads" },
      { id: "social", nav: "Social media", title: "A feed people follow, not scroll past.", hook: "Strategy, content calendar, posting and replies.", persona: "Brands with no time, and no voice, on social.", points: ["Monthly content calendar", "Posts, reels and community replies", "Grows followers who become customers"], visual: "social" },
      { id: "photography", nav: "Photography", title: "Photos that earn trust before the first call.", hook: "Business, product, hospital and team shoots.", persona: "Clinics, hotels and shops still using stock photos.", points: ["On-site photo and video shoots", "Edited for web, social and print", "Used across your site and Google profile"], visual: "photo" },
      { id: "reputation", nav: "Reputation", title: "Five stars, on autopilot.", hook: "Review requests, replies and monitoring.", persona: "Businesses whose happiest customers never leave a review.", points: ["QR codes and WhatsApp review links", "Replies to every review", "Alerts when something needs attention"], visual: "reviews" },
      { id: "branding", nav: "Branding", title: "A brand worth remembering.", hook: "Logo, colours, voice and guidelines.", persona: "New businesses, and ones that outgrew their logo.", points: ["Name support, logo and identity", "Brand guidelines you can hand to anyone", "Website and photography to match"], visual: "brand" },
    ],
  },
  {
    slug: "advise",
    service: "consulting",
    label: "Advise",
    tagline: "Know what to build before you spend.",
    eyebrow: "04 · tech consultation",
    title: "know what to build",
    accent: "before you spend.",
    intro: "Independent advice from engineers: a written plan you can use with us or with anyone else.",
    seoTitle: "Technology Consulting: Architecture, Software Audits & Fractional CTO",
    seoDescription: "Independent technology consulting: product and architecture review, software audits, technology stack advice, roadmaps and fractional CTO support.",
    sections: [
      { id: "strategy", nav: "Tech consultation", title: "A written plan, not a sales pitch.", hook: "Architecture, stack, roadmap and honest costs.", persona: "Founders and owners unsure what to build first.", points: ["Stack, cloud and security advice", "Phased roadmap and budget", "Yours to use with any team"], visual: "roadmap" },
      { id: "audit", nav: "Software audit", title: "Keep, fix or replace? We will tell you.", hook: "Code, hosting, security, performance and data.", persona: "Teams with software that is slow, risky or unloved.", points: ["Independent technical review", "Risks ranked by cost to fix", "A clear keep, fix or replace plan"], visual: "audit" },
      { id: "cto", nav: "Fractional CTO", title: "A senior tech leader, part-time.", hook: "Decisions, hiring and delivery oversight.", persona: "Growing companies without a CTO.", points: ["Technology decisions you can trust", "Vendor and hiring support", "Delivery oversight, monthly"], visual: "roadmap" },
      { id: "call", nav: "Free call", title: "Ten minutes. One clear next step.", hook: "Talk to an engineer, not a salesperson.", persona: "Anyone with an idea and a question.", points: ["Free and without obligation", "On the phone, WhatsApp or video", "A written summary afterwards"], visual: "call", cta: "book a free call" },
    ],
  },
];

const de: Aspect[] = [
  {
    slug: "build",
    service: "crm-software",
    label: "Bauen",
    tagline: "Software, Apps und Klinik-Systeme, durchgängig gebaut.",
    eyebrow: "01 · bauen",
    title: "software, die",
    accent: "Ihr Geschäft trägt.",
    intro: "Websites, Apps, CRM und Klinik-Systeme, durchgängig entwickelt von einem Team, das nach dem Start bleibt.",
    seoTitle: "Full-Stack-Softwareentwicklung: Websites, Apps, CRM & Klinik-Software",
    seoDescription: "Individuelle Websites, mobile und Web-Apps, CRM und Unternehmenssoftware, Krankenhaus-Software und E-Government-Portale, durchgängig gebaut von Arqora.",
    sections: [
      { id: "websites", nav: "Websites", title: "Eine Website, die so hart arbeitet wie Sie.", hook: "Schnell, schön und bei Google gefunden.", persona: "Inhaber mit veralteter, langsamer oder unsichtbarer Website.", points: ["Mobile-first-Design in Ihrer Marke", "Technische SEO und Google Maps inklusive", "WhatsApp-Buchung, Formulare und Zahlung"], visual: "site" },
      { id: "apps", nav: "Apps", title: "Eine App, die Kunden auf dem Startbildschirm behalten.", hook: "Android, iPhone und installierbare Web-Apps.", persona: "Unternehmen mit Buchungen, Bestellungen oder Stammkunden.", points: ["Buchungs-, Bestell- und Treue-Apps", "Funktioniert bei schwachem Netz, auch offline", "Admin-Bereich für den Alltag"], visual: "app" },
      { id: "crm", nav: "CRM & Software", title: "Software, die zu Ihren Abläufen passt.", hook: "Leads, Rechnungen, Lager und Personal an einem Ort.", persona: "Händler, Praxen und Schulen, die noch mit Ordnern und Excel arbeiten.", points: ["Leads, Nachfassen und Kunden", "Rechnungen, Steuern und Lager", "Erinnerungen per WhatsApp und E-Mail"], visual: "dashboard" },
      { id: "hospital", nav: "Klinik-Software", title: "Klinik-Software, die auch offline nie stehen bleibt.", hook: "Ambulanz, Station, Abrechnung, Apotheke und Labor in einem System.", persona: "Kliniken und Praxen, die sich keinen Ausfall leisten können.", points: ["Läuft auf lokalem Server, synchronisiert mit der Cloud", "Patienten-App, WhatsApp-Erinnerungen, Leitungs-Dashboards", "Early Access mit bevorzugter Einführung"], visual: "hms", href: "/products/hospital-management", cta: "Arqora HMS ansehen" },
      { id: "government", nav: "Behörden", title: "Portale und Digitalisierung für Institutionen.", hook: "Barrierefrei, mehrsprachig und ausschreibungsfähig.", persona: "Ämter, Genossenschaften und Stiftungen auf dem Weg ins Digitale.", points: ["Bürgerformulare und E-Government-Portale", "Digitalisierung von Akten und Datenerfassung", "Ausschreibungsunterstützung über Partner"], visual: "gov" },
    ],
  },
  {
    slug: "ai",
    service: "ai-automation",
    label: "KI",
    tagline: "Agenten und Automatisierung, die für Sie arbeiten.",
    eyebrow: "02 · automatisieren",
    title: "KI, die die",
    accent: "Arbeit für Sie erledigt.",
    intro: "Chatbots, Agenten und Automatisierungen, die antworten, nachfassen und verarbeiten, damit Ihr Team sich um Menschen kümmern kann.",
    seoTitle: "KI-Automatisierung: WhatsApp-Chatbots, KI-Agenten, Workflows & Dashboards",
    seoDescription: "KI-Chatbots für WhatsApp und Websites, KI-Agenten für Dokumente und E-Mails, n8n-Workflow-Automatisierung und Live-Dashboards. KI-Sprints zum Festpreis.",
    sections: [
      { id: "chatbots", nav: "Chatbots & Agenten", title: "Jeden Kunden beantworten, auf WhatsApp, rund um die Uhr.", hook: "Trainiert mit Ihren eigenen Inhalten.", persona: "Praxen, Läden und Agenturen, die immer dieselben Fragen beantworten.", points: ["Chatbots für WhatsApp und Website", "Übergabe an Ihr Team bei Bedarf", "Bucht Termine und erfasst Leads"], visual: "chat" },
      { id: "workflows", nav: "Workflows", title: "Werkzeuge verbinden. Abläufe laufen von selbst.", hook: "n8n- und API-Automatisierung, zuverlässig gebaut.", persona: "Teams, die zwischen WhatsApp, Tabellen und E-Mail kopieren.", points: ["Lead-Nachfassen im Autopilot", "Dokumente und E-Mails von KI gelesen", "Überwachung und monatliche Verbesserungen"], visual: "flow" },
      { id: "data", nav: "Dashboards & Daten", title: "Aus Tabellen werden Live-Entscheidungen.", hook: "Saubere Daten, Live-Dashboards, automatische Berichte.", persona: "Inhaber, die ihre Zahlen auf einen Blick wollen.", points: ["Excel und Sheets als Live-Dashboards", "Umsatz-, Kosten- und Trendberichte", "Berichte, die sich selbst versenden"], visual: "dashboard" },
      { id: "sprint", nav: "KI-Sprint", title: "Zwei Wochen. Drei Workflows. Live.", hook: "Ein Festpreis-Sprint mit Ergebnissen in Tagen.", persona: "Unternehmen, die Beweise wollen, bevor sie sich größer binden.", points: ["Wir wählen die 2–3 wertvollsten Aufgaben", "Gebaut, getestet und übergeben", "Zeitersparnis schon in der ersten Woche"], visual: "roadmap" },
    ],
  },
  {
    slug: "grow",
    service: "google-growth",
    label: "Wachsen",
    tagline: "Gefunden werden, Vertrauen gewinnen, gewählt werden.",
    eyebrow: "03 · digital-marketing",
    title: "marke aufbauen,",
    accent: "google erobern.",
    intro: "SEO, bezahlte Anzeigen, Social Media, Fotografie, Reputation und Branding: ein Team, ein Monatsbericht.",
    seoTitle: "Digital-Marketing-Agentur: SEO, Anzeigen, Social Media, Fotografie, Reputation & Branding",
    seoDescription: "Digital-Marketing aus einer Hand: lokale und technische SEO, Google- und Meta-Anzeigen, Social-Media-Management, Fotografie, Reputationsmanagement und Markenaufbau.",
    sections: [
      { id: "seo", nav: "SEO & Google", title: "Der erste Name bei Google und Maps sein.", hook: "Lokale, technische und Content-SEO, die rankt.", persona: "Unternehmen, die für Suchende in der Nähe unsichtbar sind.", points: ["Google-Unternehmensprofil, wöchentlich betreut", "Technische SEO, strukturierte Daten, Search Console", "Monatsbericht: Anrufe, Routen, Rankings"], visual: "rank" },
      { id: "ads", nav: "Anzeigen", title: "Nur für Menschen zahlen, die anrufen wollen.", hook: "Google, Meta und YouTube, bis zur Anfrage gemessen.", persona: "Inhaber, die Kunden diesen Monat wollen, nicht nächstes Jahr.", points: ["Kampagnen mit einem klaren Ziel", "Jeder Anruf und jedes Formular gemessen", "Budget wandert zu dem, was funktioniert"], visual: "ads" },
      { id: "social", nav: "Social Media", title: "Ein Feed, dem man folgt, statt vorbeizuscrollen.", hook: "Strategie, Redaktionsplan, Posting und Antworten.", persona: "Marken ohne Zeit und ohne Stimme in sozialen Medien.", points: ["Monatlicher Redaktionsplan", "Beiträge, Reels und Community-Antworten", "Follower, die zu Kunden werden"], visual: "social" },
      { id: "photography", nav: "Fotografie", title: "Fotos, die Vertrauen schaffen, bevor jemand anruft.", hook: "Unternehmens-, Produkt-, Klinik- und Teamshootings.", persona: "Praxen, Hotels und Läden mit Stockfotos.", points: ["Foto- und Videoshootings vor Ort", "Bearbeitet für Web, Social und Druck", "Genutzt auf Website und Google-Profil"], visual: "photo" },
      { id: "reputation", nav: "Reputation", title: "Fünf Sterne, im Autopilot.", hook: "Bewertungsanfragen, Antworten und Monitoring.", persona: "Unternehmen, deren zufriedenste Kunden nie bewerten.", points: ["QR-Codes und WhatsApp-Bewertungslinks", "Antworten auf jede Bewertung", "Hinweise, wenn etwas Aufmerksamkeit braucht"], visual: "reviews" },
      { id: "branding", nav: "Branding", title: "Eine Marke, die man sich merkt.", hook: "Logo, Farben, Tonalität und Richtlinien.", persona: "Neue Unternehmen und solche, die ihrem Logo entwachsen sind.", points: ["Namensfindung, Logo und Identität", "Markenrichtlinien für jeden Partner", "Website und Fotografie dazu passend"], visual: "brand" },
    ],
  },
  {
    slug: "advise",
    service: "consulting",
    label: "Beraten",
    tagline: "Wissen, was zu bauen ist, bevor Sie investieren.",
    eyebrow: "04 · it-beratung",
    title: "wissen, was zu bauen ist,",
    accent: "bevor sie investieren.",
    intro: "Unabhängiger Rat von Entwicklern: ein schriftlicher Plan, den Sie mit uns oder jedem anderen umsetzen können.",
    seoTitle: "IT-Beratung: Architektur, Software-Audits & Fractional CTO",
    seoDescription: "Unabhängige IT-Beratung: Produkt- und Architekturprüfung, Software-Audits, Stack-Empfehlungen, Roadmaps und Fractional-CTO-Unterstützung.",
    sections: [
      { id: "strategy", nav: "IT-Beratung", title: "Ein schriftlicher Plan, kein Verkaufsgespräch.", hook: "Architektur, Stack, Roadmap und ehrliche Kosten.", persona: "Gründer und Inhaber, die nicht wissen, womit sie anfangen sollen.", points: ["Stack-, Cloud- und Sicherheitsberatung", "Stufenplan und Budget", "Mit jedem Team umsetzbar"], visual: "roadmap" },
      { id: "audit", nav: "Software-Audit", title: "Behalten, reparieren oder ersetzen? Wir sagen es Ihnen.", hook: "Code, Hosting, Sicherheit, Performance und Daten.", persona: "Teams mit Software, die langsam, riskant oder unbeliebt ist.", points: ["Unabhängige technische Prüfung", "Risiken nach Behebungsaufwand sortiert", "Klarer Plan: behalten, reparieren, ersetzen"], visual: "audit" },
      { id: "cto", nav: "Fractional CTO", title: "Eine erfahrene Technikführung in Teilzeit.", hook: "Entscheidungen, Einstellung und Umsetzungsaufsicht.", persona: "Wachsende Unternehmen ohne CTO.", points: ["Technologieentscheidungen mit Substanz", "Unterstützung bei Dienstleistern und Einstellung", "Monatliche Aufsicht über die Umsetzung"], visual: "roadmap" },
      { id: "call", nav: "Gratis-Gespräch", title: "Zehn Minuten. Ein klarer nächster Schritt.", hook: "Sprechen Sie mit einem Entwickler, nicht mit dem Vertrieb.", persona: "Alle mit einer Idee und einer Frage.", points: ["Kostenlos und unverbindlich", "Per Telefon, WhatsApp oder Video", "Danach eine schriftliche Zusammenfassung"], visual: "call", cta: "gespräch buchen" },
    ],
  },
];

export const aspects: Record<Lang, Aspect[]> = { en, de };
export const getAspect = (lang: Lang, slug: string) => aspects[lang].find((a) => a.slug === slug);
