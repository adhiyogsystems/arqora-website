import { BedDouble, CalendarCheck, Check, FlaskConical, HeartPulse, LayoutDashboard, Pill, ReceiptText, Users, WifiOff } from "lucide-react";

import { HospitalMock } from "@/components/home/visuals";
import { Spotlight, Tilt } from "@/components/motion";
import { ButtonLink, Container, CtaBand, Eyebrow, PageHero } from "@/components/ui";
import { hospital, hospitalCopy } from "@/data/products";
import { homeText } from "@/data/home";
import type { Lang } from "@/i18n/config";
import { localePath, pageMetadata } from "@/i18n/config";
import { site, siteUrl } from "@/lib/site";

const moduleIcons = [HeartPulse, CalendarCheck, BedDouble, ReceiptText, Pill, FlaskConical, Users, LayoutDashboard];

const path = `/products/${hospital.slug}`;

export const hospitalMeta = (lang: Lang) => pageMetadata(lang, path, { absolute: hospitalCopy[lang].seoTitle }, hospitalCopy[lang].seoDescription);

const stagger = (i: number, step = 70) => ({ "--d": `${i * step}ms` }) as React.CSSProperties;

export function HospitalView({ lang }: { lang: Lang }) {
  const c = hospitalCopy[lang];
  const mock = homeText[lang].flagship.mock;
  const de = lang === "de";
  const url = new URL(localePath(lang, path), siteUrl).toString();
  const contact = `${localePath(lang, "/contact")}?service=${hospital.slug}`;

  const productLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: hospital.name,
    applicationCategory: "HealthApplication",
    applicationSubCategory: "Hospital management system",
    operatingSystem: "Web, Windows, Android, iOS",
    description: c.seoDescription,
    url,
    inLanguage: lang,
    featureList: c.modules.map(([t]) => t),
    publisher: { "@type": "Organization", name: site.name, url: siteUrl.toString() },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: de ? "Startseite" : "Home", p: "/" },
      { name: hospital.name, p: path },
    ].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: new URL(localePath(lang, it.p), siteUrl).toString() })),
  };

  return (
    <>
      {[productLd, faqLd, crumbs].map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <PageHero eyebrow={c.eyebrow} title={c.title} accent={c.accent} intro={c.intro} />

      <section data-theme="dark" className="relative -mt-12 bg-white pb-6 sm:-mt-16">
        <Container>
          <div className="flex flex-wrap gap-3 pb-10 pt-2 sm:pb-14">
            <ButtonLink href={contact}>{c.cta}</ButtonLink>
            <ButtonLink href={localePath(lang, "/contact")} variant="ghost">{c.cta2}</ButtonLink>
          </div>
          <div data-reveal>
            <Tilt max={4}>
              <HospitalMock t={mock} />
            </Tilt>
          </div>
        </Container>
      </section>

      <section data-theme="light" className="bg-white py-24 sm:py-32">
        <Container>
          <Eyebrow>{de ? "module" : "modules"}</Eyebrow>
          <h2 data-reveal className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl">{c.modulesTitle}</h2>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.modules.map(([title, text], i) => {
              const Icon = moduleIcons[i];
              return (
                <div key={title} data-reveal style={stagger(i % 4)} className="rounded-[1.75rem] bg-mist p-6 transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand shadow-sm"><Icon size={20} /></span>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section data-theme="dark" className="bg-white pb-6">
        <Spotlight className="mx-3 overflow-hidden rounded-[2.5rem] bg-night py-20 text-white sm:mx-6 sm:rounded-[3.5rem] sm:py-28">
          <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 opacity-70" />
          <Container className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow light>{c.offlineEyebrow}</Eyebrow>
              <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
                {c.offlineTitle} <span className="text-gradient">{c.offlineAccent}</span>
              </h2>
              <p data-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-mute">{c.offlineText}</p>
            </div>
            <ul className="space-y-3">
              {c.offlinePoints.map((p, i) => (
                <li key={p} data-reveal style={stagger(i)} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-saffron text-night">{i === 0 ? <WifiOff size={13} /> : <Check size={13} strokeWidth={3} />}</span>
                  {p}
                </li>
              ))}
            </ul>
          </Container>
        </Spotlight>
      </section>

      <section data-theme="light" className="bg-white py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>{c.forEyebrow}</Eyebrow>
            <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">{c.forTitle}</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {c.forItems.map((x, i) => (
                <span key={x} data-reveal style={stagger(i, 50)} className="rounded-full bg-cream px-4 py-2 font-medium">{x}</span>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>{de ? "ablauf" : "rollout"}</Eyebrow>
            <h2 data-reveal className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{c.stepsTitle}</h2>
            <ol className="mt-8 border-b border-ink/10">
              {c.steps.map(([t, d], i) => (
                <li key={t} data-reveal style={stagger(i)} className="flex gap-5 border-t border-ink/10 py-5">
                  <span className="font-display text-sm tabular-nums text-saffron">0{i + 1}</span>
                  <div>
                    <p className="font-display text-lg font-semibold">{t}</p>
                    <p className="mt-1 text-ink-soft">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section data-theme="light" className="bg-cream py-24 sm:py-28">
        <Container className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em]">{de ? "häufige fragen" : "common questions"}</h2>
          </div>
          <div className="border-b border-ink/10">
            {c.faqs.map((f) => (
              <details key={f.q} className="group border-t border-ink/10">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-display text-lg font-medium">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-transform duration-300 group-open:rotate-45 group-open:bg-night group-open:text-white">+</span>
                </summary>
                <p className="max-w-3xl pb-6 leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section data-theme="light" className="bg-white py-20">
        <Container className="text-center">
          <h2 data-reveal className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{c.earlyTitle}</h2>
          <p data-reveal className="mx-auto mt-4 max-w-xl text-ink-soft">{c.earlyText}</p>
          <div data-reveal className="mt-8"><ButtonLink href={contact}>{c.cta}</ButtonLink></div>
        </Container>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
