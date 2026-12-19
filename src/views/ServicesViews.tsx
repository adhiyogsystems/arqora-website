import "@/components/aspect/aspect.css";
import "@/components/company/services.css";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { processSteps } from "@/components/home/Process";
import { Together } from "@/components/home/Together";
import { Visual } from "@/components/home/Visual";
import { ScrollProgress } from "@/components/motion";
import { aspectFaqs } from "@/data/aspectExtras";
import { aspects } from "@/data/aspects";
import { capabilities, type CapKey } from "@/data/capabilities";
import { getVentures } from "@/data/journey";
import { serviceExtras } from "@/data/serviceExtras";
import { getService, liveServices, serviceSeo } from "@/data/services";
import type { Lang } from "@/i18n/config";
import { localePath, pageMetadata } from "@/i18n/config";
import { site, siteUrl, orgRef, siteUpdated, siteUpdatedLabel, webPageLd } from "@/lib/site";

type Aspect = "build" | "ai" | "grow" | "advise";
/** How each service ties into the rest of the site: its discipline, the offering it mirrors, capabilities, proof and form preset. */
const setup: Record<string, { aspect: Aspect; section: string; cap: CapKey; ventures: string[]; interest: number | string; price?: boolean }> = {
  websites: { aspect: "build", section: "websites", cap: "build", ventures: ["akkalkot", "sukharogyam", "gurueducircle", "agnihotra"], interest: "starter", price: true },
  apps: { aspect: "build", section: "apps", cap: "build", ventures: ["sukharogyam-app", "akkalkot", "homelai"], interest: 2 },
  "crm-software": { aspect: "build", section: "crm", cap: "build", ventures: ["dental", "ss-academy", "sukharogyam-app"], interest: 0 },
  "government-projects": { aspect: "build", section: "government", cap: "integ", ventures: ["akkalkot", "gurueducircle", "dataset"], interest: 0 },
  "ai-automation": { aspect: "ai", section: "chatbots", cap: "ai", ventures: ["gurueducircle", "dataset", "sukharogyam-app"], interest: 1 },
  "data-automation": { aspect: "ai", section: "data", cap: "integ", ventures: ["dataset", "sukharogyam-app", "gurueducircle"], interest: 1 },
  "google-growth": { aspect: "grow", section: "seo", cap: "grow", ventures: ["akkalkot", "agnihotra", "sukharogyam"], interest: 3 },
  consulting: { aspect: "advise", section: "strategy", cap: "advise", ventures: ["gurueducircle", "sukharogyam-app", "dental"], interest: 4 },
};

const ui = {
  en: {
    home: "Home", label: "Services",
    title: "Website, App, Software & AI Services",
    description: "Websites and SEO from ₹4,999, apps, CRM and business software, AI automation, dashboards, digital marketing and tech consulting from ArqoraTech.",
    eyebrow: "Services", h1a: "Everything your business", h1b: "runs on.",
    intro: "Eight services across four disciplines, designed and hand-coded by one team. Start with one clear goal and grow from there.",
    stats: [["8", "services"], ["4", "disciplines"], ["₹4,999", "websites from"]],
    start: "Start a project", browse: "Browse services",
    groupsEyebrow: "By discipline", groupsTitle: "Pick a service,", groupsAccent: "or combine them.",
    discipline: "Discipline", more: "Explore", view: "View service",
    capsEyebrow: "Every capability", capsTitle: "The full list,", capsAccent: "engineered in-house.",
    methodEyebrow: "The Arqora method", methodTitle: "Five stages,", methodAccent: "no surprises.",
    contact: "Let's build together",
    included: "What's included", includedTitle: "Everything", includedAccent: "in this service.",
    goodFor: "Good for", forLabel: "for",
    priceNote: "Starter website · Motion website ₹15,000 with domain · Dynamic sites priced on a call",
    from: "From ₹4,999",
    relatedEyebrow: "Related capabilities", relatedTitle: "Also part of", workEyebrow: "Built by us", workTitle: "Real work,", workAccent: "in real use.",
    stage: { live: "Live", beta: "Beta", studio: "In the studio" }, visit: "Visit",
    faqEyebrow: "Questions, answered", faqTitle: "About this service",
    othersEyebrow: "More services", othersTitle: "Explore the rest",
  },
  de: {
    home: "Startseite", label: "Leistungen",
    title: "Leistungen: Websites, Apps, Software & KI",
    description: "Websites und SEO, Apps, CRM und Unternehmenssoftware, KI-Automatisierung, Dashboards, Digital-Marketing und IT-Beratung von ArqoraTech.",
    eyebrow: "Leistungen", h1a: "Alles, worauf Ihr Unternehmen", h1b: "läuft.",
    intro: "Acht Leistungen in vier Disziplinen, gestaltet und handcodiert von einem Team. Starten Sie mit einem klaren Ziel und wachsen Sie von dort.",
    stats: [["8", "Leistungen"], ["4", "Disziplinen"], ["₹4.999", "Websites ab"]],
    start: "Projekt starten", browse: "Leistungen ansehen",
    groupsEyebrow: "Nach Disziplin", groupsTitle: "Eine Leistung wählen,", groupsAccent: "oder kombinieren.",
    discipline: "Disziplin", more: "Ansehen", view: "Leistung ansehen",
    capsEyebrow: "Alle Fähigkeiten", capsTitle: "Die ganze Liste,", capsAccent: "im eigenen Haus entwickelt.",
    methodEyebrow: "Die Arqora-Methode", methodTitle: "Fünf Phasen,", methodAccent: "keine Überraschungen.",
    contact: "Gemeinsam bauen",
    included: "Leistungsumfang", includedTitle: "Alles,", includedAccent: "was dazugehört.",
    goodFor: "Ideal für", forLabel: "für",
    priceNote: "Einstiegs-Website · Motion-Website ₹15.000 inkl. Domain · Dynamische Websites im Gespräch",
    from: "Ab ₹4.999",
    relatedEyebrow: "Verwandte Fähigkeiten", relatedTitle: "Ebenfalls Teil von", workEyebrow: "Von uns gebaut", workTitle: "Echte Projekte,", workAccent: "im echten Einsatz.",
    stage: { live: "Live", beta: "Beta", studio: "Im Studio" }, visit: "Ansehen",
    faqEyebrow: "Fragen & Antworten", faqTitle: "Zu dieser Leistung",
    othersEyebrow: "Weitere Leistungen", othersTitle: "Mehr entdecken",
  },
};

const crumbLd = (lang: Lang, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: new URL(localePath(lang, it.path), siteUrl).toString() })),
});
const Ld = ({ data }: { data: object[] }) => <>{data.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}</>;

function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="ap-crumbs">
        {items.map((it) => <li key={it.name} aria-current={it.href ? undefined : "page"}>{it.href ? <Link href={it.href}>{it.name}</Link> : it.name}</li>)}
      </ol>
    </nav>
  );
}

function Method({ lang }: { lang: Lang }) {
  const c = ui[lang];
  return (
    <section data-theme="dark" className="ap-dark ap-method" aria-labelledby="sv-method">
      <span className="ap-line" aria-hidden="true" />
      <div className="ap-wrap">
        <p className="ap-eyebrow">{c.methodEyebrow}</p>
        <h2 id="sv-method" className="ap-h2"><span>{c.methodTitle}</span> <em className="ap-gold">{c.methodAccent}</em></h2>
        <ol className="ap-steps">
          {processSteps[lang].map((s) => <li key={s.key} className="ap-step ap-rise"><h3>{s.name}</h3><p>{s.tagline} {s.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

/* ============================== Overview ============================== */

export const servicesMeta = (lang: Lang) => pageMetadata(lang, "/services", { absolute: `${ui[lang].title} | ArqoraTech` }, ui[lang].description);

export function ServicesView({ lang }: { lang: Lang }) {
  const c = ui[lang];
  const all = liveServices(lang);
  const caps = capabilities[lang].filter((g) => g.key !== "hospital");
  const url = new URL(localePath(lang, "/services"), siteUrl).toString();

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: c.title,
      description: c.description,
      url,
      inLanguage: lang,
      mainEntity: { "@type": "ItemList", itemListElement: all.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, description: s.short, url: new URL(localePath(lang, `/services/${s.slug}`), siteUrl).toString() })) },
    },
    crumbLd(lang, [{ name: c.home, path: "/" }, { name: c.label, path: "/services" }]),
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />
      <section id="top" data-theme="dark" className="ap-dark ap-hero sv-hero" aria-labelledby="sv-title">
        <div className="ap-wrap ap-heroIn">
          <div>
            <Crumbs items={[{ name: c.home, href: localePath(lang, "/") }, { name: c.label }]} />
            <p className="ap-eyebrow">{c.eyebrow}</p>
            <h1 id="sv-title" lang={lang} className="ap-h1 sv-h1"><span>{c.h1a}</span> <em className="ap-gold">{c.h1b}</em></h1>
            <p className="ap-intro">{c.intro}</p>
            <div className="ap-ctas">
              <a href="#enquiry" className="ap-btn ap-btn-gold">{c.start} <ArrowUpRight size={16} /></a>
              <a href="#services" className="ap-btn ap-btn-ghost">{c.browse}</a>
            </div>
            <ul className="ap-stats">{c.stats.map(([n, l]) => <li key={l}><strong>{n}</strong><span>{l}</span></li>)}</ul>
          </div>
          <div className="ap-frame"><Visual kind="site" lang={lang} /></div>
        </div>
      </section>

      <section id="services" data-theme="dark" className="ap-dark ap-offers" aria-labelledby="sv-groups">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.groupsEyebrow}</p>
          <h2 id="sv-groups" className="ap-h2"><span>{c.groupsTitle}</span> <em className="ap-gold">{c.groupsAccent}</em></h2>
          <div className="sv-groups">
            {aspects[lang].map((a) => {
              const list = all.filter((s) => setup[s.slug]?.aspect === a.slug);
              if (!list.length) return null;
              return (
                <div key={a.slug}>
                  <div className="sv-groupHead">
                    <h3>{a.label}</h3>
                    <p>{a.tagline}</p>
                    <Link href={localePath(lang, `/${a.slug}`)}>{c.more} {a.label} →</Link>
                  </div>
                  <ul className="sv-cards" style={{ "--n": Math.min(list.length, 4) } as React.CSSProperties}>
                    {list.map((s) => (
                      <li key={s.slug} className="ap-rise">
                        <Link href={localePath(lang, `/services/${s.slug}`)} className="sv-card">
                          <h4>{s.title}</h4>
                          <p>{s.short}</p>
                          <ul>{s.includes.slice(0, 3).map((x) => <li key={x}>{x}</li>)}</ul>
                          <span>{c.view} <ArrowUpRight size={14} /></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section data-theme="light" className="ap-caps" aria-labelledby="sv-caps">
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.capsEyebrow}</p>
          <h2 id="sv-caps" className="ap-h2"><span>{c.capsTitle}</span> <em className="ap-gold">{c.capsAccent}</em></h2>
          <div className="ap-groups" data-n="2">
            {caps.map((g) => (
              <div key={g.key} className="ap-group ap-rise"><h3>{g.title}</h3><p>{g.line}</p><ul className="ap-chips">{g.items.map((it) => <li key={it}>{it}</li>)}</ul></div>
            ))}
          </div>
        </div>
      </section>

      <Method lang={lang} />
      <Together lang={lang} eyebrow={c.contact} />
    </>
  );
}

/* ============================== Service page ============================== */

export const serviceParams = () => liveServices("en").map((s) => ({ slug: s.slug }));

export function serviceMeta(lang: Lang, slug: string) {
  const s = getService(lang, slug);
  const seo = serviceSeo(lang, slug);
  return s ? pageMetadata(lang, `/services/${s.slug}`, { absolute: `${seo?.seoTitle ?? s.title} | ArqoraTech` }, seo?.seoDescription ?? s.short) : {};
}

export function ServiceView({ lang, slug }: { lang: Lang; slug: string }) {
  const s = getService(lang, slug);
  if (!s) notFound();
  const c = ui[lang];
  const cfg = setup[s.slug];
  const seo = serviceSeo(lang, s.slug);
  const aspect = aspects[lang].find((a) => a.slug === cfg.aspect)!;
  const offering = aspect.sections.find((x) => x.id === cfg.section) ?? aspect.sections[0];
  const group = capabilities[lang].find((g) => g.key === cfg.cap)!;
  const ventures = getVentures(lang).filter((v) => cfg.ventures.includes(v.slug)).sort((x, y) => cfg.ventures.indexOf(x.slug) - cfg.ventures.indexOf(y.slug));
  const extra = serviceExtras[s.slug]?.[lang];
  const ownFaqs = [...(seo?.faqs ?? []), ...(extra?.faqs ?? [])];
  const isPrice = (q: string) => /cost|price|kostet|kosten|preis/i.test(q);
  const hasPrice = ownFaqs.some((o) => isPrice(o.q));
  const faqs = [...ownFaqs, ...aspectFaqs[lang][cfg.aspect].filter((f) => !ownFaqs.some((o) => o.q === f.q) && !(hasPrice && isPrice(f.q)))].slice(0, 8);
  const others = liveServices(lang).filter((x) => x.slug !== s.slug);
  const path = `/services/${s.slug}`;
  const url = new URL(localePath(lang, path), siteUrl).toString();

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: seo?.seoTitle ?? s.title,
      serviceType: s.title,
      description: seo?.seoDescription ?? s.short,
      url,
      inLanguage: lang,
      provider: orgRef,
      areaServed: ["IN", "DE", "US"],
      audience: s.goodFor.map((g) => ({ "@type": "Audience", audienceType: g })),
      ...(cfg.price ? { offers: [{ "@type": "Offer", name: lang === "de" ? "Einstiegs-Website" : "Starter website", price: "4999", priceCurrency: "INR" }, { "@type": "Offer", name: lang === "de" ? "Motion-Website" : "Motion website", price: "15000", priceCurrency: "INR" }] } : {}),
      hasOfferCatalog: { "@type": "OfferCatalog", name: s.title, itemListElement: s.includes.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x } })) },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    crumbLd(lang, [{ name: c.home, path: "/" }, { name: c.label, path: "/services" }, { name: s.title, path }]),
    webPageLd(lang, url, seo?.seoTitle ?? s.title),
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />

      <section id="top" data-theme="dark" className="ap-dark ap-hero sv-hero" aria-labelledby="sv-title">
        <div className="ap-wrap ap-heroIn">
          <div>
            <Crumbs items={[{ name: c.home, href: localePath(lang, "/") }, { name: c.label, href: localePath(lang, "/services") }, { name: s.title }]} />
            <p className="ap-eyebrow">{group.title}</p>
            <h1 id="sv-title" lang={lang} className="ap-h1 sv-h1"><span>{s.title}</span> <em className="ap-gold">{offering.hook}</em></h1>
            <p className="ap-intro">{s.intro}</p>
            <div className="ap-ctas">
              <a href="#enquiry" className="ap-btn ap-btn-gold">{c.start} <ArrowUpRight size={16} /></a>
              <a href="#included" className="ap-btn ap-btn-ghost">{c.included}</a>
            </div>
            {cfg.price && <p className="sv-price"><strong>{c.from}</strong><span>{c.priceNote}</span></p>}
          </div>
          <div className="ap-frame"><Visual kind={offering.visual} lang={lang} /></div>
        </div>
      </section>

      <section id="included" data-theme="dark" className="ap-dark ap-offers" aria-labelledby="sv-inc">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.included}</p>
          <h2 id="sv-inc" className="ap-h2"><span>{c.includedTitle}</span> <em className="ap-gold">{c.includedAccent}</em></h2>
          <ul className="sv-inc">{s.includes.map((x) => <li key={x} className="ap-rise">{x}</li>)}</ul>
          <p className="ap-persona"><b>{c.forLabel}</b>{offering.persona}</p>
          <div className="sv-for"><b>{c.goodFor}</b>{s.goodFor.map((g) => <span key={g}>{g}</span>)}</div>
        </div>
      </section>

      {extra && (
        <>
          <section data-theme="dark" className="ap-dark ap-method" aria-labelledby="sv-cases">
            <span className="ap-line" aria-hidden="true" />
            <div className="ap-wrap">
              <p className="ap-eyebrow">{extra.casesEyebrow}</p>
              <h2 id="sv-cases" className="ap-h2"><span>{extra.casesTitle[0]}</span> <em className="ap-gold">{extra.casesTitle[1]}</em></h2>
              <p className="ap-lead">{extra.casesLead}</p>
              <ul className="sv-cases">
                {extra.cases.map(([who, what, replaces]) => (
                  <li key={who} className="ap-rise"><h3>{who}</h3><p>{what}</p><p className="sv-replaces"><b>{extra.replacesLabel}</b>{replaces}</p></li>
                ))}
              </ul>
            </div>
          </section>
          <section data-theme="dark" className="ap-dark ap-offers" aria-labelledby="sv-pricing">
            <span className="ap-line" aria-hidden="true" />
            <div className="ap-wrap">
              <p className="ap-eyebrow">{extra.priceEyebrow}</p>
              <h2 id="sv-pricing" className="ap-h2"><span>{extra.priceTitle[0]}</span> <em className="ap-gold">{extra.priceTitle[1]}</em></h2>
              <p className="ap-lead">{extra.priceLead}</p>
              <div className="sv-pricing">
                <ol className="sv-psteps">{extra.priceSteps.map(([a, b], i) => <li key={a}><span>0{i + 1}</span><h3>{a}</h3><p>{b}</p></li>)}</ol>
                <div className="sv-factors">
                  <h3>{extra.priceFactorsTitle}</h3>
                  <ul>{extra.priceFactors.map((x) => <li key={x}>{x}</li>)}</ul>
                  <a href="#enquiry" className="ap-btn ap-btn-gold">{c.start} <ArrowUpRight size={16} /></a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <section data-theme="light" className="ap-caps" aria-labelledby="sv-rel">
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.relatedEyebrow}</p>
          <h2 id="sv-rel" className="ap-h2"><span>{c.relatedTitle}</span> <em className="ap-gold">{group.title}.</em></h2>
          <div className="ap-groups">
            <div className="ap-group ap-rise">
              <h3>{group.title}</h3>
              <p>{group.line}</p>
              <ul className="ap-chips">{group.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <Link href={localePath(lang, `/${aspect.slug}`)} className="ap-link">{c.more} {aspect.label} <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section data-theme="dark" className="ap-dark ap-work" aria-labelledby="sv-work">
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.workEyebrow}</p>
          <h2 id="sv-work" className="ap-h2"><span>{c.workTitle}</span> <em className="ap-gold">{c.workAccent}</em></h2>
          <ul className="ap-cards">
            {ventures.map((v) => {
              const body = (
                <>
                  <div className="ap-shot">{v.image ? <Image src={v.image} alt={`${v.name}: ${v.sector}`} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" /> : <span className="ap-blue" aria-hidden="true">{v.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span>}</div>
                  <div className="ap-cardBody">
                    <span className="ap-stage" data-s={v.stage}>{v.tag ?? c.stage[v.stage]}</span>
                    <h3>{v.name}</h3>
                    <p className="ap-sector">{v.sector}</p>
                    <p>{v.line}</p>
                    {v.url && <span className="ap-visit">{c.visit} <ArrowUpRight size={14} /></span>}
                  </div>
                </>
              );
              return <li key={v.slug} className="ap-rise">{v.url ? <a href={v.url} target="_blank" rel="noopener" className="ap-card">{body}</a> : <div className="ap-card">{body}</div>}</li>;
            })}
          </ul>
        </div>
      </section>

      <Method lang={lang} />

      <section data-theme="dark" className="ap-dark ap-faq" aria-labelledby="sv-faq">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.faqEyebrow}</p>
          <h2 id="sv-faq" className="ap-h2"><span>{c.faqTitle}</span></h2>
          <div className="ap-qs">
            {faqs.map((f, i) => (
              <details key={f.q} className="ap-q" open={i === 0}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="updated-note"><time dateTime={siteUpdated}>{siteUpdatedLabel[lang]}</time></p>
        </div>
      </section>

      <section data-theme="dark" className="ap-dark ap-next" aria-labelledby="sv-others" style={{ textAlign: "left" }}>
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.othersEyebrow}</p>
          <h2 id="sv-others" className="ap-h2"><span>{c.othersTitle}</span></h2>
          <ul className="sv-others">
            {others.map((o) => <li key={o.slug}><Link href={localePath(lang, `/services/${o.slug}`)}>{o.title}<ArrowUpRight size={16} /></Link></li>)}
          </ul>
        </div>
      </section>

      <Together lang={lang} eyebrow={c.contact} interest={cfg.interest} />
    </>
  );
}
