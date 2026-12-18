import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

import { SectionNav } from "@/components/home/SectionNav";
import { Visual } from "@/components/home/Visual";
import { Parallax, ScrollProgress } from "@/components/motion";
import { ButtonLink, Container, CtaBand } from "@/components/ui";
import { aspectUi, aspects, getAspect } from "@/data/aspects";
import type { Lang } from "@/i18n/config";
import { localePath, pageMetadata } from "@/i18n/config";
import { site, siteUrl } from "@/lib/site";

export const aspectMeta = (lang: Lang, slug: string) => {
  const a = getAspect(lang, slug);
  return a ? pageMetadata(lang, `/${a.slug}`, { absolute: `${a.seoTitle} | Arqora` }, a.seoDescription) : {};
};

const glows = ["bg-[radial-gradient(circle,rgba(140,155,255,0.3),transparent_62%)]", "bg-[radial-gradient(circle,rgba(240,160,75,0.24),transparent_62%)]", "bg-[radial-gradient(circle,rgba(201,167,255,0.28),transparent_62%)]"];

export function AspectView({ lang, slug }: { lang: Lang; slug: string }) {
  const a = getAspect(lang, slug)!;
  const ui = aspectUi[lang];
  const list = aspects[lang];
  const next = list[(list.findIndex((x) => x.slug === a.slug) + 1) % list.length];
  const contact = (extra = "") => `${localePath(lang, "/contact")}?service=${a.service}${extra}`;
  const url = new URL(localePath(lang, `/${a.slug}`), siteUrl).toString();

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: a.seoTitle,
      description: a.seoDescription,
      url,
      inLanguage: lang,
      isPartOf: { "@type": "WebSite", name: site.name, url: siteUrl.toString() },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: a.sections.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, description: s.hook, url: `${url}#${s.id}` })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: lang === "de" ? "Startseite" : "Home", path: "/" },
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
      <SectionNav items={a.sections.map((s) => ({ id: s.id, label: s.nav }))} />

      {/* Opening: the whole screen is the headline */}
      <section id="top" data-theme="dark" className="panel relative flex flex-col justify-center overflow-hidden bg-night text-white">
        <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="grid-fade pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className={`orb pointer-events-none absolute -right-40 -top-40 h-[46rem] w-[46rem] rounded-full ${glows[0]}`} />
        <Container className="relative pb-24 pt-32">
          <p className="word text-xs font-semibold uppercase tracking-[0.26em] text-mute">{a.eyebrow}</p>
          <h1 lang={lang} className="word mt-5 max-w-5xl font-display text-5xl font-semibold leading-[1] tracking-[-0.045em] [hyphens:auto] sm:text-7xl lg:text-[6.5rem]" style={{ "--i": 2 } as React.CSSProperties}>
            {a.title} <span className="text-gradient">{a.accent}</span>
          </h1>
          <p className="word mt-7 max-w-xl text-lg leading-relaxed text-mute sm:text-xl" style={{ "--i": 5 } as React.CSSProperties}>{a.intro}</p>
          <ul className="fade-in mt-10 flex flex-wrap gap-2 [animation-delay:0.6s]">
            {a.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur transition-colors hover:bg-white hover:text-night">
                  {s.nav} <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>
        </Container>
        <a href={`#${a.sections[0].id}`} className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/60 hover:text-white">
          {ui.scroll}
          <span className="h-8 w-px animate-pulse bg-gradient-to-b from-white/60 to-transparent" />
        </a>
      </section>

      {/* One full screen per offering */}
      {a.sections.map((s, i) => {
        const flip = i % 2 === 1;
        const href = s.href ? localePath(lang, s.href) : contact(`&idea=${encodeURIComponent(s.title)}`);
        return (
          <section key={s.id} id={s.id} data-theme="dark" className="panel relative flex items-center overflow-hidden bg-night pb-24 pt-40 text-white sm:py-28">
            <div aria-hidden="true" className={`orb pointer-events-none absolute ${flip ? "-left-40" : "-right-40"} top-0 h-[40rem] w-[40rem] rounded-full ${glows[(i + 1) % 3]}`} />
            <div aria-hidden="true" className="grid-fade pointer-events-none absolute inset-0 opacity-60" />
            <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className={flip ? "lg:order-2" : ""}>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-mute">
                  <span className="font-display text-2xl tracking-normal text-white/25">0{i + 1}</span>
                  <span className="h-px w-8 bg-gradient-to-r from-iris to-saffron" />
                  {s.nav}
                </p>
                <h2 data-reveal className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-6xl">{s.title}</h2>
                <p data-reveal className="mt-4 text-lg text-white/80 sm:text-xl">{s.hook}</p>
                <p data-reveal className="mt-6 inline-flex items-center gap-2 rounded-full bg-saffron/15 px-4 py-2 text-sm font-medium text-saffron">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em]">{ui.forLabel}</span> {s.persona}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {s.points.map((p, pi) => (
                    <li key={p} data-reveal style={{ "--d": `${pi * 80}ms` } as React.CSSProperties} className="flex items-center gap-3 text-[15px] text-white/85 sm:text-base">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-saffron"><Check size={12} strokeWidth={3} /></span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div data-reveal className="mt-9">
                  <ButtonLink href={href} variant="light">{s.cta ?? ui.start}</ButtonLink>
                </div>
              </div>
              <Parallax speed={flip ? 0.04 : -0.04}>
                <div data-reveal>
                  <Visual kind={s.visual} lang={lang} />
                </div>
              </Parallax>
            </Container>
          </section>
        );
      })}

      {/* On to the next aspect */}
      <section data-theme="dark" className="panel relative flex items-center overflow-hidden bg-night text-white">
        <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 opacity-80" />
        <Container className="relative py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-mute">{ui.next}</p>
          <Link href={localePath(lang, `/${next.slug}`)} className="group mt-4 inline-block font-display text-6xl font-semibold tracking-[-0.05em] sm:text-8xl">
            <span className="text-gradient">{next.label}</span>
            <ArrowUpRight className="ml-3 inline-block h-10 w-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-16 sm:w-16" />
          </Link>
          <p className="mx-auto mt-5 max-w-md text-lg text-mute">{next.tagline}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {list.filter((x) => x.slug !== a.slug && x.slug !== next.slug).map((x) => (
              <ButtonLink key={x.slug} href={localePath(lang, `/${x.slug}`)} variant="ghost-light">{x.label}</ButtonLink>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
