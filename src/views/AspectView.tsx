import "@/components/aspect/aspect.css";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { processSteps } from "@/components/home/Process";
import { SectionNav } from "@/components/home/SectionNav";
import { Together } from "@/components/home/Together";
import { Visual } from "@/components/home/Visual";
import { ScrollProgress } from "@/components/motion";
import { aspectFaqs, aspectPageUi, aspectSetup } from "@/data/aspectExtras";
import { aspectUi, aspects, getAspect } from "@/data/aspects";
import { capabilities } from "@/data/capabilities";
import { getVentures } from "@/data/journey";
import type { Lang } from "@/i18n/config";
import { localePath, pageMetadata } from "@/i18n/config";
import { site, siteUrl } from "@/lib/site";

export const aspectMeta = (lang: Lang, slug: string) => {
  const a = getAspect(lang, slug);
  return a ? pageMetadata(lang, `/${a.slug}`, { absolute: `${a.seoTitle} | ArqoraTech` }, a.seoDescription) : {};
};

/** Line glyph inside the arch emblem, one per discipline. */
const glyphs: Record<string, React.ReactNode> = {
  build: <><path d="M8 12h32v24H8z" /><path d="M8 18h32M19 26l-4 3 4 3M29 26l4 3-4 3" /></>,
  ai: <><circle cx="24" cy="24" r="6" /><path d="M24 6v8M24 34v8M6 24h8M34 24h8M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6" /></>,
  grow: <><path d="M8 38l10-10 7 6 15-18" /><path d="M31 16h9v9" /><path d="M6 42h36" /></>,
  advise: <><path d="M24 6 42 16 24 26 6 16z" /><path d="M6 24l18 10 18-10M6 32l18 10 18-10" /></>,
};

function Emblem({ slug, title, count }: { slug: string; title: string; count: string }) {
  return (
    <div className="ap-emblem" aria-hidden="true">
      <svg viewBox="0 0 400 500">
        <defs>
          <linearGradient id="ap-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0cc" /><stop offset=".5" stopColor="#f0b55e" /><stop offset="1" stopColor="#b8782a" /></linearGradient>
        </defs>
        {[190, 150, 112].map((r, i) => (
          <path key={r} className="ap-arch" pathLength={1} d={`M${200 - r} 490V${200 + (190 - r) * 0.6}A${r} ${r} 0 0 1 ${200 + r} ${200 + (190 - r) * 0.6}V490`} strokeWidth={i === 0 ? 1.6 : 1.1} strokeOpacity={0.9 - i * 0.2} />
        ))}
        <line x1="0" y1="490" x2="400" y2="490" stroke="url(#ap-g)" strokeOpacity=".55" />
        <g className="ap-glyph" transform="translate(152 196) scale(2)" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{glyphs[slug]}</g>
      </svg>
      <div className="ap-emblemLabel"><strong>{title}</strong><span>{count}</span></div>
    </div>
  );
}

/** Build, AI, Grow and Advise: opening, offerings, full capability list, real work, method, questions, contact. */
export function AspectView({ lang, slug }: { lang: Lang; slug: string }) {
  const a = getAspect(lang, slug)!;
  const ui = aspectUi[lang];
  const pu = aspectPageUi[lang];
  const setup = aspectSetup[a.slug];
  const list = aspects[lang];
  const next = list[(list.findIndex((x) => x.slug === a.slug) + 1) % list.length];
  const groups = capabilities[lang].filter((g) => setup.caps.includes(g.key));
  const main = groups[0];
  const ventures = getVentures(lang).filter((v) => setup.ventures.includes(v.slug)).sort((x, y) => setup.ventures.indexOf(x.slug) - setup.ventures.indexOf(y.slug));
  const faqs = aspectFaqs[lang][a.slug];
  const steps = processSteps[lang];
  const url = new URL(localePath(lang, `/${a.slug}`), siteUrl).toString();
  const home = lang === "de" ? "Startseite" : "Home";
  const capCount = `${groups.reduce((n, g) => n + g.items.length, 0)} ${lang === "de" ? "Leistungen" : "capabilities"}`;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: a.seoTitle,
      description: a.seoDescription,
      url,
      serviceType: main.title,
      provider: { "@type": "Organization", name: site.name, url: siteUrl.toString() },
      areaServed: ["IN", "DE", "US"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: main.title,
        itemListElement: [...a.sections.map((s) => s.title), ...groups.flatMap((g) => g.items)].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: home, path: "/" },
        { name: a.label, path: `/${a.slug}` },
      ].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: new URL(localePath(lang, it.path), siteUrl).toString() })),
    },
  ];

  return (
    <>
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <ScrollProgress />
      <SectionNav items={[...a.sections.map((s) => ({ id: s.id, label: s.nav })), { id: "together", label: pu.contactNav }]} />

      {/* Opening */}
      <section id="top" data-theme="dark" className="ap-dark ap-hero" aria-labelledby="ap-title">
        <div className="ap-wrap ap-heroIn">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="ap-crumbs">
                <li><Link href={localePath(lang, "/")}>{home}</Link></li>
                <li aria-current="page">{a.label}</li>
              </ol>
            </nav>
            <p className="ap-eyebrow">{main.title}</p>
            <h1 id="ap-title" lang={lang} className="ap-h1"><span>{a.title}</span> <em className="ap-gold">{a.accent}</em></h1>
            <p className="ap-intro">{a.intro}</p>
            <div className="ap-ctas">
              <a href="#enquiry" className="ap-btn ap-btn-gold">{lang === "de" ? "Projekt starten" : "Start a project"} <ArrowUpRight size={16} /></a>
              <a href={`#${a.sections[0].id}`} className="ap-btn ap-btn-ghost">{pu.offerings}</a>
            </div>
            <ul className="ap-jump">
              {a.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.nav}</a></li>)}
            </ul>
            <ul className="ap-stats">
              {pu.stats.map(([n, l]) => <li key={l}><strong>{n}</strong><span>{l}</span></li>)}
            </ul>
          </div>
          <Emblem slug={a.slug} title={a.label} count={capCount} />
        </div>
      </section>

      {/* Offerings */}
      <section data-theme="dark" className="ap-dark ap-offers" aria-labelledby="ap-offers">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{pu.offerings}</p>
          <h2 id="ap-offers" className="ap-h2"><span>{a.tagline}</span></h2>
          <div className="ap-rows">
            {a.sections.map((s, i) => {
              const href = s.href ? localePath(lang, s.href) : "#enquiry";
              return (
                <article key={s.id} id={s.id} className="ap-row">
                  <div className="ap-rowText ap-rise">
                    <p className="ap-num"><b>{String(i + 1).padStart(2, "0")}</b><i aria-hidden="true" />{s.nav}</p>
                    <h3 className="ap-rowTitle">{s.title}</h3>
                    <p className="ap-hook">{s.hook}</p>
                    <p className="ap-persona"><b>{ui.forLabel}</b>{s.persona}</p>
                    <ul className="ap-points">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    <a href={href} className="ap-link">{s.cta ?? ui.start} <ArrowUpRight size={16} /></a>
                  </div>
                  <div className="ap-frame ap-rise"><Visual kind={s.visual} lang={lang} /></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full capability list */}
      <section data-theme="light" className="ap-caps" aria-labelledby="ap-caps">
        <div className="ap-wrap">
          <p className="ap-eyebrow">{pu.capsEyebrow}</p>
          <h2 id="ap-caps" className="ap-h2"><span>{pu.capsTitle}</span> <em className="ap-gold">{pu.capsAccent}</em></h2>
          <div className="ap-groups" data-n={groups.length}>
            {groups.map((g) => (
              <div key={g.key} className="ap-group ap-rise">
                <h3>{g.title}</h3>
                <p>{g.line}</p>
                <ul className="ap-chips">{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real work */}
      <section data-theme="dark" className="ap-dark ap-work" aria-labelledby="ap-work">
        <div className="ap-wrap">
          <p className="ap-eyebrow">{pu.workEyebrow}</p>
          <h2 id="ap-work" className="ap-h2"><span>{pu.workTitle}</span> <em className="ap-gold">{pu.workAccent}</em></h2>
          <ul className="ap-cards">
            {ventures.map((v) => {
              const body = (
                <>
                  <div className="ap-shot">
                    {v.image ? <Image src={v.image} alt={`${v.name}: ${v.sector}`} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" /> : <span className="ap-blue" aria-hidden="true">{v.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span>}
                  </div>
                  <div className="ap-cardBody">
                    <span className="ap-stage" data-s={v.stage}>{v.tag ?? pu.stage[v.stage]}</span>
                    <h3>{v.name}</h3>
                    <p className="ap-sector">{v.sector}</p>
                    <p>{v.line}</p>
                    {v.url && <span className="ap-visit">{pu.visit} <ArrowUpRight size={14} /></span>}
                  </div>
                </>
              );
              return (
                <li key={v.slug} className="ap-rise">
                  {v.url ? <a href={v.url} target="_blank" rel="noopener" className="ap-card">{body}</a> : <div className="ap-card">{body}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Method */}
      <section data-theme="dark" className="ap-dark ap-method" aria-labelledby="ap-method">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{pu.methodEyebrow}</p>
          <h2 id="ap-method" className="ap-h2"><span>{pu.methodTitle}</span> <em className="ap-gold">{pu.methodAccent}</em></h2>
          <p className="ap-lead">{pu.methodLead}</p>
          <ol className="ap-steps">
            {steps.map((s) => (
              <li key={s.key} className="ap-step ap-rise"><h3>{s.name}</h3><p>{s.tagline} {s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Questions */}
      <section data-theme="dark" className="ap-dark ap-faq" aria-labelledby="ap-faq">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{pu.faqEyebrow}</p>
          <h2 id="ap-faq" className="ap-h2"><span>{pu.faqTitle}</span></h2>
          <div className="ap-qs">
            {faqs.map((f, i) => (
              <details key={f.q} className="ap-q" open={i === 0}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Next discipline */}
      <section data-theme="dark" className="ap-dark ap-next" aria-label={pu.next}>
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap">
          <p className="ap-eyebrow">{pu.next}</p>
          <div>
            <Link href={localePath(lang, `/${next.slug}`)} className="ap-nextLink"><span className="ap-gold">{next.label}</span><ArrowUpRight /></Link>
          </div>
          <p className="ap-nextTag">{next.tagline}</p>
          <div className="ap-others">
            {list.filter((x) => x.slug !== a.slug && x.slug !== next.slug).map((x) => (
              <Link key={x.slug} href={localePath(lang, `/${x.slug}`)} className="ap-btn ap-btn-ghost">{x.label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact: same form, offices and final call to action as the home page */}
      <Together lang={lang} eyebrow={pu.contactEyebrow} interest={setup.interest} />
    </>
  );
}
