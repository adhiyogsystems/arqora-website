import Link from "next/link";

import { StudioForm, type StudioNiche } from "@/components/home/StudioForm";
import "./studio.css";
import { niches } from "@/demo/niches";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { deLabels } from "@/demo/design";

const order = ["clinic", "restaurant", "salon", "gym", "hotel", "school", "coaching", "bakery", "supermarket", "bookshop"];

const copy = {
  en: {
    eyebrow: "07 — BUILT IN-HOUSE",
    line1: "See your business,",
    accent: "before we build it.",
    lead: "Our own studio builds a personalised website preview for your business in seconds. Pick your industry, type your name, and open it.",
    form: {
      pick: "Your industry",
      name: "Business name",
      namePh: "e.g. Sharma Dental Care",
      city: "City",
      cityPh: "e.g. Pune",
      open: "Open my website",
      note: "A free sample in a new tab. Nothing is saved.",
      yours: "Preview for",
      chips: ["WhatsApp booking", "Google Maps", "Works offline", "Mobile-first"],
    },
    toolsTitle: "Also built by us, for our clients",
    tools: [
      { k: "10", t: "Website builder", d: "Ten industries, four design levels, your logo and colours. Build and preview your website in a minute.", href: "/website-builder", cta: "Open the builder" },
      { k: "★", t: "Review engine", d: "Counter QR poster, review page and WhatsApp requests that turn happy customers into 5-star reviews.", href: "/grow#reputation", cta: "Grow reviews" },
      { k: "AI", t: "AI-search ready", d: "Structured data, llms.txt and clean code so Google and AI assistants understand and recommend you.", href: "/ai", cta: "Explore AI" },
    ],
  },
  de: {
    eyebrow: "07 — EIGENE ENTWICKLUNG",
    line1: "Sehen Sie Ihr Unternehmen,",
    accent: "bevor wir bauen.",
    lead: "Unser eigenes Studio erstellt in Sekunden eine persönliche Website-Vorschau für Ihr Unternehmen. Branche wählen, Namen eingeben, öffnen.",
    form: {
      pick: "Ihre Branche",
      name: "Name des Unternehmens",
      namePh: "z. B. Praxis Dr. Weber",
      city: "Stadt",
      cityPh: "z. B. Kiel",
      open: "Meine Website öffnen",
      note: "Ein kostenloses Muster in neuem Tab. Nichts wird gespeichert.",
      yours: "Vorschau für",
      chips: ["WhatsApp-Buchung", "Google Maps", "Funktioniert offline", "Mobile-first"],
    },
    toolsTitle: "Ebenfalls von uns gebaut, für unsere Kunden",
    tools: [
      { k: "10", t: "Website-Baukasten", d: "Zehn Branchen, vier Design-Stufen, Ihr Logo und Ihre Farben. Website in einer Minute erstellen.", href: "/website-builder", cta: "Baukasten öffnen" },
      { k: "★", t: "Bewertungs-Engine", d: "QR-Poster, Bewertungsseite und WhatsApp-Anfragen, die zufriedene Kunden zu 5-Sterne-Bewertungen machen.", href: "/grow#reputation", cta: "Bewertungen steigern" },
      { k: "KI", t: "Bereit für KI-Suche", d: "Strukturierte Daten, llms.txt und sauberer Code, damit Google und KI-Assistenten Sie verstehen und empfehlen.", href: "/ai", cta: "KI entdecken" },
    ],
  },
};

export const studioLabel = { en: "Studio", de: "Studio" };

/** Section 07. Arqora's own products: a live website studio, plus the design library, review engine and AI readiness. */
export function Studio({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const list: StudioNiche[] = order
    .map((s) => niches.find((n) => n.slug === s))
    .filter((n): n is NonNullable<typeof n> => Boolean(n))
    .map((n) => ({ slug: n.slug, label: lang === "de" ? deLabels[n.slug] ?? n.label : n.label, icon: n.icon, sample: n.defaultName }));

  return (
    <section id="studio" data-theme="light" aria-labelledby="studio-title" className="panel st-section">
      <div className="st-wrap">
        <header className="st-head">
          <p className="st-eyebrow">{c.eyebrow}<i aria-hidden="true" /></p>
          <h2 id="studio-title" className="st-title"><span>{c.line1}</span> <em>{c.accent}</em></h2>
          <p className="st-lead">{c.lead}</p>
          {lang === "en" && <p className="st-free"><Link href="/free-website">Like your preview? Get your website free <span aria-hidden="true">→</span></Link> <small>Limited-time offer</small></p>}
        </header>
        <StudioForm niches={list} copy={c.form} />
        <div className="st-tools">
          <h3 className="st-toolsTitle">{c.toolsTitle}</h3>
          <ul>
            {c.tools.map((t) => (
              <li key={t.t}>
                <Link href={localePath(lang, t.href)} className="st-tool">
                  <span className="st-k">{t.k}</span>
                  <span className="st-tbody">
                    <strong>{t.t}</strong>
                    <span>{t.d}</span>
                    <em>{t.cta} →</em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
