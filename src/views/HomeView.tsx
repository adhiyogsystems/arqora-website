import { ArrowUpRight, BarChart3, Bot, Check, Compass, Database, Globe2, Landmark, MapPin, Smartphone, WifiOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Faq } from "@/components/Faq";
import { DemoSwitcher, type DemoItem } from "@/components/home/DemoSwitcher";
import { HospitalMock, OrbitDiagram } from "@/components/home/visuals";
import { Counter, Magnetic, Parallax, RotatingWords, ScrollProgress, Spotlight, Tilt } from "@/components/motion";
import { ButtonLink, Container, CtaBand, Eyebrow } from "@/components/ui";
import { faqs } from "@/data/faq";
import { homeText } from "@/data/home";
import { getProjects } from "@/data/projects";
import { hospital } from "@/data/products";
import { liveServices } from "@/data/services";
import { niches } from "@/demo/niches";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { dict } from "@/i18n/dict";
import { deLabels } from "@/views/TemplatesView";

/** Order of business types in the demo switcher: the most common first. */
const demoOrder = ["restaurant", "salon", "clinic", "gym", "hotel", "bakery", "school", "supermarket", "coaching", "bookshop"];

export function HomeView({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const h = homeText[lang];
  const projects = getProjects(lang);
  const contact = localePath(lang, "/contact");
  const service = (slug: string) => localePath(lang, `/services/${slug}`);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqs[lang].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const demoItems: DemoItem[] = demoOrder
    .map((slug) => niches.find((n) => n.slug === slug)!)
    .map((n) => ({
      slug: n.slug,
      label: lang === "de" ? deLabels[n.slug] : n.label,
      name: n.defaultName,
      icon: n.icon,
      accent: n.colors.accent,
      onAccent: n.colors.onAccent,
      feature: h.demo.feature[n.feature.type],
      points: lang === "en" ? n.highlights.map((x) => x[0]) : [],
    }));

  const stagger = (i: number, step = 80) => ({ "--d": `${i * step}ms` }) as React.CSSProperties;

  const serviceIcons: Record<string, typeof Globe2> = {
    websites: Globe2,
    apps: Smartphone,
    "crm-software": Database,
    "data-automation": BarChart3,
    "ai-automation": Bot,
    "google-growth": MapPin,
    consulting: Compass,
    "government-projects": Landmark,
  };
  const pillarTones = [
    "bg-night text-white",
    "bg-[#e9ecff] text-ink",
    "bg-[#fdf1e4] text-ink",
    "bg-[#e3f7ea] text-ink",
  ];
  const product = localePath(lang, `/products/${hospital.slug}`);
  const early = `${contact}?service=${hospital.slug}`;

  return (
    <>
      <ScrollProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <Spotlight className="overflow-hidden rounded-b-[2.5rem] bg-night text-white sm:rounded-b-[4rem]">
        <section data-theme="dark" className="relative">
          <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0" />
          <div aria-hidden="true" className="grid-fade pointer-events-none absolute inset-0" />

          <Container className="relative grid items-center gap-10 pb-16 pt-32 sm:pt-40 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6 lg:pb-24">
            <div>
              <p className="word shine inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur">
                <span className="pulse-ring h-2 w-2 rounded-full bg-[#25d366]" />
                {h.hero.badge}
              </p>
              <h1 lang={lang} className="word mt-7 font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] [hyphens:auto] sm:text-6xl lg:text-[4.3rem]" style={{ "--i": 2 } as React.CSSProperties}>
                {h.hero.title} <span className="text-gradient">{h.hero.accent}</span>
              </h1>
              <p className="word mt-6 font-display text-xl font-medium text-white/90 sm:text-2xl" style={{ "--i": 4 } as React.CSSProperties}>
                {h.hero.lead} <RotatingWords words={h.hero.words} className="text-gradient" />
              </p>
              <p className="word mt-5 max-w-xl text-lg leading-relaxed text-mute" style={{ "--i": 6 } as React.CSSProperties}>
                {h.hero.intro}
              </p>
              <div className="word mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--i": 8 } as React.CSSProperties}>
                <Magnetic><ButtonLink href={contact} variant="light">{h.hero.cta}</ButtonLink></Magnetic>
                <Magnetic><ButtonLink href={product} variant="ghost-light">{h.hero.cta2}</ButtonLink></Magnetic>
              </div>
            </div>
            <div className="word" style={{ "--i": 5 } as React.CSSProperties}>
              <OrbitDiagram labels={h.hero.orbit} />
            </div>
          </Container>

          <Container className="relative pb-12">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(h.hero.stats as [number, string, string][]).map(([n, suffix, label]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur">
                  <dt className="font-display text-3xl font-semibold sm:text-4xl">
                    <Counter to={n} suffix={suffix} />
                  </dt>
                  <dd className="mt-0.5 text-sm text-mute">{label}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      </Spotlight>

      {/* Capability ticker */}
      <div aria-hidden="true" className="overflow-hidden border-b border-ink/10 bg-white py-5">
        <div className="marquee gap-0">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center">
              {h.marquee.map((m) => (
                <li key={m} className="flex items-center whitespace-nowrap font-display text-lg font-medium text-ink/70 sm:text-xl">
                  <span className="mx-6 h-1.5 w-1.5 rounded-full bg-saffron" />
                  {m}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Four pillars: cards pin and stack as you scroll */}
      <section data-theme="light" className="bg-white py-24 sm:py-32">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow>{h.pillars.eyebrow}</Eyebrow>
            <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
              {h.pillars.title} <span className="text-gradient-dark">{h.pillars.accent}</span>
            </h2>
            <p data-reveal className="mt-5 text-lg text-ink-soft">{h.pillars.text}</p>
          </div>

          <div className="mt-14 space-y-5 lg:space-y-8">
            {h.pillars.items.map((p, i) => (
              <Link
                key={p.slug}
                href={service(p.slug)}
                style={{ "--i": i } as React.CSSProperties}
                className={`stack-card group block overflow-hidden rounded-[2rem] p-7 shadow-[0_30px_70px_-40px_rgba(14,18,34,0.55)] sm:rounded-[2.5rem] sm:p-12 ${pillarTones[i]}`}
              >
                <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${i === 0 ? "text-mute" : "text-ink-soft"}`}>{p.tag}</p>
                    <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">{p.title}</h3>
                    <p className={`mt-4 max-w-xl text-lg leading-relaxed ${i === 0 ? "text-white/75" : "text-ink-soft"}`}>{p.text}</p>
                    <span className={`mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${i === 0 ? "bg-white text-night group-hover:bg-saffron" : "bg-night text-white group-hover:bg-brand"}`}>
                      {h.pillars.learn} <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                    {p.points.map((pt) => (
                      <li key={pt} className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-medium ${i === 0 ? "bg-white/10" : "bg-white/80"}`}>
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-saffron text-night"><Check size={13} strokeWidth={3} /></span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Flagship: hospital management software */}
      <section data-theme="dark" className="bg-white pb-6">
        <Spotlight className="mx-3 overflow-hidden rounded-[2.5rem] bg-night py-20 text-white sm:mx-6 sm:rounded-[3.5rem] sm:py-28">
          <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 opacity-80" />
          <Container className="relative">
            <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <span className="shine inline-flex items-center gap-2 rounded-full bg-saffron px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-night">{h.flagship.badge}</span>
                <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.04em] sm:text-6xl">
                  {h.flagship.title} <span className="text-gradient">{h.flagship.accent}</span>
                </h2>
                <p data-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-mute">{h.flagship.text}</p>
                <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={early} variant="light">{h.flagship.cta}</ButtonLink>
                  <ButtonLink href={product} variant="ghost-light">{h.flagship.cta2}</ButtonLink>
                </div>
                <p data-reveal className="mt-5 flex items-center gap-2 text-sm text-mute"><WifiOff size={14} className="text-saffron" /> {h.flagship.note}</p>
              </div>
              <Parallax speed={-0.05}>
                <div data-reveal>
                  <Tilt max={5}>
                    <HospitalMock t={h.flagship.mock} />
                  </Tilt>
                </div>
              </Parallax>
            </div>

            <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {h.flagship.features.map(([title, text], i) => (
                <li key={title} data-reveal style={stagger(i % 3)} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:bg-white/[0.09]">
                  <h3 className="font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Spotlight>
      </section>

      {/* Every service */}
      <section data-theme="light" className="bg-white py-24 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>{h.catalog.eyebrow}</Eyebrow>
              <h2 data-reveal className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
                {h.catalog.title} <span className="text-gradient-dark">{h.catalog.accent}</span>
              </h2>
            </div>
            <div data-reveal><ButtonLink href={localePath(lang, "/services")} variant="ghost">{h.catalog.all}</ButtonLink></div>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {liveServices(lang).map((sv, i) => {
              const Icon = serviceIcons[sv.slug] ?? Globe2;
              return (
                <div key={sv.slug} data-reveal style={stagger(i % 4)}>
                  <Tilt max={6} className="h-full rounded-[1.75rem]">
                    <Link href={service(sv.slug)} className="group flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-mist p-6 transition-colors hover:border-night hover:bg-white">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-sm transition-colors group-hover:bg-night group-hover:text-white"><Icon size={22} /></span>
                      <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">{sv.title}</h3>
                      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{sv.short}</p>
                      <span className="mt-5 flex items-center gap-1.5 text-sm font-semibold">{h.pillars.learn} <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                    </Link>
                  </Tilt>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section data-theme="light" className="bg-cream py-24 sm:py-28">
        <Container>
          <Eyebrow>{h.industries.eyebrow}</Eyebrow>
          <h2 data-reveal className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            {h.industries.title} <span className="text-gradient-dark">{h.industries.accent}</span>
          </h2>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {h.industries.items.map(([title, text], i) => (
              <div key={title} data-reveal style={stagger(i % 3)} className="rounded-[1.75rem] bg-white p-6 shadow-[0_20px_50px_-35px_rgba(14,18,34,0.45)]">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Small business: live demos and the starter price */}
      <section id="demos" data-theme="light" className="scroll-mt-20 bg-white py-24 sm:py-32">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex rounded-full bg-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">{h.packages ? h.packages.eyebrow : h.demo.eyebrow}</p>
            <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
              {h.demo.title} <span className="text-gradient-dark">{h.demo.accent}</span>
            </h2>
            <p data-reveal className="mt-5 text-lg text-ink-soft">{h.demo.text}</p>
          </div>
          <div data-reveal className="mt-14">
            <DemoSwitcher items={demoItems} t={h.demo} getHref={contact} />
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={localePath(lang, "/templates")} variant="ghost">{h.demo.all}</ButtonLink>
            {h.packages && <ButtonLink href="/pricing">{h.packages.cta}</ButtonLink>}
          </div>
          {h.packages && (
            <p data-reveal className="mx-auto mt-8 max-w-xl text-center text-ink-soft">
              <span className="font-display font-semibold text-ink">{h.packages.title} {h.packages.accent}</span> {h.packages.text}
            </p>
          )}
        </Container>
      </section>

      {/* Work: dark rounded panel inset on the page */}
      <section data-theme="dark" className="bg-white pb-6">
        <div className="mx-3 overflow-hidden rounded-[2.5rem] bg-night py-20 text-white sm:mx-6 sm:rounded-[3.5rem] sm:py-28">
          <Container>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow light>{h.work.eyebrow}</Eyebrow>
                <h2 data-reveal className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
                  {h.work.title} <span className="text-gradient">{h.work.accent}</span>
                </h2>
              </div>
              <div data-reveal>
                <ButtonLink href={localePath(lang, "/work")} variant="ghost-light">{h.work.all}</ButtonLink>
              </div>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              {projects.map((p, i) => (
                <a
                  key={p.slug}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-reveal
                  style={stagger(i)}
                  className={`group overflow-hidden rounded-[2rem] bg-night-2 ring-1 ring-white/10 transition-colors hover:ring-white/30 ${i === 0 ? "lg:col-span-2" : ""}`}
                >
                  <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/9] sm:aspect-[2.2/1]" : "aspect-[16/9]"}`}>
                    {p.image && (
                      <Image
                        src={p.image}
                        alt={`${p.name} website`}
                        fill
                        sizes={i === 0 ? "(min-width: 1024px) 1100px, 94vw" : "(min-width: 1024px) 540px, 94vw"}
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-4 p-6">
                    <div>
                      <p className="text-sm text-mute">{p.category}</p>
                      <h3 className="mt-1 font-display text-2xl font-semibold">{p.name}</h3>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-night transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </Container>
        </div>
      </section>

      {/* How we work */}
      <section data-theme="light" className="bg-white py-24 sm:py-32">
        <Container>
          <div className="text-center"><Eyebrow>{h.trust.eyebrow}</Eyebrow></div>
          <h2 data-reveal className="mx-auto mt-6 max-w-3xl text-center font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
            {h.trust.title} <span className="text-gradient-dark">{h.trust.accent}</span>
          </h2>
          <ol className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {h.trust.steps.map(([title, text], i) => (
              <li key={title} data-reveal style={stagger(i, 90)} className={`relative overflow-hidden rounded-[1.75rem] p-6 sm:rounded-[2rem] sm:p-7 ${["bg-cream", "bg-[#e9ecff]", "bg-[#e3f7ea]", "bg-[#fdf1e4]"][i]}`}>
                <span className="font-display text-5xl font-semibold leading-none text-ink/10 sm:text-6xl">0{i + 1}</span>
                <h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Ways to work together */}
      <section data-theme="light" className="bg-cream py-24 sm:py-32">
        <Container>
          <Eyebrow>{t.models.eyebrow}</Eyebrow>
          <h2 data-reveal className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] [hyphens:auto] sm:text-6xl">{t.models.title}</h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {t.models.items.map((m, i) => (
              <div key={m.title} data-reveal style={stagger(i, 90)} className="rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-45px_rgba(14,18,34,0.4)]">
                <span className="rounded-full bg-saffron-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">{m.tag}</span>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em]">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{m.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Global: our offices, compact */}
      <section data-theme="light" className="bg-white py-24 sm:py-28">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>{h.global.eyebrow}</Eyebrow>
            <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              {h.global.title} <span className="text-gradient-dark">{h.global.accent}</span>
            </h2>
            <p data-reveal className="mt-5 max-w-md text-lg text-ink-soft">{t.global.text}</p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {t.global.points.map(([k, v], i) => (
              <div key={k} data-reveal style={stagger(i, 70)} className={`rounded-[1.75rem] p-6 ${i === 0 ? "bg-night text-white" : i === 3 ? "bg-saffron text-night" : "bg-mist"}`}>
                <dt className="font-display text-2xl font-semibold capitalize">{k}</dt>
                <dd className={`mt-1 text-sm ${i === 0 ? "text-mute" : i === 3 ? "text-night/75" : "text-ink-soft"}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* FAQ */}
      <section data-theme="light" className="bg-cream py-24 sm:py-32">
        <Container className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <Eyebrow>{t.faqSection.eyebrow}</Eyebrow>
            <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              {t.faqSection.title}
            </h2>
            <p data-reveal className="mt-5 max-w-xs text-ink-soft">{t.faqSection.side}</p>
          </div>
          <Faq lang={lang} />
        </Container>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
