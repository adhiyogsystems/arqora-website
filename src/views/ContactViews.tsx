import "@/components/aspect/aspect.css";
import "@/components/company/company.css";
import "@/components/company/services.css";
import { ArrowUpRight, Check, Mail, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Together } from "@/components/home/Together";
import { ScrollProgress } from "@/components/motion";
import { liveServices } from "@/data/services";
import type { Lang } from "@/i18n/config";
import { localePath, pageMetadata } from "@/i18n/config";
import { dict } from "@/i18n/dict";
import { legal, offices, primaryEmail, site, siteUrl, telHref, whatsappLink } from "@/lib/site";

const Ld = ({ data }: { data: object[] }) => <>{data.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}</>;
const crumbLd = (lang: Lang, label: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { name: lang === "de" ? "Startseite" : "Home", path: "/" },
    { name: label, path },
  ].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: new URL(localePath(lang, it.path), siteUrl).toString() })),
});

/* ============================== Contact ============================== */

const contactCopy = {
  en: {
    label: "Contact",
    title: "Contact ArqoraTech: Start Your Website, Software or AI Project",
    description: `Talk to an engineer at ArqoraTech. WhatsApp or call ${site.phone}, email ${site.email}, or send an enquiry. Offices in India, Kiel (Germany) and San Carlos (USA).`,
    eyebrow: "Contact",
    h1a: "Let's talk about",
    h1b: "your next system.",
    intro: "Every enquiry reaches a real engineer, usually within one working day. Write a few lines, message us on WhatsApp, or simply call.",
    form: "Write to us",
    whatsapp: "WhatsApp",
    whatsappText: "Chat with us now",
    call: "Call",
    email: "Email",
    stats: [["< 1 day", "typical reply"], ["3", "offices, one team"], ["NDA", "on request"]],
    formTitle: ["Tell us what", "you're building."] as [string, string],
    formEyebrow: "Enquiry",
  },
  de: {
    label: "Kontakt",
    title: "Kontakt zu ArqoraTech: Website-, Software- oder KI-Projekt starten",
    description: `Sprechen Sie mit einem Entwickler von ArqoraTech. WhatsApp oder Anruf ${site.phone}, E-Mail oder Anfrage senden. Büros in Indien, Kiel und San Carlos (USA).`,
    eyebrow: "Kontakt",
    h1a: "Sprechen wir über",
    h1b: "Ihr nächstes System.",
    intro: "Jede Anfrage erreicht einen echten Entwickler, meist innerhalb eines Werktags. Schreiben Sie ein paar Zeilen, nutzen Sie WhatsApp oder rufen Sie einfach an.",
    form: "Anfrage schreiben",
    whatsapp: "WhatsApp",
    whatsappText: "Jetzt chatten",
    call: "Anrufen",
    email: "E-Mail",
    stats: [["< 1 Tag", "übliche Antwortzeit"], ["3", "Büros, ein Team"], ["NDA", "auf Wunsch"]],
    formTitle: ["Erzählen Sie uns,", "was Sie bauen."] as [string, string],
    formEyebrow: "Anfrage",
  },
};

/** Old links pass ?service=slug; start the form on the matching interest. */
const serviceInterest: Record<string, number | string> = { websites: "starter", apps: 2, "crm-software": 0, "government-projects": 0, "ai-automation": 1, "data-automation": 1, "google-growth": 3, consulting: 4 };

export const contactMeta = (lang: Lang) => pageMetadata(lang, "/contact", { absolute: `${contactCopy[lang].title} | ArqoraTech` }, contactCopy[lang].description);

export function ContactView({ lang, service, idea }: { lang: Lang; service?: string; idea?: string }) {
  const c = contactCopy[lang];
  const wa = whatsappLink(dict[lang].cta.waMessage);
  const email = primaryEmail(lang);
  const emails = Array.from(new Set([email, site.email]));
  const url = new URL(localePath(lang, "/contact"), siteUrl).toString();

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: c.title,
      description: c.description,
      url,
      inLanguage: lang,
      mainEntity: {
        "@type": "Organization",
        name: site.name,
        url: siteUrl.toString(),
        email: site.email,
        telephone: site.phone,
        parentOrganization: { "@type": "Organization", name: legal.operator },
        contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: site.phone, email: site.email, availableLanguage: ["English", "German", "Hindi", "Marathi"], areaServed: ["IN", "DE", "US"] }],
        address: offices.filter((o) => o.postal).map((o) => ({ "@type": "PostalAddress", streetAddress: o.postal!.street, postalCode: o.postal!.postalCode, addressLocality: o.postal!.city, addressCountry: o.postal!.countryCode })),
      },
    },
    crumbLd(lang, c.label, "/contact"),
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />
      <section id="top" data-theme="dark" className="ap-dark ap-hero" aria-labelledby="ct-title">
        <div className="ap-wrap ap-heroIn">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="ap-crumbs">
                <li><Link href={localePath(lang, "/")}>{lang === "de" ? "Startseite" : "Home"}</Link></li>
                <li aria-current="page">{c.label}</li>
              </ol>
            </nav>
            <p className="ap-eyebrow">{c.eyebrow}</p>
            <h1 id="ct-title" lang={lang} className="ap-h1"><span>{c.h1a}</span> <em className="ap-gold">{c.h1b}</em></h1>
            <p className="ap-intro">{c.intro}</p>
            <div className="ap-ctas">
              <a href="#enquiry" className="ap-btn ap-btn-gold">{c.form} <ArrowUpRight size={16} /></a>
            </div>
            <ul className="ap-stats">{c.stats.map(([n, l]) => <li key={l}><strong>{n}</strong><span>{l}</span></li>)}</ul>
          </div>
          <ul className="pc-channels">
            {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer"><span className="pc-ico"><MessageCircle size={20} /></span><span><small>{c.whatsapp}</small><strong>{c.whatsappText}</strong></span><em>→</em></a></li>}
            <li><a href={telHref(site.phone)}><span className="pc-ico"><Phone size={20} /></span><span><small>{c.call}</small><strong>{site.phone}</strong></span><em>→</em></a></li>
            {emails.map((e) => <li key={e}><a href={`mailto:${e}`}><span className="pc-ico"><Mail size={20} /></span><span><small>{c.email}</small><strong>{e}</strong></span><em>→</em></a></li>)}
          </ul>
        </div>
      </section>
      <Together lang={lang} eyebrow={c.formEyebrow} title={c.formTitle} hideOffers interest={service ? serviceInterest[service] : undefined} message={idea?.slice(0, 500)} />
    </>
  );
}

/* ============================== Pricing (India, English) ============================== */

const plans = [
  {
    key: "starter",
    name: "Starter website",
    price: "₹4,999",
    note: "Domain name, hosting and other third-party charges are paid by the customer.",
    pitch: "A fast, beautiful business website that gets you found and contacted.",
    items: ["Mobile-first design in your brand", "Your photos, services and contact details", "WhatsApp, call button and Google Maps", "Basic SEO setup, ready for Google", "Hand-coded and fast loading"],
    cta: "Start with Starter",
  },
  {
    key: "motion",
    name: "Motion website",
    price: "₹15,000",
    note: "Domain name included.",
    pitch: "A premium animated website that makes your brand unforgettable.",
    items: ["Everything in Starter", "Signature motion design and animation", "Domain name included", "Brand-first visuals and layout", "SEO and speed built in"],
    cta: "Choose Motion",
    star: true,
  },
  {
    key: "dynamic",
    name: "Dynamic website & platform",
    price: "On call",
    note: "Priced on a call, based on what you need.",
    pitch: "Backend, admin panel, logins, payments and integrations, shaped around how your business works.",
    items: ["Admin dashboard to manage content", "Logins, user accounts and databases", "Online payments and integrations", "Built to scale with your business"],
    cta: "Book a call",
  },
];

const onCall = ["crm-software", "apps", "ai-automation", "data-automation", "google-growth", "consulting", "government-projects"];

const steps = [
  ["Talk", "A short call or WhatsApp chat about what you need."],
  ["Written scope & price", "A clear scope and price in writing, before any work starts."],
  ["Build", "Milestones and regular previews, so you always see progress."],
  ["Launch & handover", "Your site goes live, and everything is handed over to you."],
];

const faqs = [
  { q: "What is the difference between the Starter and Motion website?", a: "Both are hand-coded, fast and mobile-first. The Starter website (₹4,999) is a clean business website that gets you found and contacted. The Motion website (₹15,000) adds signature animation and brand-first visuals, and includes your domain name." },
  { q: "What does \"domain and third-party charges paid by the customer\" mean?", a: "For the Starter website, things bought from other companies, such as the domain name, hosting and any paid tools, are paid by you. They stay in your name. The Motion website includes the domain name." },
  { q: "Why is the dynamic website priced on a call?", a: "Dynamic websites differ a lot: admin panels, logins, payments, integrations and data. A short call lets us understand what you need and give you a clear written price, so you never pay for things you do not use." },
  { q: "How are custom software, apps, AI and customisation priced?", a: "Custom software, CRM and ERP, mobile apps, AI and automation, integrations and software customisation are quoted separately after a call, based on scope. You get the scope and price in writing before work begins." },
  { q: "Are these prices for clients outside India?", a: "The prices on this page are for India. For clients in Germany, the USA and elsewhere, we quote on a call." },
  { q: "Who owns the website?", a: "You do. Your website, content and domain are yours, and we hand everything over at launch." },
];

export const pricingMeta = (): Metadata => {
  const m = pageMetadata("en", "/pricing", { absolute: "Website Price in India: Starter ₹4,999, Motion ₹15,000 | ArqoraTech" }, "Clear website pricing from ArqoraTech: a Starter business website for ₹4,999, a premium Motion website for ₹15,000 with domain, and dynamic websites, apps, software and AI priced on a call.");
  return { ...m, alternates: { canonical: "/pricing" } };
};

export function PricingView() {
  const all = liveServices("en");
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      name: "ArqoraTech website plans",
      url: new URL("/pricing", siteUrl).toString(),
      itemListElement: plans.filter((p) => p.price.startsWith("₹")).map((p) => ({ "@type": "Offer", name: p.name, description: p.pitch, price: p.price.replace(/[^\d]/g, ""), priceCurrency: "INR", seller: { "@type": "Organization", name: site.name } })),
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    crumbLd("en", "Pricing", "/pricing"),
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />
      <section id="top" data-theme="dark" className="ap-dark ap-hero" aria-labelledby="pc-title" style={{ minHeight: "auto" }}>
        <div className="ap-wrap" style={{ paddingTop: "9rem", paddingBottom: "1rem" }}>
          <nav aria-label="Breadcrumb"><ol className="ap-crumbs"><li><Link href="/">Home</Link></li><li aria-current="page">Pricing</li></ol></nav>
          <p className="ap-eyebrow">Pricing</p>
          <h1 id="pc-title" className="ap-h1"><span>Clear prices.</span> <em className="ap-gold">No surprises.</em></h1>
          <p className="ap-intro">A beautiful business website from ₹4,999. A signature motion website for ₹15,000. Anything bigger, we price honestly on a call.</p>
          <h2 className="sr-only">Website plans</h2>
          <ul className="pc-plans">
            {plans.map((p) => (
              <li key={p.key} className="pc-plan" data-star={Boolean(p.star)}>
                {p.star && <span className="pc-badge">Signature</span>}
                <h3>{p.name}</h3>
                <p className="pc-amount">{p.price}</p>
                <p className="pc-note">{p.note}</p>
                <p className="pc-pitch">{p.pitch}</p>
                <ul>{p.items.map((x) => <li key={x}><Check size={15} aria-hidden="true" />{x}</li>)}</ul>
                <a href="#enquiry" className={`ap-btn ${p.star ? "ap-btn-gold" : "ap-btn-ghost"}`}>{p.cta} <ArrowUpRight size={15} /></a>
              </li>
            ))}
          </ul>
          <p className="pc-foot">Prices for India. Custom software, AI, mobile apps, integrations and software customisation are charged separately and quoted on a call.</p>
        </div>
      </section>

      <section data-theme="dark" className="ap-dark ap-offers" aria-labelledby="pc-oncall">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">Quoted on a call</p>
          <h2 id="pc-oncall" className="ap-h2"><span>Everything else,</span> <em className="ap-gold">priced to your scope.</em></h2>
          <p className="ap-lead">Software is never one size. These are quoted after a short call, with the scope and price in writing before we begin.</p>
          <ul className="sv-others" style={{ marginTop: "2rem" }}>
            {onCall.map((slug) => all.find((s) => s.slug === slug)).filter(Boolean).map((s) => (
              <li key={s!.slug}><Link href={`/services/${s!.slug}`}>{s!.title}<ArrowUpRight size={16} /></Link></li>
            ))}
            <li><a href="#enquiry">Software customisation<ArrowUpRight size={16} /></a></li>
          </ul>
        </div>
      </section>

      <section data-theme="dark" className="ap-dark ap-method" aria-labelledby="pc-how">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">How pricing works</p>
          <h2 id="pc-how" className="ap-h2"><span>From first call</span> <em className="ap-gold">to fixed price.</em></h2>
          <ol className="pc-steps">{steps.map(([t, d]) => <li key={t} className="ap-rise"><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section data-theme="dark" className="ap-dark ap-faq" aria-labelledby="pc-faq">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">Questions, answered</p>
          <h2 id="pc-faq" className="ap-h2"><span>Before you decide</span></h2>
          <div className="ap-qs">
            {faqs.map((f, i) => <details key={f.q} className="ap-q" open={i === 0}><summary><h3>{f.q}</h3></summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <Together lang="en" eyebrow="Start your website" hideOffers interest="starter" title={["Tell us about", "your website."]} />
    </>
  );
}
