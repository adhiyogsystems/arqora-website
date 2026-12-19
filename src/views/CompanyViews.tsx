import "@/components/aspect/aspect.css";
import "@/components/company/company.css";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { processSteps } from "@/components/home/Process";
import { Together } from "@/components/home/Together";
import { ScrollProgress } from "@/components/motion";
import { aspects } from "@/data/aspects";
import { capabilities } from "@/data/capabilities";
import { getVentures } from "@/data/journey";
import { getProjects } from "@/data/projects";
import { reasons } from "@/data/why";
import type { Lang } from "@/i18n/config";
import { localePath, pageMetadata } from "@/i18n/config";
import { legal, offices, site, siteUrl } from "@/lib/site";

function Crumbs({ lang, label }: { lang: Lang; label: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="ap-crumbs">
        <li><Link href={localePath(lang, "/")}>{lang === "de" ? "Startseite" : "Home"}</Link></li>
        <li aria-current="page">{label}</li>
      </ol>
    </nav>
  );
}

function breadcrumbLd(lang: Lang, label: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: lang === "de" ? "Startseite" : "Home", path: "/" },
      { name: label, path },
    ].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: new URL(localePath(lang, it.path), siteUrl).toString() })),
  };
}

const Ld = ({ data }: { data: object[] }) => (
  <>
    {data.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}
  </>
);

/* ============================== Work ============================== */

const workCopy = {
  en: {
    label: "Our work",
    title: "Our Work: Websites, Apps & Platforms Built by ArqoraTech",
    description: "Live websites, installable apps, AI platforms and software built by ArqoraTech: Akkalkot Yatra, Sukh-Arogyam, Guru EduCircle, Agnihotra Homa and more, from India, Germany and the USA.",
    eyebrow: "Vision to reality",
    h1a: "Real work,",
    h1b: "in real use.",
    intro: "Every project here began as someone's idea. Here is what we built, what it does, and the technology behind it.",
    stats: [["5", "live platforms"], ["2", "in beta"], ["3", "in the studio"]],
    casesEyebrow: "Case studies",
    casesTitle: "Built,",
    casesAccent: "launched, growing.",
    built: "What we built",
    visit: "Visit live site",
    allEyebrow: "Every venture",
    allTitle: "From first sketch",
    allAccent: "to live platform.",
    filters: { all: "All", live: "Live", beta: "Beta", studio: "In the studio" },
    stage: { live: "Live", beta: "Beta", studio: "In the studio" },
    open: "Visit",
    contact: "Your project, next",
  },
  de: {
    label: "Projekte",
    title: "Projekte: Websites, Apps & Plattformen von ArqoraTech",
    description: "Live-Websites, installierbare Apps, KI-Plattformen und Software von ArqoraTech: Akkalkot Yatra, Sukh-Arogyam, Guru EduCircle, Agnihotra Homa und mehr, aus Indien, Deutschland und den USA.",
    eyebrow: "Von der Vision zur Realität",
    h1a: "Echte Projekte,",
    h1b: "im echten Einsatz.",
    intro: "Jedes Projekt hier begann als Idee. Hier sehen Sie, was wir gebaut haben, was es leistet und welche Technik dahintersteckt.",
    stats: [["5", "Live-Plattformen"], ["2", "in der Beta"], ["3", "im Studio"]],
    casesEyebrow: "Fallstudien",
    casesTitle: "Gebaut,",
    casesAccent: "gestartet, wachsend.",
    built: "Was wir gebaut haben",
    visit: "Live-Seite besuchen",
    allEyebrow: "Alle Vorhaben",
    allTitle: "Von der ersten Skizze",
    allAccent: "zur Live-Plattform.",
    filters: { all: "Alle", live: "Live", beta: "Beta", studio: "Im Studio" },
    stage: { live: "Live", beta: "Beta", studio: "Im Studio" },
    open: "Ansehen",
    contact: "Ihr Projekt, als Nächstes",
  },
};

export const workMeta = (lang: Lang) => pageMetadata(lang, "/work", { absolute: `${workCopy[lang].title} | ArqoraTech` }, workCopy[lang].description);

export function WorkView({ lang }: { lang: Lang }) {
  const c = workCopy[lang];
  const projects = getProjects(lang);
  const ventures = getVentures(lang);
  const count = (s: string) => ventures.filter((v) => v.stage === s).length;
  const url = new URL(localePath(lang, "/work"), siteUrl).toString();

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: c.title,
      description: c.description,
      url,
      inLanguage: lang,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "CreativeWork", name: p.name, url: p.url, description: p.summary, genre: p.category, creator: { "@type": "Organization", name: site.name } },
        })),
      },
    },
    breadcrumbLd(lang, c.label, "/work"),
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />

      <section id="top" data-theme="dark" className="ap-dark ap-hero" aria-labelledby="wk-title">
        <div className="ap-wrap ap-heroIn">
          <div>
            <Crumbs lang={lang} label={c.label} />
            <p className="ap-eyebrow">{c.eyebrow}</p>
            <h1 id="wk-title" className="ap-h1"><span>{c.h1a}</span> <em className="ap-gold">{c.h1b}</em></h1>
            <p className="ap-intro">{c.intro}</p>
            <div className="ap-ctas">
              <a href="#cases" className="ap-btn ap-btn-gold">{c.casesEyebrow} <ArrowUpRight size={16} /></a>
              <a href="#enquiry" className="ap-btn ap-btn-ghost">{c.contact}</a>
            </div>
            <ul className="ap-stats">
              {c.stats.map(([n, l]) => <li key={l}><strong>{n}</strong><span>{l}</span></li>)}
            </ul>
          </div>
          <div className="co-collage" aria-hidden="true">
            {projects.slice(0, 3).map((p) => (
              <span key={p.slug} className="co-arch">{p.image && <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 190px, 30vw" priority />}</span>
            ))}
            <span className="co-floor" />
          </div>
        </div>
      </section>

      <section id="cases" data-theme="dark" className="ap-dark ap-offers" aria-labelledby="wk-cases">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.casesEyebrow}</p>
          <h2 id="wk-cases" className="ap-h2"><span>{c.casesTitle}</span> <em className="ap-gold">{c.casesAccent}</em></h2>
          <div className="co-cases">
            {projects.map((p, i) => {
              const host = p.url ? new URL(p.url).host.replace(/^www\./, "") : "";
              const shot = (
                <>
                  <span className="co-bar" aria-hidden="true"><i /><i /><i /><span>{host}</span></span>
                  <span className="co-shot">{p.image && <Image src={p.image} alt={`${p.name}: ${p.category}`} fill sizes="(min-width: 1024px) 640px, 100vw" />}</span>
                </>
              );
              return (
                <article key={p.slug} id={p.slug} className="co-case">
                  {p.url ? <a href={p.url} target="_blank" rel="noopener" className="co-shotWrap ap-rise" aria-label={`${c.visit}: ${p.name}`}>{shot}</a> : <div className="co-shotWrap ap-rise">{shot}</div>}
                  <div className="ap-rise">
                    <p className="ap-num"><b>{String(i + 1).padStart(2, "0")}</b><i aria-hidden="true" />{c.stage.live}</p>
                    <p className="co-cat">{p.category}</p>
                    <h3 className="co-name">{p.name}</h3>
                    <p className="co-sum">{p.summary}</p>
                    <p className="co-label">{c.built}</p>
                    <ul className="ap-points">{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
                    <ul className="co-stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                    {p.url && <a href={p.url} target="_blank" rel="noopener" className="ap-link">{c.visit} <ArrowUpRight size={16} /></a>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section data-theme="dark" className="ap-dark ap-work co-ventures" aria-labelledby="wk-all">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.allEyebrow}</p>
          <h2 id="wk-all" className="ap-h2"><span>{c.allTitle}</span> <em className="ap-gold">{c.allAccent}</em></h2>
          <fieldset className="co-filter">
            <legend className="sr-only">{c.allEyebrow}</legend>
            {(["all", "live", "beta", "studio"] as const).map((k) => (
              <span key={k}>
                <input type="radio" name="vf" id={`vf-${k}`} defaultChecked={k === "all"} />
                <label htmlFor={`vf-${k}`}>{c.filters[k]}<b>{k === "all" ? ventures.length : count(k)}</b></label>
              </span>
            ))}
          </fieldset>
          <ul className="ap-cards">
            {ventures.map((v) => {
              const body = (
                <>
                  <div className="ap-shot">
                    {v.image ? <Image src={v.image} alt={`${v.name}: ${v.sector}`} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" /> : <span className="ap-blue" aria-hidden="true">{v.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span>}
                  </div>
                  <div className="ap-cardBody">
                    <span className="ap-stage" data-s={v.stage}>{v.tag ?? c.stage[v.stage]}</span>
                    <h3>{v.name}</h3>
                    <p className="ap-sector">{v.sector}</p>
                    <p>{v.line}</p>
                    {v.url && <span className="ap-visit">{c.open} <ArrowUpRight size={14} /></span>}
                  </div>
                </>
              );
              return (
                <li key={v.slug} data-s={v.stage}>
                  {v.url ? <a href={v.url} target="_blank" rel="noopener" className="ap-card">{body}</a> : <div className="ap-card">{body}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Together lang={lang} eyebrow={c.contact} />
    </>
  );
}

/* ============================== About ============================== */

const aboutCopy = {
  en: {
    label: "About",
    title: "About ArqoraTech: Software, AI & Digital Growth from India, Germany and the USA",
    description: "ArqoraTech (Arqora Technology Solutions, a brand of Adhiyog Systems) designs and engineers websites, software, AI and digital growth, with 10+ years of delivery and offices in India, Kiel and San Carlos.",
    eyebrow: "About ArqoraTech",
    h1a: "Intelligence,",
    h1b: "architected.",
    intro: "We are a technology studio that designs and engineers the systems businesses run on: websites, software, AI and growth, built by one team across three continents.",
    nameEyebrow: "The name",
    nameTitle: "Arq + ora.",
    nameAccent: "A promise in two words.",
    arq: ["Arq", "the arch", "The oldest shape in architecture. Built carefully, an arch carries weight for centuries. It is how we build software."],
    ora: ["ora", "the edge", "Latin for edge, or frontier. We work at the edge of what technology, and now AI, can do for a business."],
    pron: "ar·KOR·a: strong foundations, at the edge of what is possible.",
    storyEyebrow: "Who we are",
    storyTitle: "One team,",
    storyAccent: "every layer of the system.",
    story: [
      "For more than ten years our team has designed and built websites, apps and business software for companies, clinics, schools, institutions and founders. ArqoraTech brings that work together under one roof: design, engineering, AI, integration and digital growth.",
      "We think in systems. A website is never alone: it talks to a CRM, payments, WhatsApp, data and, increasingly, AI. So we design how everything connects first, then hand-code each part, test it and stay with you after launch.",
      `Our headquarters is in India, with offices in Kiel, Germany and San Carlos, USA. ${site.name} is a brand of ${legal.operator}.`,
    ],
    tiles: [["10+", "years delivering"], ["3", "offices on three continents"], ["10", "ventures, from studio to live"], ["0", "plugins: everything hand-coded"]],
    believeEyebrow: "What we believe",
    believeTitle: "Six principles",
    believeAccent: "behind every build.",
    discEyebrow: "What we do",
    discTitle: "Four disciplines,",
    discAccent: "one standard.",
    explore: "Explore",
    methodEyebrow: "How we work",
    methodTitle: "Five stages,",
    methodAccent: "no surprises.",
    contact: "Work with us",
  },
  de: {
    label: "Über uns",
    title: "Über ArqoraTech: Software, KI & digitales Wachstum aus Indien, Deutschland und den USA",
    description: "ArqoraTech (Arqora Technology Solutions, eine Marke von Adhiyog Systems) gestaltet und entwickelt Websites, Software, KI und digitales Wachstum, mit über 10 Jahren Erfahrung und Büros in Indien, Kiel und San Carlos.",
    eyebrow: "Über ArqoraTech",
    h1a: "Intelligence,",
    h1b: "architected.",
    intro: "Wir sind ein Technologiestudio, das die Systeme gestaltet und entwickelt, auf denen Unternehmen laufen: Websites, Software, KI und Wachstum, gebaut von einem Team auf drei Kontinenten.",
    nameEyebrow: "Der Name",
    nameTitle: "Arq + ora.",
    nameAccent: "Ein Versprechen in zwei Worten.",
    arq: ["Arq", "der Bogen", "Die älteste Form der Architektur. Sorgfältig gebaut, trägt ein Bogen Jahrhunderte. So bauen wir Software."],
    ora: ["ora", "die Grenze", "Lateinisch für Rand oder Grenze. Wir arbeiten an der Grenze dessen, was Technologie und heute KI für ein Unternehmen leisten können."],
    pron: "ar·KOR·a: starke Fundamente, an der Grenze des Möglichen.",
    storyEyebrow: "Wer wir sind",
    storyTitle: "Ein Team,",
    storyAccent: "jede Ebene des Systems.",
    story: [
      "Seit über zehn Jahren gestaltet und entwickelt unser Team Websites, Apps und Unternehmenssoftware für Firmen, Praxen, Schulen, Institutionen und Gründer. ArqoraTech vereint diese Arbeit unter einem Dach: Design, Entwicklung, KI, Integration und digitales Wachstum.",
      "Wir denken in Systemen. Eine Website steht nie allein: Sie spricht mit CRM, Zahlungen, WhatsApp, Daten und zunehmend mit KI. Deshalb gestalten wir zuerst, wie alles zusammenspielt, programmieren dann jeden Teil von Hand, testen ihn und bleiben nach dem Start an Ihrer Seite.",
      `Unser Hauptsitz ist in Indien, mit Büros in Kiel (Deutschland) und San Carlos (USA). ${site.name} ist eine Marke von ${legal.operator}.`,
    ],
    tiles: [["10+", "Jahre Erfahrung"], ["3", "Büros auf drei Kontinenten"], ["10", "Vorhaben, vom Studio bis live"], ["0", "Plugins: alles handcodiert"]],
    believeEyebrow: "Woran wir glauben",
    believeTitle: "Sechs Prinzipien",
    believeAccent: "hinter jedem Projekt.",
    discEyebrow: "Was wir tun",
    discTitle: "Vier Disziplinen,",
    discAccent: "ein Standard.",
    explore: "Ansehen",
    methodEyebrow: "Wie wir arbeiten",
    methodTitle: "Fünf Phasen,",
    methodAccent: "keine Überraschungen.",
    contact: "Mit uns arbeiten",
  },
};

const beliefKeys = ["systems", "design", "code", "ai", "process", "own"] as const;
const discKey: Record<string, string> = { build: "build", ai: "ai", grow: "grow", advise: "advise" };

export const aboutMeta = (lang: Lang) => pageMetadata(lang, "/about", { absolute: `${aboutCopy[lang].title} | ArqoraTech` }, aboutCopy[lang].description);

export function AboutView({ lang }: { lang: Lang }) {
  const c = aboutCopy[lang];
  const beliefs = beliefKeys.map((k) => reasons[lang].find((r) => r.key === k)!);
  const caps = capabilities[lang];
  const steps = processSteps[lang];
  const url = new URL(localePath(lang, "/about"), siteUrl).toString();

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: c.title,
      description: c.description,
      url,
      inLanguage: lang,
      about: {
        "@type": "Organization",
        name: site.name,
        alternateName: "ArqoraTech",
        slogan: "Intelligence, Architected.",
        url: siteUrl.toString(),
        parentOrganization: { "@type": "Organization", name: legal.operator },
        knowsAbout: caps.filter((g) => g.key !== "hospital").map((g) => g.title),
        location: offices.filter((o) => o.postal).map((o) => ({ "@type": "Place", name: `${site.name} ${o.label.en}`, address: { "@type": "PostalAddress", streetAddress: o.postal!.street, postalCode: o.postal!.postalCode, addressLocality: o.postal!.city, addressCountry: o.postal!.countryCode } })),
      },
    },
    breadcrumbLd(lang, c.label, "/about"),
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />

      <section id="top" data-theme="dark" className="ap-dark ap-hero" aria-labelledby="ab-title">
        <div className="ap-wrap ap-heroIn">
          <div>
            <Crumbs lang={lang} label={c.label} />
            <p className="ap-eyebrow">{c.eyebrow}</p>
            <h1 id="ab-title" className="ap-h1"><span>{c.h1a}</span> <em className="ap-gold">{c.h1b}</em></h1>
            <p className="ap-intro">{c.intro}</p>
            <div className="ap-ctas">
              <a href="#enquiry" className="ap-btn ap-btn-gold">{c.contact} <ArrowUpRight size={16} /></a>
              <Link href={localePath(lang, "/work")} className="ap-btn ap-btn-ghost">{workCopy[lang].label}</Link>
            </div>
            <ul className="ap-stats">
              {c.tiles.slice(0, 3).map(([n, l]) => <li key={l}><strong>{n}</strong><span>{l}</span></li>)}
            </ul>
          </div>
          <div className="ap-emblem" aria-hidden="true">
            <svg viewBox="0 0 400 500">
              <defs><linearGradient id="ap-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0cc" /><stop offset=".5" stopColor="#f0b55e" /><stop offset="1" stopColor="#b8782a" /></linearGradient></defs>
              {[190, 150, 112].map((r, i) => (
                <path key={r} className="ap-arch" pathLength={1} d={`M${200 - r} 490V${200 + (190 - r) * 0.6}A${r} ${r} 0 0 1 ${200 + r} ${200 + (190 - r) * 0.6}V490`} strokeWidth={i === 0 ? 1.6 : 1.1} strokeOpacity={0.9 - i * 0.2} />
              ))}
              <line x1="0" y1="490" x2="400" y2="490" stroke="url(#ap-g)" strokeOpacity=".55" />
              <text x="200" y="300" textAnchor="middle" className="ap-glyph" fill="currentColor" style={{ fontFamily: "var(--font-display)", fontSize: 64, letterSpacing: "-3px" }}>arqora</text>
            </svg>
            <div className="ap-emblemLabel"><strong>ArqoraTech</strong><span>India · Germany · USA</span></div>
          </div>
        </div>
      </section>

      {/* The name */}
      <section data-theme="dark" className="ap-dark ap-offers" aria-labelledby="ab-name">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.nameEyebrow}</p>
          <h2 id="ab-name" className="ap-h2"><span>{c.nameTitle}</span> <em className="ap-gold">{c.nameAccent}</em></h2>
          <div className="co-nameGrid">
            <div className="co-part ap-rise"><strong>{c.arq[0]}</strong><span>{c.arq[1]}</span><p>{c.arq[2]}</p></div>
            <span className="co-plus" aria-hidden="true">+</span>
            <div className="co-part ap-rise"><strong>{c.ora[0]}</strong><span>{c.ora[1]}</span><p>{c.ora[2]}</p></div>
          </div>
          <p className="co-pron">{c.pron}</p>
        </div>
      </section>

      {/* Story */}
      <section data-theme="dark" className="ap-dark ap-work" aria-labelledby="ab-story">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.storyEyebrow}</p>
          <h2 id="ab-story" className="ap-h2"><span>{c.storyTitle}</span> <em className="ap-gold">{c.storyAccent}</em></h2>
          <div className="co-story">
            <div className="ap-rise">{c.story.map((p) => <p key={p}>{p}</p>)}</div>
            <ul className="co-tiles ap-rise">{c.tiles.map(([n, l]) => <li key={l}><strong>{n}</strong><span>{l}</span></li>)}</ul>
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section data-theme="light" className="ap-caps" aria-labelledby="ab-believe">
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.believeEyebrow}</p>
          <h2 id="ab-believe" className="ap-h2"><span>{c.believeTitle}</span> <em className="ap-gold">{c.believeAccent}</em></h2>
          <ul className="co-beliefs">
            {beliefs.map((b, i) => (
              <li key={b.key} className="ap-rise"><b>{String(i + 1).padStart(2, "0")}</b><h3>{b.title}</h3><p>{b.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Disciplines */}
      <section data-theme="dark" className="ap-dark ap-offers" aria-labelledby="ab-disc">
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.discEyebrow}</p>
          <h2 id="ab-disc" className="ap-h2"><span>{c.discTitle}</span> <em className="ap-gold">{c.discAccent}</em></h2>
          <ul className="co-disc">
            {aspects[lang].map((a) => {
              const g = caps.find((x) => x.key === discKey[a.slug]);
              return (
                <li key={a.slug} className="ap-rise">
                  <Link href={localePath(lang, `/${a.slug}`)}>
                    <strong>{a.label}</strong>
                    <em>{g?.title}</em>
                    <p>{a.tagline}</p>
                    <span>{c.explore} <ArrowUpRight size={14} /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Method */}
      <section data-theme="dark" className="ap-dark ap-method" aria-labelledby="ab-method">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{c.methodEyebrow}</p>
          <h2 id="ab-method" className="ap-h2"><span>{c.methodTitle}</span> <em className="ap-gold">{c.methodAccent}</em></h2>
          <ol className="ap-steps">
            {steps.map((s) => <li key={s.key} className="ap-step ap-rise"><h3>{s.name}</h3><p>{s.tagline} {s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <Together lang={lang} eyebrow={c.contact} />
    </>
  );
}
