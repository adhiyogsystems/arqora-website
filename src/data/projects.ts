import type { Lang } from "@/i18n/config";

export type Project = {
  slug: string;
  name: string;
  url?: string;
  /** Screenshot in /public, about 1350x615. */
  image?: string;
  category: string;
  summary: string;
  built: string[];
  stack: string[];
};

type Base = Pick<Project, "slug" | "name" | "url" | "image" | "stack">;
type Text = Pick<Project, "category" | "summary" | "built">;

const base: Base[] = [
  { slug: "ss-academy", name: "SS Academy", url: "https://www.ssaeducare.com", image: "/work/ssaeducare.jpg", stack: ["Next.js", "SEO", "WhatsApp enquiries"] },
  { slug: "akkalkot-yatra", name: "Akkalkot Yatra", url: "https://www.akkalkotyatra.com", image: "/work/akkalkot-yatra.jpg", stack: ["Next.js", "TypeScript", "Vercel"] },
  {
    slug: "sukh-arogyam",
    name: "Sukh-Arogyam",
    url: "https://www.sukharogyam.com",
    image: "/work/sukharogyam.jpg",
    stack: ["Next.js", "TypeScript", "Supabase", "Framer Motion", "Vercel"],
  },
  {
    slug: "sukh-arogyam-app",
    name: "Sukh-Arogyam App",
    url: "https://app.sukharogyam.com",
    image: "/work/sukharogyam-app.jpg",
    stack: ["Next.js", "TypeScript", "Supabase", "PWA", "Zustand", "Recharts", "Monorepo"],
  },
  { slug: "guru-educircle", name: "Guru EduCircle", url: "https://gurueducircle.in", image: "/work/gurueducircle.jpg", stack: ["Next.js", "AI assistant", "Vercel"] },
  { slug: "agnihotra-homa", name: "Agnihotra Homa", url: "https://agnihotrahoma.com", image: "/work/agnihotrahoma.jpg", stack: ["Next.js", "E-commerce", "Vercel"] },
];

const text: Record<Lang, Record<string, Text>> = {
  en: {
    "ss-academy": {
      category: "Education & coaching",
      summary:
        "The website of a Mumbai coaching institute, teaching since 2000, that prepares Std 6 and Std 9 students for the Dr. Homi Bhabha Young Scientist Exam, in the Ghatkopar classroom and in live online batches for students across India and overseas.",
      built: [
        "Admissions-focused website with enquiries sent straight to WhatsApp",
        "Exam guides for Std 6 and Std 9, syllabus, dates and registration",
        "Medal winners, faculty, photo and video gallery, and blog",
        "Local SEO for Homi Bhabha Exam coaching in Mumbai",
      ],
    },
    "akkalkot-yatra": {
      category: "Tourism & pilgrimage",
      summary:
        "A complete pilgrim guide for Akkalkot: rooms near the Swami Samarth temple, darshan and aarti timings, travel, places to visit and events. Available in English and Marathi.",
      built: [
        "Bilingual website (English and Marathi)",
        "Installable app (PWA) that works offline",
        "Stay listings with WhatsApp enquiries",
        "Full SEO: sitemap, structured data, fast loading",
      ],
    },
    "sukh-arogyam": {
      category: "Health & wellness · Website",
      summary:
        "The public home of a holistic well-being movement blending Ayurveda, Vedic wisdom and modern tools. Built around the Seven Petals framework, with a book series, a wisdom blog and corporate wellness programmes.",
      built: [
        "Content-rich brand website with a hero carousel",
        "Seven Petals and Marga framework explained visually",
        "Books, blog, testimonials and newsletter sign-up",
        "Corporate wellness section for businesses",
      ],
    },
    "sukh-arogyam-app": {
      category: "Health & wellness · Installable app",
      summary:
        "A dynamic, installable web app (PWA) where users take a 3-minute Petal Scan, see which area of life carries the most strain, and follow a personalised daily practice. Built as a monorepo that shares design and code with the website.",
      built: [
        "Petal Scan assessment with personalised results",
        "Daily sadhana and progress tracking",
        "Sign-in, user data and content on Supabase",
        "Installs on phones like a native app (PWA)",
        "Monorepo with shared UI, design tokens and types",
      ],
    },
    "guru-educircle": {
      category: "Education & careers",
      summary: "An exam and career guidance platform covering more than 52 exams, with free preparation guides and an AI assistant that answers students’ questions.",
      built: ["Guidance pages for 52+ exams", "Free guides and learning resources", "AI assistant for student questions", "Fast, SEO-ready pages"],
    },
    "agnihotra-homa": {
      category: "Wellness & e-commerce",
      summary: "The practice of Agnihotra explained simply, with exact sunrise and sunset timings for your location and a shop for authentic materials.",
      built: ["Clear guides to the Agnihotra practice", "Exact sun timings for the ritual", "Online shop for materials", "Fast, SEO-ready pages"],
    },
  },
  de: {
    "ss-academy": {
      category: "Bildung & Nachhilfe",
      summary:
        "Die Website eines Nachhilfeinstituts in Mumbai, das seit 2000 Schüler der 6. und 9. Klasse auf den Dr. Homi Bhabha Young Scientist Exam vorbereitet, im Klassenzimmer in Ghatkopar und in Live-Online-Kursen für Schüler in ganz Indien und im Ausland.",
      built: [
        "Website für Anmeldungen, Anfragen direkt per WhatsApp",
        "Prüfungsleitfäden für die 6. und 9. Klasse, Lehrplan, Termine und Anmeldung",
        "Medaillengewinner, Lehrkräfte, Foto- und Videogalerie sowie Blog",
        "Lokale SEO für Homi-Bhabha-Prüfungsvorbereitung in Mumbai",
      ],
    },
    "akkalkot-yatra": {
      category: "Tourismus & Pilgerreisen",
      summary:
        "Ein umfassender Pilgerführer für Akkalkot: Unterkünfte nahe dem Swami-Samarth-Tempel, Darshan- und Aarti-Zeiten, Anreise, Sehenswürdigkeiten und Veranstaltungen. Verfügbar auf Englisch und Marathi.",
      built: [
        "Zweisprachige Website (Englisch und Marathi)",
        "Installierbare App (PWA) mit Offline-Funktion",
        "Unterkunftsangebote mit WhatsApp-Anfragen",
        "Vollständige SEO: Sitemap, strukturierte Daten, schnelle Ladezeiten",
      ],
    },
    "sukh-arogyam": {
      category: "Gesundheit & Wohlbefinden · Website",
      summary:
        "Die Website einer ganzheitlichen Wellbeing-Bewegung, die Ayurveda, vedisches Wissen und moderne Methoden verbindet. Aufgebaut rund um das Modell der Sieben Blütenblätter, mit Buchreihe, Wissensblog und Programmen für betriebliche Gesundheit.",
      built: [
        "Inhaltsstarke Markenwebsite mit Bild-Karussell",
        "Sieben Blütenblätter und Marga-Modell visuell erklärt",
        "Bücher, Blog, Erfahrungsberichte und Newsletter",
        "Bereich für betriebliche Gesundheitsprogramme",
      ],
    },
    "sukh-arogyam-app": {
      category: "Gesundheit & Wohlbefinden · Installierbare App",
      summary:
        "Eine dynamische, installierbare Web-App (PWA): Nutzer machen einen 3-minütigen Petal Scan, sehen, welcher Lebensbereich am stärksten belastet ist, und folgen einer persönlichen täglichen Praxis. Als Monorepo gebaut, das Design und Code mit der Website teilt.",
      built: [
        "Petal-Scan-Analyse mit persönlichen Ergebnissen",
        "Tägliche Sadhana und Fortschrittsverfolgung",
        "Anmeldung, Nutzerdaten und Inhalte auf Supabase",
        "Installierbar wie eine native App (PWA)",
        "Monorepo mit gemeinsamer UI, Design-Tokens und Typen",
      ],
    },
    "guru-educircle": {
      category: "Bildung & Karriere",
      summary: "Eine Plattform für Prüfungs- und Karriereberatung zu über 52 Prüfungen, mit kostenlosen Vorbereitungsleitfäden und einem KI-Assistenten für Fragen von Schülern und Studierenden.",
      built: ["Beratungsseiten für über 52 Prüfungen", "Kostenlose Leitfäden und Lernmaterial", "KI-Assistent für Fragen", "Schnelle, SEO-fertige Seiten"],
    },
    "agnihotra-homa": {
      category: "Wellness & E-Commerce",
      summary: "Die Agnihotra-Praxis einfach erklärt, mit exakten Sonnenauf- und -untergangszeiten für Ihren Ort und einem Shop für authentische Materialien.",
      built: ["Verständliche Leitfäden zur Agnihotra-Praxis", "Exakte Sonnenzeiten für das Ritual", "Online-Shop für Materialien", "Schnelle, SEO-fertige Seiten"],
    },
  },
};

export const getProjects = (lang: Lang): Project[] => base.map((b) => ({ ...b, ...text[lang][b.slug] }));
