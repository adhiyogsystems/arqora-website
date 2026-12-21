/* eslint-disable @next/next/no-img-element -- photos come from Unsplash's image CDN, sized via URL parameters */
import "@/components/aspect/aspect.css";
import "@/components/builder/builder.css";
import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Builder, type BuilderCopy, type BuilderNiche } from "@/components/builder/Builder";
import { ScrollProgress } from "@/components/motion";
import { deLabels, tiers } from "@/demo/design";
import { img, kits, looks } from "@/demo/looks";
import { getNiche, niches, type Niche } from "@/demo/niches";
import type { Lang } from "@/i18n/config";
import { localePath, pageMetadata } from "@/i18n/config";
import { site, siteUrl, orgRef, siteUpdated, siteUpdatedLabel, webPageLd } from "@/lib/site";
import { nicheText, priceRows } from "@/data/nicheSeo";

const order = ["clinic", "restaurant", "salon", "gym", "hotel", "school", "coaching", "bakery", "supermarket", "bookshop"];
const ordered = order.map((s) => getNiche(s)).filter((n): n is Niche => Boolean(n));
const label = (n: Niche, lang: Lang) => (lang === "de" ? deLabels[n.slug] ?? n.label : n.label);

/* ============================== copy ============================== */

const builderCopy: Record<Lang, BuilderCopy> = {
  en: {
    steps: ["Your industry", "Choose a design", "Your business", "Your brand"],
    stepHints: [
      "Ten designs shaped around how each kind of business wins customers.",
      "Four levels, from a clean starter site to your exact brand.",
      "Type your details and watch the website change.",
      "Add your logo and pick the colours that feel like you.",
    ],
    name: "Business name",
    namePh: "e.g. Sharma Dental Care",
    city: "City",
    cityPh: "e.g. Pune",
    phone: "WhatsApp number (optional)",
    phonePh: "Bookings go here",
    logo: "Logo link (optional)",
    logoPh: "https://… link to your logo image",
    logoNote: "Paste a link to a PNG, JPG or SVG. Google Drive links work when shared with anyone.",
    logoBad: "We couldn't load that image. Try a direct image link (it should end in .png, .jpg or .svg).",
    palette: "Colour combination",
    industryColours: "Industry colours",
    bg: "Background",
    accent: "Brand colour",
    font: "Font style",
    serif: "Elegant serif",
    sans: "Modern sans",
    layout: "Layout",
    preview: "Live preview",
    phoneView: "Phone view",
    desktopView: "Desktop view",
    open: "Open full preview",
    copy: "Copy link",
    copied: "Copied",
    share: "Share",
    shareText: "Look at this website design:",
    loading: "Building your website…",
    seePreview: "See your website",
    get: {
      eyebrow: "Get this website",
      title: ["Like what you see?", "We'll make it live."],
      text: "Send us your design. An engineer calls you within one working day, puts in your real photos, prices and timings, and takes it live, usually within a week.",
      summary: "Your design",
      name: "Your name",
      contact: "Phone / WhatsApp",
      contactPh: "We'll call you on this",
      email: "Email (optional)",
      note: "Anything else? (optional)",
      notePh: "Pages you need, photos, a website you like…",
      send: "Get this website",
      sending: "Sending…",
      required: "Required",
      done: "Thank you, it's with us.",
      doneText: "We've received your design and will call you within one working day. Prefer WhatsApp? Message us now.",
      fail: "Sending didn't work just now. Please send it on",
      whatsapp: "WhatsApp",
      privacy: "We only use your details to reply to you. No spam, ever.",
    },
  },
  de: {
    steps: ["Ihre Branche", "Design wählen", "Ihr Unternehmen", "Ihre Marke"],
    stepHints: [
      "Zehn Designs, abgestimmt darauf, wie jede Branche Kunden gewinnt.",
      "Vier Stufen, von der klaren Starter-Website bis zu exakt Ihrer Marke.",
      "Geben Sie Ihre Daten ein und sehen Sie, wie sich die Website ändert.",
      "Logo hinzufügen und Farben wählen, die zu Ihnen passen.",
    ],
    name: "Name des Unternehmens",
    namePh: "z. B. Praxis Dr. Weber",
    city: "Stadt",
    cityPh: "z. B. Kiel",
    phone: "WhatsApp-Nummer (optional)",
    phonePh: "Hierhin gehen Buchungen",
    logo: "Logo-Link (optional)",
    logoPh: "https://… Link zu Ihrem Logo",
    logoNote: "Link zu einer PNG-, JPG- oder SVG-Datei. Google-Drive-Links funktionieren, wenn sie für alle freigegeben sind.",
    logoBad: "Das Bild konnte nicht geladen werden. Bitte einen direkten Bildlink verwenden (.png, .jpg oder .svg).",
    palette: "Farbkombination",
    industryColours: "Branchenfarben",
    bg: "Hintergrund",
    accent: "Markenfarbe",
    font: "Schriftstil",
    serif: "Elegante Serife",
    sans: "Moderne Grotesk",
    layout: "Layout",
    preview: "Live-Vorschau",
    phoneView: "Handy-Ansicht",
    desktopView: "Desktop-Ansicht",
    open: "Vollständige Vorschau",
    copy: "Link kopieren",
    copied: "Kopiert",
    share: "Teilen",
    shareText: "Schau dir dieses Website-Design an:",
    loading: "Ihre Website wird gebaut…",
    seePreview: "Ihre Website ansehen",
    get: {
      eyebrow: "Diese Website anfragen",
      title: ["Gefällt es Ihnen?", "Wir bringen es live."],
      text: "Senden Sie uns Ihr Design. Ein Entwickler meldet sich innerhalb eines Werktags, setzt Ihre echten Fotos, Preise und Zeiten ein und bringt die Website live, meist innerhalb einer Woche.",
      summary: "Ihr Design",
      name: "Ihr Name",
      contact: "Telefon / WhatsApp",
      contactPh: "Wir rufen Sie hier an",
      email: "E-Mail (optional)",
      note: "Noch etwas? (optional)",
      notePh: "Benötigte Seiten, Fotos, eine Website, die Ihnen gefällt…",
      send: "Diese Website anfragen",
      sending: "Wird gesendet…",
      required: "Pflichtfeld",
      done: "Vielen Dank, Ihre Anfrage ist da.",
      doneText: "Wir haben Ihr Design erhalten und melden uns innerhalb eines Werktags. Lieber WhatsApp? Schreiben Sie uns jetzt.",
      fail: "Das Senden hat gerade nicht geklappt. Bitte senden Sie es per",
      whatsapp: "WhatsApp",
      privacy: "Wir nutzen Ihre Angaben nur, um Ihnen zu antworten. Kein Spam.",
    },
  },
};

const page = {
  en: {
    crumb: "Website builder",
    start: "Start building, free",
    home: "Home",
    title: { absolute: "Website Builder: Free Preview in 1 Minute | ArqoraTech" },
    description:
      "Preview your website free in one minute: clinic, restaurant, salon, gym, hotel, school or shop. Add your logo and colours. We build it for you from ₹4,999.",
    eyebrow: "Website builder",
    h1: ["Build your business website", "in one minute."],
    intro: "Pick your industry and a design, type your name, add your logo and colours. Your website appears live. The preview is free; you pay only when we build it for you, usually within a week.",
    stats: [["10", "industries"], ["4", "design levels"], ["₹4,999", "starting price"]],
    builderEyebrow: "Try it now",
    builderTitle: ["Your website,", "live as you type."],
    tiersEyebrow: "Design levels",
    tiersTitle: ["Four ways to look", "exactly right."],
    tiersLead: "Every level is mobile-first, fast, and sends bookings or orders straight to your WhatsApp.",
    tierCta: "Try this design",
    industriesEyebrow: "Industries",
    industriesTitle: ["Made for", "your kind of business."],
    industriesLead: "Each design is built around what brings customers to that business: bookings, orders, admissions or enquiries.",
    open: "Build this website",
    from: "from",
    stepsEyebrow: "How it works",
    stepsTitle: ["From preview", "to live website."],
    steps: [
      ["Build your preview", "Choose industry, design, colours and logo. It takes about a minute."],
      ["Send it to us", "Tap “Get this website”. An engineer calls you within one working day."],
      ["We make it real", "Your photos, prices, timings, WhatsApp, Google Maps and domain."],
      ["Go live", "Usually within a week. We stay on for updates and support."],
    ],
    faqEyebrow: "Questions, answered",
    faqTitle: "Before you start",
    faqs: [
      ["Is the website builder free?", "Yes. Building and sharing a preview is free and needs no sign-up. You only pay when you want us to make the website live with your real details."],
      ["How much does the finished website cost?", "Simple websites start at ₹4,999 (domain, hosting and other third-party charges are paid by you). Motion websites are ₹15,000 with the domain name included. Signature and Custom designs, and websites with a backend, are quoted on a short call."],
      ["Can I use my own logo and brand colours?", "Yes. Paste a link to your logo and it appears in the header, and as the centrepiece in Signature designs. Simple and Motion offer ready colour combinations; Custom lets you choose your exact background and brand colours and the font style."],
      ["Do I need to manage the website myself?", "No. We set it up, connect your WhatsApp, Google Maps and domain, and handle updates for you. You just send us the changes."],
      ["How long until my website is live?", "Usually within a week once we have your photos and details. Simple websites can be ready in two to three days."],
      ["Is the preview my final website?", "The preview uses sample photos, prices and reviews. The finished site has your real content, more pages if you need them, and is set up so Google can find you."],
    ] as [string, string][],
    other: "Other industries",
    includesEyebrow: "Included",
    priceEyebrow: "Price",
    priceTitle: (x: string) => [`How much does a ${x}`, "website cost?"] as [string, string],
    priceHead: ["Design level", "Price", "What you get"],
    running: "Yearly running costs: domain ₹500 – ₹1,500, hosting ₹0 – ₹6,000 (fast static sites cost almost nothing), SSL free. Prices as of December 2026; 18% GST applies where required.",
    addOnsTitle: (x: string) => `Often added to ${x} websites`,
    addOnsNote: "Quoted on a call, so you only pay for what you use.",
    priceCta: "See full pricing",
  },
  de: {
    crumb: "Website-Baukasten",
    start: "Kostenlos starten",
    home: "Startseite",
    title: { absolute: "Website-Baukasten: kostenlose Vorschau | ArqoraTech" },
    description:
      "Kostenlose Website-Vorschau in einer Minute für Praxis, Restaurant, Salon, Studio, Hotel, Schule oder Laden. Mit Ihrem Logo und Ihren Farben. Wir bauen sie.",
    eyebrow: "Website-Baukasten",
    h1: ["Ihre Unternehmenswebsite", "in einer Minute."],
    intro: "Branche und Design wählen, Namen eingeben, Logo und Farben hinzufügen. Ihre Website erscheint live. Die Vorschau ist kostenlos; Sie zahlen erst, wenn wir sie bauen, meist innerhalb einer Woche.",
    stats: [["10", "Branchen"], ["4", "Design-Stufen"], ["1 Min.", "bis zur Vorschau"]],
    builderEyebrow: "Jetzt ausprobieren",
    builderTitle: ["Ihre Website,", "live beim Tippen."],
    tiersEyebrow: "Design-Stufen",
    tiersTitle: ["Vier Wege,", "genau richtig auszusehen."],
    tiersLead: "Jede Stufe ist mobil optimiert, schnell und sendet Buchungen oder Bestellungen direkt auf Ihr WhatsApp. Preise für Indien; für Deutschland erstellen wir ein Angebot.",
    tierCta: "Dieses Design testen",
    industriesEyebrow: "Branchen",
    industriesTitle: ["Gemacht für", "Ihre Branche."],
    industriesLead: "Jedes Design ist auf das ausgerichtet, was Kunden bringt: Buchungen, Bestellungen, Anmeldungen oder Anfragen.",
    open: "Diese Website bauen",
    from: "ab",
    stepsEyebrow: "So funktioniert es",
    stepsTitle: ["Von der Vorschau", "zur fertigen Website."],
    steps: [
      ["Vorschau erstellen", "Branche, Design, Farben und Logo wählen. Dauert etwa eine Minute."],
      ["An uns senden", "Auf „Diese Website anfragen“ tippen. Ein Entwickler meldet sich innerhalb eines Werktags."],
      ["Wir machen sie echt", "Ihre Fotos, Preise, Zeiten, WhatsApp, Google Maps und Domain."],
      ["Live gehen", "Meist innerhalb einer Woche. Wir bleiben für Updates und Support an Ihrer Seite."],
    ],
    faqEyebrow: "Fragen und Antworten",
    faqTitle: "Bevor Sie starten",
    faqs: [
      ["Ist der Website-Baukasten kostenlos?", "Ja. Eine Vorschau zu erstellen und zu teilen ist kostenlos und ohne Anmeldung. Sie zahlen erst, wenn wir die Website mit Ihren echten Daten live bringen."],
      ["Was kostet die fertige Website?", "In Indien beginnen einfache Websites bei ₹4,999, Motion-Websites kosten ₹15,000 inklusive Domain. Signature- und Custom-Designs sowie Projekte in Deutschland erhalten ein individuelles Angebot nach einem kurzen Gespräch."],
      ["Kann ich mein eigenes Logo und meine Markenfarben verwenden?", "Ja. Fügen Sie den Link zu Ihrem Logo ein; es erscheint in der Kopfzeile und bei Signature-Designs im Mittelpunkt. Custom erlaubt exakt Ihre Hintergrund- und Markenfarbe sowie den Schriftstil."],
      ["Muss ich die Website selbst pflegen?", "Nein. Wir richten alles ein, verbinden WhatsApp, Google Maps und Domain und übernehmen Updates. Sie senden uns nur die Änderungen."],
      ["Wie schnell ist meine Website live?", "Meist innerhalb einer Woche, sobald Fotos und Angaben vorliegen."],
      ["Ist die Vorschau schon meine fertige Website?", "Die Vorschau nutzt Beispielfotos, -preise und -bewertungen (auf Englisch). Die fertige Website enthält Ihre echten Inhalte in Ihrer Sprache und ist für Google optimiert."],
    ] as [string, string][],
    other: "Weitere Branchen",
    includesEyebrow: "Enthalten",
    priceEyebrow: "Preis",
    priceTitle: (x: string) => ["Was kostet eine", `${x}-Website?`] as [string, string],
    priceHead: ["Design-Stufe", "Preis", "Was Sie bekommen"],
    running: "Preise für Indien, Stand Dezember 2026. Laufende Kosten: Domain ca. ₹500 – ₹1,500 pro Jahr, Hosting ₹0 – ₹6,000, SSL kostenlos. Für Deutschland erstellen wir ein Angebot.",
    addOnsTitle: (x: string) => `Häufige Erweiterungen der ${x}-Website`,
    addOnsNote: "Angebot nach einem kurzen Gespräch, Sie zahlen nur, was Sie nutzen.",
    priceCta: "Alle Preise ansehen",
  },
};

/* ============================== niche copy ============================== */

const nicheSeo = (n: Niche, lang: Lang) => {
  const l = label(n, lang);
  if (lang === "de") {
    return {
      title: { absolute: `Website für ${l} | ArqoraTech` },
      description: `Kostenlose Vorschau Ihrer Website für ${l}: ${n.feature.type === "order" ? "Bestellungen" : n.feature.type === "enquiry" ? "Anfragen" : "Buchungen"} per WhatsApp, Google Maps, Ihr Logo und Ihre Farben. Wir bringen sie live.`,
      h1: [`Website für ${l},`, "in einer Minute."],
      intro: `Ein Design, gemacht für ${l}: ${n.feature.type === "order" ? "Bestellungen" : n.feature.type === "enquiry" ? "Anfragen" : "Buchungen"} direkt auf Ihr WhatsApp, Google Maps, Bewertungen und ein Look, der zu Ihrer Marke passt. Probieren Sie es unten aus.`,
      includesTitle: [`Was Ihre Website`, `für ${l} enthält.`] as [string, string],
    };
  }
  const short = l.toLowerCase();
  return {
    title: { absolute: `${l} Website: Free Preview | ArqoraTech` },
    description: `Free ${short} website preview in one minute: ${n.feature.type === "order" ? "orders" : n.feature.type === "enquiry" ? "enquiries" : "bookings"} on WhatsApp, Google Maps, your logo and colours. Built for you from ₹4,999.`,
    h1: [`Your ${short} website,`, "built in a minute."],
    intro: `${n.sub.replaceAll("{name}", "your business").replaceAll("{city}", "your city")} See your own version below, with your name, logo and colours.`,
    includesTitle: [`What your ${short}`, "website includes."] as [string, string],
  };
};

/* ============================== metadata ============================== */

export const builderMeta = (lang: Lang): Metadata => pageMetadata(lang, "/website-builder", page[lang].title, page[lang].description);

export function builderNicheMeta(lang: Lang, slug: string): Metadata {
  const n = getNiche(slug);
  if (!n) return {};
  const s = nicheSeo(n, lang);
  return pageMetadata(lang, `/website-builder/${slug}`, s.title, s.description);
}

/* ============================== view ============================== */

const Ld = ({ data }: { data: object[] }) => <>{data.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}</>;

export function BuilderView({ lang, slug }: { lang: Lang; slug?: string }) {
  const t = page[lang];
  const n = slug ? getNiche(slug) : undefined;
  const seo = n ? nicheSeo(n, lang) : undefined;
  const to = (p: string) => localePath(lang, p);
  const path = n ? `/website-builder/${n.slug}` : "/website-builder";
  const abs = (p: string) => new URL(to(p), siteUrl).toString();

  const list: BuilderNiche[] = ordered.map((x) => ({ slug: x.slug, label: label(x, lang), icon: x.icon, sample: x.defaultName, bg: x.colors.bg, accent: x.colors.accent }));
  const nt = n ? nicheText[n.slug]?.[lang] : undefined;
  const lower = nt?.noun ?? "";
  const faqs: [string, string][] = n && nt
    ? [[t.priceTitle(lower).join(" "), nt.cost], ...nt.faqs, ...t.faqs.slice(2)]
    : t.faqs;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: lang === "de" ? "ArqoraTech Website-Baukasten" : "ArqoraTech Website Builder",
      url: abs(path),
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: seo?.description ?? t.description,
      provider: orgRef,
      offers: [
        { "@type": "Offer", name: "Simple website", price: "4999", priceCurrency: "INR" },
        { "@type": "Offer", name: "Motion website", price: "15000", priceCurrency: "INR" },
      ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: t.home, path: "/" },
        { name: t.crumb, path: "/website-builder" },
        ...(n ? [{ name: label(n, lang), path }] : []),
      ].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
    },
    webPageLd(lang, abs(path), (seo?.title ?? t.title).absolute.replace(" | ArqoraTech", "")),
  ];

  const h1 = seo?.h1 ?? t.h1;
  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />

      {/* Hero */}
      <section id="top" data-theme="dark" className="ap-dark ap-hero wb-hero" aria-labelledby="wb-title" style={{ minHeight: "auto" }}>
        {n && <img src={img(looks[n.slug].hero, 1600)} alt="" className="wb-heroImg" />}
        <div className="ap-wrap" style={{ paddingTop: "9rem", paddingBottom: "2.5rem" }}>
          <nav aria-label="Breadcrumb">
            <ol className="ap-crumbs">
              <li><Link href={to("/")}>{t.home}</Link></li>
              {n ? <li><Link href={to("/website-builder")}>{t.crumb}</Link></li> : <li aria-current="page">{t.crumb}</li>}
              {n && <li aria-current="page">{label(n, lang)}</li>}
            </ol>
          </nav>
          <p className="ap-eyebrow">{t.eyebrow}</p>
          <h1 id="wb-title" className="ap-h1"><span>{h1[0]}</span> <em className="ap-gold">{h1[1]}</em></h1>
          <p className="ap-intro">{seo?.intro ?? t.intro}</p>
          <div className="ap-ctas">
            <a href="#wb-try" className="ap-btn ap-btn-gold">{t.start} <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href="#wb-tiers" className="ap-btn ap-btn-ghost">{t.tiersEyebrow}</a>
          </div>
          <ul className="ap-stats">
            {t.stats.map(([k, v]) => <li key={v}><strong>{k}</strong><span>{v}</span></li>)}
          </ul>
        </div>
      </section>

      {/* Builder */}
      <section data-theme="dark" className="ap-dark wb-sec" aria-labelledby="wb-try">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{t.builderEyebrow}</p>
          <h2 id="wb-try" className="ap-h2"><span>{t.builderTitle[0]}</span> <em className="ap-gold">{t.builderTitle[1]}</em></h2>
          <Builder lang={lang} niches={list} initialNiche={n?.slug ?? "clinic"} copy={builderCopy[lang]} whatsapp={site.whatsapp} />
        </div>
      </section>

      {/* Niche: what's included */}
      {n && (
        <section data-theme="dark" className="ap-dark ap-method" aria-labelledby="wb-inc">
          <span className="ap-line" aria-hidden="true" />
          <div className="ap-wrap wb-inc">
            <div>
              <p className="ap-eyebrow">{t.includesEyebrow}</p>
              <h2 id="wb-inc" className="ap-h2"><span>{seo!.includesTitle[0]}</span> <em className="ap-gold">{seo!.includesTitle[1]}</em></h2>
              {lang === "en" && <p className="ap-lead">{kits[n.slug].promise}</p>}
            </div>
            <ul className="wb-incList">
              {(lang === "en"
                ? [...n.highlights.map(([a, b]) => `${a}: ${b}`), `${n.feature.title}: ${n.feature.text}`, ...kits[n.slug].items]
                : [
                    `${n.feature.type === "order" ? "Bestellungen" : n.feature.type === "enquiry" ? "Anfragen" : "Buchungen"} direkt auf Ihr WhatsApp`,
                    "Mobiles Design mit Ihren Fotos, Preisen und Öffnungszeiten",
                    "Google Maps, Anruf-Button und Google-Unternehmensprofil",
                    "Galerie, Bewertungen und WhatsApp-Angebote für Stammkunden",
                    "Ihr Logo und Ihre Markenfarben",
                    "Für Google und KI-Suche optimiert",
                  ]
              ).map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}
            </ul>
          </div>
        </section>
      )}

      {/* Niche: price */}
      {n && nt && (
        <section data-theme="dark" className="ap-dark ap-offers" aria-labelledby="wb-price">
          <span className="ap-line" aria-hidden="true" />
          <div className="ap-wrap">
            <p className="ap-eyebrow">{t.priceEyebrow}</p>
            <h2 id="wb-price" className="ap-h2"><span>{t.priceTitle(lower)[0]}</span> <em className="ap-gold">{t.priceTitle(lower)[1]}</em></h2>
            <p className="ap-lead">{nt.cost}</p>
            <div className="wb-price">
              <div className="wb-tableWrap">
                <table className="wb-table">
                  <thead><tr>{t.priceHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>{priceRows[lang].map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
                </table>
              </div>
              <div className="wb-addons">
                <h3>{t.addOnsTitle(lower)}</h3>
                <ul>{nt.addOns.map((x) => <li key={x}><Check size={14} aria-hidden="true" />{x}</li>)}</ul>
                <p>{t.addOnsNote}</p>
                <Link href={to("/pricing")} className="ap-link">{t.priceCta} <ArrowUpRight size={15} aria-hidden="true" /></Link>
                {lang === "en" && <Link href="/free-website" className="ap-link">Or start with a free one-page website <ArrowUpRight size={15} aria-hidden="true" /></Link>}
              </div>
            </div>
            <p className="wb-running">{t.running}</p>
          </div>
        </section>
      )}

      {/* Design levels */}
      <section data-theme="dark" className="ap-dark ap-offers" aria-labelledby="wb-tiers">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{t.tiersEyebrow}</p>
          <h2 id="wb-tiers" className="ap-h2"><span>{t.tiersTitle[0]}</span> <em className="ap-gold">{t.tiersTitle[1]}</em></h2>
          <p className="ap-lead">{t.tiersLead}</p>
          <ul className="wb-tierCards">
            {tiers.map((x) => (
              <li key={x.key} className="wb-tierCard" data-key={x.key}>
                <h3>{x.name[lang]}</h3>
                <p className="wb-tierPrice">{x.price[lang]}</p>
                <p className="wb-tierShort">{x.short[lang]}</p>
                <ul>{x.points[lang].map((pt) => <li key={pt}><Check size={14} aria-hidden="true" />{pt}</li>)}</ul>
                <a href={`/demo/${n?.slug ?? "clinic"}?s=${x.key}${x.key === "custom" ? "&b=signature&bg=12100c&ac=c9a55a" : ""}`} target="_blank" rel="noopener" className="ap-link">{t.tierCta} <ArrowUpRight size={15} /></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section data-theme="dark" className="ap-dark ap-work" aria-labelledby="wb-ind">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{n ? t.other : t.industriesEyebrow}</p>
          <h2 id="wb-ind" className="ap-h2"><span>{t.industriesTitle[0]}</span> <em className="ap-gold">{t.industriesTitle[1]}</em></h2>
          <p className="ap-lead">{t.industriesLead}</p>
          <ul className="wb-inds">
            {ordered.filter((x) => x.slug !== n?.slug).map((x) => (
              <li key={x.slug}>
                <Link href={to(`/website-builder/${x.slug}`)} className="wb-ind">
                  <span className="wb-indImg"><img src={img(looks[x.slug].hero, 640)} alt="" loading="lazy" /></span>
                  <span className="wb-indBody">
                    <strong>{label(x, lang)}</strong>
                    <span>{lang === "de" ? (x.feature.type === "order" ? "WhatsApp-Bestellung" : x.feature.type === "enquiry" ? "Anfragen per WhatsApp" : "Online-Buchung") : `${t.from} ₹4,999`}</span>
                    <em>{t.open} <ArrowUpRight size={14} aria-hidden="true" /></em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section data-theme="dark" className="ap-dark ap-method" aria-labelledby="wb-how">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{t.stepsEyebrow}</p>
          <h2 id="wb-how" className="ap-h2"><span>{t.stepsTitle[0]}</span> <em className="ap-gold">{t.stepsTitle[1]}</em></h2>
          <ol className="wb-how">
            {t.steps.map(([a, b], i) => (
              <li key={a}><span>0{i + 1}</span><h3>{a}</h3><p>{b}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section data-theme="dark" className="ap-dark ap-faq" aria-labelledby="wb-faq">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{t.faqEyebrow}</p>
          <h2 id="wb-faq" className="ap-h2"><span>{t.faqTitle}</span></h2>
          <div className="ap-qs">
            {faqs.map(([q, a], i) => <details key={q} className="ap-q" open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
          </div>
          <p className="updated-note"><time dateTime={siteUpdated}>{siteUpdatedLabel[lang]}</time></p>
        </div>
      </section>
    </>
  );
}

export const builderSlugs = () => niches.map((n) => n.slug);
