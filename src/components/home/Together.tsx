import "./together.css";
import Link from "next/link";
import { TogetherForm, type Offer, type Office, type TogetherCopy } from "@/components/home/TogetherForm";
import type { Lang } from "@/i18n/config";
import { dict } from "@/i18n/dict";
import { site, whatsappLink } from "@/lib/site";

type Copy = { eyebrow: string; line1: string; accent: string; lead: string; offers: Offer[]; offices: Office[]; ui: TogetherCopy; finalA: string; finalB: string; finalText: string; finalCta: string };

const copy: Record<Lang, Copy> = {
  en: {
    eyebrow: "08 — LET'S BUILD TOGETHER",
    line1: "Let's build",
    accent: "something extraordinary.",
    lead: "Start with a clear package or tell us about something bigger. Every enquiry reaches a real engineer, usually within a day.",
    offers: [
      { key: "starter", name: "Starter website", price: "₹4,999", note: "Domain name, hosting and other third-party charges are paid by the customer.", text: "A fast, beautiful business website that gets you found and contacted.", points: ["Mobile-first design", "WhatsApp & Google Maps", "Basic SEO setup", "Hand-coded, fast loading"], cta: "Start with this" },
      { key: "motion", name: "Motion website", price: "₹15,000", note: "Domain name included.", text: "A premium animated website that makes your brand unforgettable.", points: ["Signature motion design", "Domain name included", "SEO & speed built in", "Brand-first visuals"], badge: "Signature", cta: "Choose motion" },
      { key: "dynamic", name: "Dynamic website & platform", price: "Pricing on call", text: "Backend, admin panel, logins, payments and integrations, shaped around how your business works.", points: ["Admin dashboard", "Logins & databases", "Payments & integrations", "Built to scale"], cta: "Book a call" },
    ],
    offices: [
      { key: "in", city: "India", country: "Asia", role: "Headquarters", tz: "Asia/Kolkata" },
      { key: "de", city: "Kiel", country: "Germany", role: "Europe", tz: "Europe/Berlin" },
      { key: "us", city: "San Carlos", country: "USA", role: "Americas", tz: "America/Los_Angeles" },
    ],
    ui: {
      offersFoot: "Prices for India. Custom software, AI, mobile apps, integrations and software customisation are quoted separately on a call, based on what you need.",
      formTitle: "Tell us what you're building",
      formText: "A few lines are enough. We reply with clear next steps, not a sales script.",
      f: { name: "Your name", business: "Business", contact: "Email or WhatsApp number", contactPh: "you@company.com or +91 …", interest: "Interested in", budget: "Budget (optional)", message: "Your project", messagePh: "What do you want to build, and by when?", send: "Send enquiry", sending: "Sending…", required: "* Required. We never share your details." },
      interests: ["Custom software / CRM / ERP", "AI & automation", "Mobile app", "Digital marketing & SEO", "Technology consulting", "Something else"],
      budgets: ["Under ₹25,000", "₹25,000 – ₹1 lakh", "₹1 – 5 lakh", "₹5 lakh +", "Not sure yet"],
      ok: "Thank you. Your enquiry is with us.",
      okText: "An engineer will reply within one working day. For anything urgent, message us on WhatsApp.",
      fallback: "We opened WhatsApp / email with your message filled in. Please press send there so it reaches us.",
      error: "Please add your name, a way to reach you and a few words about your project.",
      directTitle: "Prefer to talk directly?",
      whatsapp: "WhatsApp us",
      call: "Call",
      email: "Email",
      officesTitle: "Three offices, one team",
      open: "Working now",
      closed: "After hours",
    },
    finalA: "Let's architect",
    finalB: "your next system.",
    finalText: "Intelligence, architected. From India, Germany and the USA.",
    finalCta: "Start the conversation",
  },
  de: {
    eyebrow: "08 — LASSEN SIE UNS GEMEINSAM BAUEN",
    line1: "Lassen Sie uns",
    accent: "Außergewöhnliches bauen.",
    lead: "Starten Sie mit einem klaren Paket oder erzählen Sie uns von etwas Größerem. Jede Anfrage erreicht einen echten Entwickler, meist innerhalb eines Tages.",
    offers: [
      { key: "starter", name: "Einstiegs-Website", price: "₹4.999", note: "Domain, Hosting und andere Drittkosten trägt der Kunde.", text: "Eine schnelle, schöne Unternehmenswebsite, über die man Sie findet und kontaktiert.", points: ["Mobile-first-Design", "WhatsApp & Google Maps", "SEO-Grundeinrichtung", "Handcodiert, schnell"], cta: "Damit starten" },
      { key: "motion", name: "Motion-Website", price: "₹15.000", note: "Domain inklusive.", text: "Eine hochwertige animierte Website, die Ihre Marke unvergesslich macht.", points: ["Signature-Motion-Design", "Domain inklusive", "SEO & Tempo inklusive", "Markenorientierte Gestaltung"], badge: "Signature", cta: "Motion wählen" },
      { key: "dynamic", name: "Dynamische Website & Plattform", price: "Preis im Gespräch", text: "Backend, Admin-Bereich, Logins, Zahlungen und Integrationen, passend zu Ihren Abläufen.", points: ["Admin-Dashboard", "Logins & Datenbanken", "Zahlungen & Integrationen", "Skalierbar gebaut"], cta: "Gespräch buchen" },
    ],
    offices: [
      { key: "in", city: "Indien", country: "Asien", role: "Hauptsitz", tz: "Asia/Kolkata" },
      { key: "de", city: "Kiel", country: "Deutschland", role: "Europa", tz: "Europe/Berlin" },
      { key: "us", city: "San Carlos", country: "USA", role: "Amerika", tz: "America/Los_Angeles" },
    ],
    ui: {
      offersFoot: "Preise für Indien. Individuelle Software, KI, Apps, Integrationen und Software-Anpassungen werden separat im Gespräch kalkuliert, je nach Bedarf.",
      formTitle: "Erzählen Sie uns, was Sie bauen",
      formText: "Ein paar Zeilen genügen. Wir antworten mit klaren nächsten Schritten, nicht mit einem Verkaufsskript.",
      f: { name: "Ihr Name", business: "Unternehmen", contact: "E-Mail oder WhatsApp-Nummer", contactPh: "sie@firma.de oder +49 …", interest: "Interesse an", budget: "Budget (optional)", message: "Ihr Projekt", messagePh: "Was möchten Sie bauen, und bis wann?", send: "Anfrage senden", sending: "Wird gesendet…", required: "* Pflichtfelder. Wir geben Ihre Daten nie weiter." },
      interests: ["Individuelle Software / CRM / ERP", "KI & Automatisierung", "Mobile App", "Digitales Marketing & SEO", "Technologieberatung", "Etwas anderes"],
      budgets: ["Unter 1.000 €", "1.000 – 5.000 €", "5.000 – 25.000 €", "25.000 € +", "Noch unklar"],
      ok: "Vielen Dank. Ihre Anfrage ist bei uns.",
      okText: "Ein Entwickler antwortet innerhalb eines Werktags. Für Dringendes schreiben Sie uns auf WhatsApp.",
      fallback: "Wir haben WhatsApp bzw. E-Mail mit Ihrer Nachricht geöffnet. Bitte dort auf Senden tippen, damit sie uns erreicht.",
      error: "Bitte geben Sie Ihren Namen, eine Kontaktmöglichkeit und ein paar Worte zum Projekt an.",
      directTitle: "Lieber direkt sprechen?",
      whatsapp: "WhatsApp",
      call: "Anrufen",
      email: "E-Mail",
      officesTitle: "Drei Büros, ein Team",
      open: "Jetzt erreichbar",
      closed: "Außerhalb der Zeiten",
    },
    finalA: "Lassen Sie uns",
    finalB: "Ihr nächstes System entwerfen.",
    finalText: "Intelligence, architected. Aus Indien, Deutschland und den USA.",
    finalCta: "Gespräch beginnen",
  },
};

export const togetherLabel = { en: "Let's talk", de: "Kontakt" };

/** Section 08. Ways to work together, a contact form that emails the team, three live office clocks, and the final call to action. */
/** interest: index into the interest list, or an offer key ("starter", "motion", "dynamic"). */
export function Together({ lang, eyebrow, interest, message, hideOffers, title }: { lang: Lang; eyebrow?: string; interest?: number | string; message?: string; hideOffers?: boolean; title?: [string, string] }) {
  const c = copy[lang];
  const wa = whatsappLink(dict[lang].cta.waMessage);
  return (
    <section id="together" data-theme="dark" aria-labelledby="together-title" className="panel tg-section">
      <div className="tg-wrap">
        <header className="tg-head">
          <p className="tg-eyebrow">{eyebrow ?? c.eyebrow}</p>
          <h2 id="together-title" className="tg-title"><span>{title?.[0] ?? c.line1}</span> <em>{title?.[1] ?? c.accent}</em></h2>
          <p className="tg-lead">{c.lead}</p>
        </header>
        {lang === "en" && !hideOffers && (
          <Link href="/free-website" className="tg-free">
            <span className="tg-freeTag">Limited-time offer</span>
            <strong>Free website for your business</strong>
            <span>₹0 to build · fast delivery · no hidden charges · small hosting charge applies</span>
            <em>Claim it →</em>
          </Link>
        )}
        {lang === "en" && !hideOffers && (
          <p className="tg-life"><Link href="/lifetime-hosting"><span className="tg-freeTag">First 100 bookings</span> Lifetime hosting: pay once ₹6,999, no monthly bills <span aria-hidden="true">→</span></Link></p>
        )}
        <TogetherForm offers={c.offers} offices={c.offices} copy={c.ui} lang={lang} whatsapp={wa} phone={site.phone} email={site.email} hideOffers={hideOffers} initialMessage={message} initialInterest={typeof interest === "number" ? c.ui.interests[interest] : (c.offers.find((o) => o.key === interest)?.name ?? "")} />
      </div>

      <div className="tg-final">
        <svg className="tg-arches" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <defs>
            <linearGradient id="tg-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0cc" /><stop offset=".5" stopColor="#f0b55e" /><stop offset="1" stopColor="#b8782a" /></linearGradient>
          </defs>
          {[400, 320, 250].map((r, i) => (
            <path key={r} d={`M${600 - r} 640V${640 - r * 0.5}A${r} ${r} 0 0 1 ${600 + r} ${640 - r * 0.5}V640`} fill="none" stroke="url(#tg-gold)" strokeWidth={i === 0 ? 1.6 : 1.2} strokeOpacity={0.75 - i * 0.15} />
          ))}
          <line x1="0" y1="639" x2="1200" y2="639" stroke="url(#tg-gold)" strokeOpacity=".6" />
        </svg>
        <div className="tg-finalIn">
          <p className="tg-finalTitle"><span>{c.finalA}</span> <em>{c.finalB}</em></p>
          <p className="tg-finalText">{c.finalText}</p>
          <a href="#enquiry" className="tg-finalCta">{c.finalCta}</a>
        </div>
      </div>
    </section>
  );
}
