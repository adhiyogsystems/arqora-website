import type { Lang } from "@/i18n/config";

/**
 * Home page questions. Shown collapsed in a quiet strip, fully in the page and in FAQPage structured data,
 * so Google and AI assistants can read every answer. Keep answers true to how you work.
 */
export const faqs: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: "What does ArqoraTech do?", a: "ArqoraTech (Arqora Technology Solutions) is a custom software, AI and digital growth company. We design and build websites, web apps, mobile apps, CRM, ERP and business software, AI chatbots and automation, and run SEO and digital marketing, with offices in India, Germany and the USA." },
    { q: "How much does a website cost?", a: "In India, a starter business website is ₹4,999 (domain name, hosting and other third-party charges are paid by the customer). A premium motion website is ₹15,000 with the domain name included. Dynamic websites with a backend, admin panel, logins or payments are priced on a call, based on what you need." },
    { q: "Do you make free websites?", a: "Yes, as a limited-time offer. We build a website for your business free; only a small hosting charge applies, and you buy your own domain name. See the free website offer at arqoratech.com/free-website." },
    { q: "How much does custom software, an app or AI cost?", a: "Custom software, mobile apps, AI solutions, integrations and software customisation are quoted separately after a short call. You get a clear written scope and price before any work begins." },
    { q: "How long does a project take?", a: "A starter website usually takes days to a couple of weeks, a motion website a few weeks. Apps, platforms and custom software depend on scope; you get a timeline with fixed milestones and weekly updates." },
    { q: "Do you use WordPress or plugins?", a: "No. We hand-code websites and software with modern frameworks such as Next.js, React and TypeScript. That makes them faster, more secure and easier to grow, with nothing breaking when a plugin updates." },
    { q: "Do you build CRM, ERP and business software?", a: "Yes. We build CRM, ERP, billing and inventory, HR and payroll, school and clinic management, customer portals and admin dashboards, shaped around how your business already works." },
    { q: "What AI services do you offer?", a: "AI chatbots for WhatsApp and websites, RAG assistants that answer from your own documents, AI agents and workflow automation, document AI and OCR, forecasting, and AI features added to your existing software." },
    { q: "Do you build mobile apps?", a: "Yes: Android and iOS apps, cross-platform apps with Flutter or React Native, and installable progressive web apps (PWA) that work even on weak networks." },
    { q: "Can you do SEO and digital marketing?", a: "Yes. Technical, local and content SEO, Google Business Profile, Google and Meta ads, social media, review management and analytics. Every site we build has SEO, structured data and fast loading built in." },
    { q: "Do you work with clients outside India?", a: "Yes. We have offices in India, Kiel (Germany) and San Carlos (USA), work online with clients anywhere, and plan calls around your time zone." },
    { q: "What is your process?", a: "Five stages: Discover (understand your goals), Architect (design the system and UI), Engineer (hand-coded sprints with weekly demos), Integrate (payments, WhatsApp, CRM, AI and launch) and Evolve (monitoring, SEO growth and new features)." },
    { q: "Who owns the code, data and domain?", a: "You do. Your code, data and domain are handed over to you, documented and secure. No lock-in." },
    { q: "Do you offer support after launch?", a: "Yes. We offer monitoring, maintenance, updates, analytics and SEO reports, and new features as you grow." },
    { q: "How many years of experience do you have?", a: "Our team has more than 10 years of experience delivering websites, apps and business software for companies, clinics, schools and institutions." },
    { q: "Can I see my business as a website before I decide?", a: "Yes. Our in-house studio builds a free personalised website preview for ten business types, from clinics and restaurants to schools and hotels. Try it on our home page." },
    { q: "Will you sign an NDA?", a: "Yes. We are happy to sign a non-disclosure agreement before you share project details." },
    { q: "Do you work with small businesses and startups?", a: "Yes, from a single shop or clinic to startups, institutions and growing companies, at every budget with the same quality standard." },
    { q: "How do I start a project?", a: "Send an enquiry through the form on our home page, message us on WhatsApp at +91 79720 91210, or email adhiyogsystems@gmail.com. An engineer replies within one working day." },
  ],
  de: [
    { q: "Was macht ArqoraTech?", a: "ArqoraTech (Arqora Technology Solutions) ist ein Unternehmen für individuelle Software, KI und digitales Wachstum. Wir gestalten und entwickeln Websites, Web-Apps, Mobile Apps, CRM, ERP und Unternehmenssoftware, KI-Chatbots und Automatisierung, und betreuen SEO und digitales Marketing, mit Büros in Indien, Deutschland und den USA." },
    { q: "Was kostet eine Website?", a: "In Indien kostet eine Einstiegs-Website ₹4.999 (Domain, Hosting und andere Drittkosten trägt der Kunde). Eine hochwertige Motion-Website kostet ₹15.000 inklusive Domain. Dynamische Websites mit Backend, Admin-Bereich, Logins oder Zahlungen werden im Gespräch kalkuliert." },
    { q: "Was kosten individuelle Software, Apps oder KI?", a: "Individuelle Software, Mobile Apps, KI-Lösungen, Integrationen und Software-Anpassungen werden nach einem kurzen Gespräch separat angeboten. Sie erhalten vor Projektbeginn einen klaren schriftlichen Umfang und Preis." },
    { q: "Wie lange dauert ein Projekt?", a: "Eine Einstiegs-Website dauert meist Tage bis zwei Wochen, eine Motion-Website einige Wochen. Apps, Plattformen und individuelle Software hängen vom Umfang ab; Sie erhalten einen Zeitplan mit festen Meilensteinen und wöchentlichen Updates." },
    { q: "Nutzen Sie WordPress oder Plugins?", a: "Nein. Wir programmieren Websites und Software von Hand mit modernen Frameworks wie Next.js, React und TypeScript. Das macht sie schneller, sicherer und leichter erweiterbar, und nichts bricht bei einem Plugin-Update." },
    { q: "Entwickeln Sie CRM, ERP und Unternehmenssoftware?", a: "Ja. Wir entwickeln CRM, ERP, Rechnungs- und Lagerverwaltung, Personal und Lohn, Schul- und Praxisverwaltung, Kundenportale und Admin-Dashboards, passend zu Ihren Abläufen." },
    { q: "Welche KI-Leistungen bieten Sie an?", a: "KI-Chatbots für WhatsApp und Websites, RAG-Assistenten, die aus Ihren eigenen Dokumenten antworten, KI-Agenten und Workflow-Automatisierung, Dokumenten-KI und OCR, Prognosen sowie KI-Funktionen für bestehende Software." },
    { q: "Entwickeln Sie Mobile Apps?", a: "Ja: Android- und iOS-Apps, plattformübergreifende Apps mit Flutter oder React Native und installierbare Progressive Web Apps (PWA), die auch bei schwachem Netz funktionieren." },
    { q: "Machen Sie SEO und digitales Marketing?", a: "Ja. Technische, lokale und Content-SEO, Google-Unternehmensprofil, Google- und Meta-Anzeigen, Social Media, Bewertungsmanagement und Analysen. Jede Website, die wir bauen, hat SEO, strukturierte Daten und schnelle Ladezeiten eingebaut." },
    { q: "Arbeiten Sie mit Kunden außerhalb Indiens?", a: "Ja. Wir haben Büros in Indien, Kiel (Deutschland) und San Carlos (USA), arbeiten online mit Kunden überall und planen Termine nach Ihrer Zeitzone." },
    { q: "Wie läuft ein Projekt ab?", a: "In fünf Phasen: Verstehen (Ziele klären), Entwerfen (System und Oberfläche gestalten), Entwickeln (handcodierte Sprints mit wöchentlichen Demos), Integrieren (Zahlungen, WhatsApp, CRM, KI und Start) und Weiterentwickeln (Monitoring, SEO-Wachstum und neue Funktionen)." },
    { q: "Wem gehören Code, Daten und Domain?", a: "Ihnen. Code, Daten und Domain werden an Sie übergeben, dokumentiert und sicher. Kein Lock-in." },
    { q: "Bieten Sie Support nach dem Start?", a: "Ja. Wir bieten Monitoring, Wartung, Updates, Analyse- und SEO-Berichte und neue Funktionen, wenn Sie wachsen." },
    { q: "Wie viel Erfahrung haben Sie?", a: "Unser Team hat über 10 Jahre Erfahrung mit Websites, Apps und Unternehmenssoftware für Firmen, Praxen, Schulen und Institutionen." },
    { q: "Kann ich mein Unternehmen vorab als Website sehen?", a: "Ja. Unser eigenes Studio erstellt eine kostenlose, persönliche Website-Vorschau für zehn Branchen, von Praxen und Restaurants bis zu Schulen und Hotels. Probieren Sie es auf unserer Startseite." },
    { q: "Unterzeichnen Sie eine Geheimhaltungsvereinbarung (NDA)?", a: "Ja. Wir unterzeichnen gern eine NDA, bevor Sie Projektdetails teilen." },
    { q: "Arbeiten Sie mit kleinen Unternehmen und Start-ups?", a: "Ja, vom einzelnen Laden oder der Praxis bis zu Start-ups, Institutionen und wachsenden Unternehmen, bei jedem Budget mit demselben Qualitätsanspruch." },
    { q: "Wie starte ich ein Projekt?", a: "Senden Sie eine Anfrage über das Formular auf unserer Startseite, schreiben Sie uns auf WhatsApp unter +91 79720 91210 oder per E-Mail an adhiyogsystems@gmail.com. Ein Entwickler antwortet innerhalb eines Werktags." },
  ],
};
