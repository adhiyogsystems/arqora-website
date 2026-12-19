import type { CapKey } from "@/data/capabilities";
import type { Lang } from "@/i18n/config";

/**
 * Everything the Build, AI, Grow and Advise pages add on top of their offerings:
 * which capabilities and real projects to show, which interest the enquiry form starts on,
 * and the page's own questions (also published as FAQPage structured data).
 */
type Slug = "build" | "ai" | "grow" | "advise";
type Faq = { q: string; a: string };

export const aspectSetup: Record<Slug, { caps: CapKey[]; ventures: string[]; interest: number }> = {
  build: { caps: ["build", "integ"], ventures: ["akkalkot", "sukharogyam", "sukharogyam-app", "gurueducircle", "agnihotra", "homelai"], interest: 0 },
  ai: { caps: ["ai", "integ"], ventures: ["gurueducircle", "dataset", "sukharogyam-app"], interest: 1 },
  grow: { caps: ["grow"], ventures: ["akkalkot", "agnihotra", "sukharogyam"], interest: 3 },
  advise: { caps: ["advise"], ventures: ["gurueducircle", "sukharogyam-app", "dental"], interest: 4 },
};

export type AspectPageUi = {
  stats: [string, string][];
  offerings: string;
  capsEyebrow: string;
  capsTitle: string;
  capsAccent: string;
  workEyebrow: string;
  workTitle: string;
  workAccent: string;
  visit: string;
  stage: Record<"live" | "beta" | "studio", string>;
  methodEyebrow: string;
  methodTitle: string;
  methodAccent: string;
  methodLead: string;
  faqEyebrow: string;
  faqTitle: string;
  contactEyebrow: string;
  contactNav: string;
  next: string;
};

export const aspectPageUi: Record<Lang, AspectPageUi> = {
  en: {
    stats: [["10+", "years delivering"], ["3", "offices, one team"], ["0", "plugins, all hand-coded"]],
    offerings: "What we offer",
    capsEyebrow: "Everything in this discipline",
    capsTitle: "The full list,",
    capsAccent: "engineered in-house.",
    workEyebrow: "Built by us",
    workTitle: "Real work,",
    workAccent: "in real use.",
    visit: "Visit",
    stage: { live: "Live", beta: "Beta", studio: "In the studio" },
    methodEyebrow: "The Arqora method",
    methodTitle: "Five stages,",
    methodAccent: "no surprises.",
    methodLead: "The same clear path for a starter website and an enterprise platform.",
    faqEyebrow: "Questions, answered",
    faqTitle: "Before you ask",
    contactEyebrow: "Let's build together",
    contactNav: "Contact",
    next: "Next",
  },
  de: {
    stats: [["10+", "Jahre Erfahrung"], ["3", "Büros, ein Team"], ["0", "Plugins, alles handcodiert"]],
    offerings: "Unser Angebot",
    capsEyebrow: "Alles in dieser Disziplin",
    capsTitle: "Die ganze Liste,",
    capsAccent: "im eigenen Haus entwickelt.",
    workEyebrow: "Von uns gebaut",
    workTitle: "Echte Projekte,",
    workAccent: "im echten Einsatz.",
    visit: "Ansehen",
    stage: { live: "Live", beta: "Beta", studio: "Im Studio" },
    methodEyebrow: "Die Arqora-Methode",
    methodTitle: "Fünf Phasen,",
    methodAccent: "keine Überraschungen.",
    methodLead: "Derselbe klare Weg für eine Einstiegs-Website wie für eine Unternehmensplattform.",
    faqEyebrow: "Fragen & Antworten",
    faqTitle: "Bevor Sie fragen",
    contactEyebrow: "Gemeinsam bauen",
    contactNav: "Kontakt",
    next: "Weiter",
  },
};

export const aspectFaqs: Record<Lang, Record<Slug, Faq[]>> = {
  en: {
    build: [
      { q: "How much does a website cost with ArqoraTech?", a: "In India, a starter business website is ₹4,999 (domain name, hosting and other third-party charges are paid by the customer) and a premium motion website is ₹15,000 with the domain name included. Dynamic websites with a backend, admin panel, logins or payments are priced on a call." },
      { q: "How much does custom software, CRM or an app cost?", a: "Custom software, CRM, ERP, mobile apps and software customisation are quoted after a short call, because they depend on what you need. You get a clear written scope, milestones and price before any work starts." },
      { q: "Which technologies do you build with?", a: "Next.js, React and TypeScript for the web, Node.js and Python on the server, Flutter and React Native for mobile apps, PostgreSQL and cloud hosting. Everything is hand-coded, without WordPress or page-builder plugins." },
      { q: "Can you connect the software to tools I already use?", a: "Yes. We integrate payment gateways, WhatsApp, SMS and email, Tally, Zoho and QuickBooks, Google Sheets, single sign-on and any tool with an API, and migrate your existing data safely." },
      { q: "Who owns the code and the data?", a: "You do. Source code, data, domain and documentation are handed over to you. There is no lock-in, and we stay on for support and new features if you want us to." },
      { q: "Do you build apps that work offline?", a: "Yes. Progressive web apps and mobile apps can keep working on weak or no network and sync when the connection returns, which is ideal for field teams, pilgrims, clinics and schools." },
    ],
    ai: [
      { q: "What can an AI chatbot do for my business?", a: "It answers customer questions on WhatsApp and your website around the clock, books appointments, captures leads and hands over to your team when needed. It is trained on your own content, so answers stay accurate." },
      { q: "What is a RAG assistant?", a: "A RAG (retrieval-augmented generation) assistant answers from your own documents, such as manuals, policies, price lists or past cases, and shows where each answer came from. Your data stays private." },
      { q: "Which tools can you automate?", a: "WhatsApp, Gmail and Outlook, Google Sheets and Excel, CRMs, accounting tools, forms and any app with an API, using n8n and custom code with monitoring, so automations keep running reliably." },
      { q: "Is my data safe with AI?", a: "Yes. We choose models and hosting to match your privacy needs, keep sensitive data out of training, add guardrails and testing, and can run models in your own cloud when required." },
      { q: "How much does AI automation cost?", a: "AI projects are priced on a call, based on the tasks you want to automate. Many clients start with a fixed-scope AI sprint: two to three high-value workflows, built and live within about two weeks." },
    ],
    grow: [
      { q: "How long does SEO take to show results?", a: "Local SEO and Google Business Profile improvements often show within weeks; competitive keywords usually take three to six months. You get a monthly report with calls, direction requests, rankings and traffic." },
      { q: "Do you manage Google and Meta ads?", a: "Yes. We plan, run and optimise Google, Meta and YouTube campaigns around one goal, track every call and form, and move budget to what works. Ad spend is paid directly by you." },
      { q: "Can you help us get more Google reviews?", a: "Yes. Our review engine gives you QR posters and WhatsApp review links, a branded review page, replies to every review and alerts when something needs attention." },
      { q: "Do you create brands and logos?", a: "Yes: naming support, logo, colours, typography, tone of voice and brand guidelines, plus a website and photography that match." },
      { q: "Is SEO included in the websites you build?", a: "Yes. Every site we build is fast, mobile-first and comes with technical SEO, structured data, sitemap and Search Console setup. Ongoing SEO and content growth are available as a monthly service." },
    ],
    advise: [
      { q: "What do I get from a technology consultation?", a: "A written plan: the right architecture and technology stack, a phased roadmap, honest budget ranges and risks. You can use it with us or with any other team." },
      { q: "What is a software audit?", a: "An independent review of your code, hosting, security, performance and data, with risks ranked by cost to fix and a clear recommendation to keep, fix or replace each part." },
      { q: "What does a fractional CTO do?", a: "A senior technology leader, part-time: makes technology decisions, reviews vendors and hires, oversees delivery and reports to you every month, without the cost of a full-time CTO." },
      { q: "Is the first call really free?", a: "Yes. A ten-minute call on the phone, WhatsApp or video, with an engineer, not a salesperson, and a short written summary of the next step afterwards." },
      { q: "Do you advise on build versus buy?", a: "Yes. We compare off-the-shelf software, customisation and a custom build on cost, time, risk and long-term fit, and recommend the option that serves your business, even if it is not us." },
    ],
  },
  de: {
    build: [
      { q: "Was kostet eine Website bei ArqoraTech?", a: "In Indien kostet eine Einstiegs-Website ₹4.999 (Domain, Hosting und andere Drittkosten trägt der Kunde), eine hochwertige Motion-Website ₹15.000 inklusive Domain. Dynamische Websites mit Backend, Admin-Bereich, Logins oder Zahlungen werden im Gespräch kalkuliert." },
      { q: "Was kosten individuelle Software, CRM oder eine App?", a: "Individuelle Software, CRM, ERP, Mobile Apps und Software-Anpassungen werden nach einem kurzen Gespräch angeboten, da sie vom Bedarf abhängen. Sie erhalten vor Beginn einen klaren schriftlichen Umfang, Meilensteine und Preis." },
      { q: "Mit welchen Technologien entwickeln Sie?", a: "Next.js, React und TypeScript im Web, Node.js und Python auf dem Server, Flutter und React Native für Apps, PostgreSQL und Cloud-Hosting. Alles handcodiert, ohne WordPress oder Baukasten-Plugins." },
      { q: "Können Sie die Software mit meinen Werkzeugen verbinden?", a: "Ja. Wir integrieren Zahlungsanbieter, WhatsApp, SMS und E-Mail, Tally, Zoho und QuickBooks, Google Sheets, Single Sign-on und jedes Werkzeug mit API und migrieren Ihre Daten sicher." },
      { q: "Wem gehören Code und Daten?", a: "Ihnen. Quellcode, Daten, Domain und Dokumentation werden an Sie übergeben. Kein Lock-in, und wir bleiben gern für Support und neue Funktionen." },
      { q: "Bauen Sie Apps, die offline funktionieren?", a: "Ja. Progressive Web Apps und Mobile Apps funktionieren auch bei schwachem oder fehlendem Netz und synchronisieren, sobald die Verbindung zurück ist." },
    ],
    ai: [
      { q: "Was kann ein KI-Chatbot für mein Unternehmen tun?", a: "Er beantwortet Kundenfragen auf WhatsApp und Ihrer Website rund um die Uhr, bucht Termine, erfasst Leads und übergibt bei Bedarf an Ihr Team. Er wird mit Ihren eigenen Inhalten trainiert." },
      { q: "Was ist ein RAG-Assistent?", a: "Ein RAG-Assistent (Retrieval-Augmented Generation) antwortet aus Ihren eigenen Dokumenten wie Handbüchern, Richtlinien oder Preislisten und zeigt die Quelle jeder Antwort. Ihre Daten bleiben privat." },
      { q: "Welche Werkzeuge können Sie automatisieren?", a: "WhatsApp, Gmail und Outlook, Google Sheets und Excel, CRMs, Buchhaltung, Formulare und jede App mit API, mit n8n und eigenem Code samt Monitoring." },
      { q: "Sind meine Daten bei KI sicher?", a: "Ja. Wir wählen Modelle und Hosting passend zu Ihren Datenschutzanforderungen, halten sensible Daten aus dem Training heraus, testen mit Leitplanken und betreiben Modelle bei Bedarf in Ihrer eigenen Cloud." },
      { q: "Was kostet KI-Automatisierung?", a: "KI-Projekte werden im Gespräch kalkuliert. Viele Kunden starten mit einem KI-Sprint mit festem Umfang: zwei bis drei wertvolle Workflows, gebaut und live in etwa zwei Wochen." },
    ],
    grow: [
      { q: "Wie schnell wirkt SEO?", a: "Lokale SEO und das Google-Unternehmensprofil zeigen oft in Wochen Wirkung; umkämpfte Suchbegriffe brauchen meist drei bis sechs Monate. Sie erhalten monatlich einen Bericht zu Anrufen, Routen, Rankings und Besuchern." },
      { q: "Betreuen Sie Google- und Meta-Anzeigen?", a: "Ja. Wir planen, schalten und optimieren Kampagnen auf Google, Meta und YouTube mit einem klaren Ziel und messen jede Anfrage. Das Werbebudget zahlen Sie direkt." },
      { q: "Helfen Sie uns zu mehr Google-Bewertungen?", a: "Ja. Unser Bewertungssystem liefert QR-Poster, WhatsApp-Bewertungslinks, eine eigene Bewertungsseite, Antworten auf jede Bewertung und Hinweise, wenn etwas Aufmerksamkeit braucht." },
      { q: "Entwickeln Sie Marken und Logos?", a: "Ja: Namensfindung, Logo, Farben, Schrift, Tonalität und Markenrichtlinien, dazu passende Website und Fotografie." },
      { q: "Ist SEO in Ihren Websites enthalten?", a: "Ja. Jede Website ist schnell, mobile-first und hat technische SEO, strukturierte Daten, Sitemap und Search Console eingerichtet. Laufende SEO gibt es als Monatsservice." },
    ],
    advise: [
      { q: "Was bekomme ich aus einer IT-Beratung?", a: "Einen schriftlichen Plan: passende Architektur und Technologie, eine Roadmap in Phasen, ehrliche Budgetspannen und Risiken, umsetzbar mit uns oder jedem anderen Team." },
      { q: "Was ist ein Software-Audit?", a: "Eine unabhängige Prüfung von Code, Hosting, Sicherheit, Performance und Daten, mit Risiken nach Behebungsaufwand sortiert und einer klaren Empfehlung: behalten, reparieren oder ersetzen." },
      { q: "Was macht ein Fractional CTO?", a: "Eine erfahrene Technikführung in Teilzeit: trifft Technologieentscheidungen, prüft Dienstleister und Bewerber, beaufsichtigt die Umsetzung und berichtet monatlich, ohne die Kosten eines Vollzeit-CTO." },
      { q: "Ist das erste Gespräch wirklich kostenlos?", a: "Ja. Zehn Minuten per Telefon, WhatsApp oder Video mit einem Entwickler, nicht mit dem Vertrieb, und danach eine kurze schriftliche Zusammenfassung." },
      { q: "Beraten Sie zu Kaufen oder Bauen?", a: "Ja. Wir vergleichen Standardsoftware, Anpassung und Eigenentwicklung nach Kosten, Zeit, Risiko und Zukunftsfähigkeit und empfehlen, was Ihrem Unternehmen dient, auch wenn das nicht wir sind." },
    ],
  },
};
