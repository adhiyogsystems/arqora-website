import { ArrowUpRight, BarChart3, Bot, Camera, Check, Compass, Database, Globe2, Landmark, Megaphone, MapPin, Palette, Search, Share2, Smartphone, Star, WifiOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Faq } from "@/components/Faq";
import { DemoSwitcher, type DemoItem } from "@/components/home/DemoSwitcher";
import { BrowserFrame, PhoneFrame } from "@/components/home/frames";
import { Logo3DClient } from "@/components/home/Logo3DClient";
import { IdeaBox, PanelNav } from "@/components/home/PanelUI";
import { HospitalMock } from "@/components/home/visuals";
import { Magnetic, Parallax, RotatingWords, ScrollProgress, Tilt } from "@/components/motion";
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
const panelIds = ["p-home", "p-build", "p-ai", "p-grow", "p-hospital", "p-advise"];
const marketingIcons = [Search, Megaphone, Share2, Globe2, Camera, Star, Palette, MapPin];

const glows = {
  iris: "bg-[radial-gradient(circle,rgba(140,155,255,0.32),transparent_62%)]",
  violet: "bg-[radial-gradient(circle,rgba(201,167,255,0.3),transparent_62%)]",
  saffron: "bg-[radial-gradient(circle,rgba(240,160,75,0.28),transparent_62%)]",
};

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

  const pn = h.panels;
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
  const product = localePath(lang, `/products/${hospital.slug}`);
  const early = `${contact}?service=${hospital.slug}`;

  return (
    <>
      <ScrollProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PanelNav ids={panelIds} labels={pn.nav} scrollLabel={pn.scroll} />

      {/* 1 · Hero: the 3D logo fills the screen, everything is visible without scrolling */}
      <section id="p-home" data-theme="dark" className="panel relative flex flex-col overflow-hidden bg-night text-white">
        <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="grid-fade pointer-events-none absolute inset-0" />
        <div className="absolute inset-0 z-0">
          <Logo3DClient className="h-full w-full" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(9,12,24,0.75)_100%)]" />

        <div className="pointer-events-none relative z-10 flex flex-1 flex-col items-center px-5 pb-10 pt-28 text-center sm:pt-32">
          <p className="fade-in shine pointer-events-auto hidden items-center gap-2 sm:inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur sm:text-sm">
            <span className="pulse-ring h-2 w-2 rounded-full bg-[#25d366]" />
            {h.hero.badge}
          </p>
          <h1 lang={lang} className="word mt-5 max-w-5xl font-display text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.045em] [hyphens:auto] sm:text-6xl lg:text-7xl [@media(max-height:820px)]:lg:text-6xl" style={{ "--i": 2 } as React.CSSProperties}>
            {h.hero.title} <span className="text-gradient">{h.hero.accent}</span>
          </h1>
          <p className="word mt-4 font-display text-lg font-medium text-white/90 sm:text-2xl" style={{ "--i": 4 } as React.CSSProperties}>
            {h.hero.lead} <RotatingWords words={h.hero.words} className="text-gradient" />
          </p>

          <div className="flex-1" />

          <div className="fade-in pointer-events-auto flex w-full flex-col items-center gap-6 [animation-delay:0.5s]">
            <IdeaBox contactPath={contact} label={pn.ask.label} placeholder={pn.ask.placeholder} go={pn.ask.go} chips={pn.ask.chips} />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Magnetic><ButtonLink href={contact} variant="light">{h.hero.cta}</ButtonLink></Magnetic>
              <Magnetic><ButtonLink href={product} variant="ghost-light">{h.hero.cta2}</ButtonLink></Magnetic>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Build */}
      <Panel id="p-build" glow="iris" eyebrow={h.pillars.items[0].tag} title={h.pillars.items[0].title} text={h.pillars.items[0].text} cta={pn.build.cta} href={service("crm-software")}>
        <div className="relative mx-auto w-full max-w-xl lg:max-w-[34rem]">
          <Parallax speed={-0.04}>
            <Tilt max={4}>
              <BrowserFrame src="/showcase/desk-hotel.jpg" alt="Website built by Arqora" url="your-brand.com" sizes="(min-width: 1024px) 560px, 92vw" className="float-slow" />
            </Tilt>
          </Parallax>
          <PhoneFrame src="/showcase/phone-clinic.jpg" alt="Clinic app built by Arqora" sizes="220px" className="float-fast absolute -bottom-6 -right-4 hidden w-[19%] max-w-[8rem] sm:block lg:-right-14" />
          <PhoneFrame src="/showcase/phone-hotel.jpg" alt="Hotel booking app built by Arqora" sizes="220px" className="float-fast absolute -bottom-8 -left-4 hidden w-[17%] max-w-[7.5rem] sm:block lg:-left-12" />
        </div>
      </Panel>

      {/* 3 · AI */}
      <Panel id="p-ai" glow="violet" eyebrow={h.pillars.items[1].tag} title={h.pillars.items[1].title} text={h.pillars.items[1].text} cta={pn.ai.cta} href={service("ai-automation")}>
        <div className="mx-auto grid w-full max-w-4xl items-center gap-8 md:grid-cols-[1fr_1fr]">
          <div className="space-y-3 rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 text-[15px] backdrop-blur-xl sm:p-7">
            <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-[#d9fdd3] px-4 py-2.5 text-ink shadow-sm">{h.services.mock.chatIn}</p>
            <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-ink shadow-sm">{h.services.mock.chatOut}</p>
            <p className="flex w-fit items-center gap-2 rounded-2xl rounded-bl-md bg-white/10 px-4 py-2.5 text-sm text-white/80">
              {pn.ai.typing}
              <span className="flex gap-1" aria-hidden="true">
                {[0, 1, 2].map((d) => (
                  <span key={d} style={{ animationDelay: `${d * 150}ms` }} className="h-1.5 w-1.5 animate-bounce rounded-full bg-saffron" />
                ))}
              </span>
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-2">
            {pn.ai.tools.map((tool, i) => (
              <li key={tool} data-reveal style={stagger(i, 60)} className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm font-semibold backdrop-blur">
                <Bot size={15} className="text-iris" /> {tool}
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      {/* 4 · Digital marketing */}
      <Panel id="p-grow" glow="saffron" eyebrow={pn.grow.eyebrow} title={pn.grow.title} accent={pn.grow.accent} text={pn.grow.text} cta={pn.grow.cta} href={service("google-growth")}>
        <ul className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {pn.grow.items.map(([title, text], i) => {
            const Icon = marketingIcons[i];
            return (
              <li key={title} data-reveal style={stagger(i, 55)}>
                <Tilt max={7} className="h-full rounded-3xl">
                  <div className="h-full rounded-3xl border border-white/10 bg-white/[0.05] p-4 text-left backdrop-blur-xl transition-colors hover:bg-white/[0.1] sm:p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-saffron/15 text-saffron"><Icon size={19} /></span>
                    <h3 className="mt-3 font-display text-base font-semibold sm:text-lg">{title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-mute sm:text-sm">{text}</p>
                  </div>
                </Tilt>
              </li>
            );
          })}
        </ul>
      </Panel>

      {/* 5 · Flagship: hospital software */}
      <section id="p-hospital" data-theme="dark" className="panel relative flex flex-col justify-center overflow-hidden bg-night py-28 text-white">
        <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 opacity-80" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="shine inline-flex items-center gap-2 rounded-full bg-saffron px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-night">{h.flagship.badge}</span>
            <h2 data-reveal className="mt-6 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.04em] sm:text-6xl">
              {h.flagship.title} <span className="text-gradient">{h.flagship.accent}</span>
            </h2>
            <p data-reveal className="mt-5 max-w-lg text-lg leading-relaxed text-mute">{h.flagship.text}</p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {h.flagship.features.slice(0, 4).map(([title]) => (
                <li key={title} className="flex items-center gap-2.5 text-[15px] font-medium text-white/90">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-saffron text-night"><Check size={12} strokeWidth={3} /></span>
                  {title}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={early} variant="light">{h.flagship.cta}</ButtonLink>
              <ButtonLink href={product} variant="ghost-light">{h.flagship.cta2}</ButtonLink>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-mute"><WifiOff size={14} className="text-saffron" /> {h.flagship.note}</p>
          </div>
          <Tilt max={5}>
            <HospitalMock t={h.flagship.mock} />
          </Tilt>
        </Container>
      </section>

      {/* 6 · Advise */}
      <Panel id="p-advise" glow="iris" eyebrow={pn.advise.eyebrow} title={pn.advise.title} accent={pn.advise.accent} text={pn.advise.text} cta={pn.advise.cta} href={service("consulting")}>
        <ol className="mx-auto grid w-full max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pn.advise.points.map(([title, text], i) => (
            <li key={title} data-reveal style={stagger(i, 80)} className="rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-left backdrop-blur-xl">
              <span className="font-display text-3xl font-semibold text-white/20">0{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-mute">{text}</p>
            </li>
          ))}
        </ol>
      </Panel>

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

/** One full-screen panel: title at the top, a visual in the middle, call to action at the bottom. */
function Panel({
  id,
  glow,
  eyebrow,
  title,
  accent,
  text,
  cta,
  href,
  children,
}: {
  id: string;
  glow: keyof typeof glows;
  eyebrow: string;
  title: string;
  accent?: string;
  text: string;
  cta: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-theme="dark" className="panel relative flex flex-col overflow-hidden bg-night text-white">
      <div aria-hidden="true" className={`orb pointer-events-none absolute -right-40 -top-40 h-[44rem] w-[44rem] rounded-full ${glows[glow]}`} />
      <div aria-hidden="true" className="orb pointer-events-none absolute -bottom-60 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(140,155,255,0.16),transparent_62%)] [animation-delay:-9s]" />
      <div aria-hidden="true" className="grid-fade pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-5 pb-10 pt-28 text-center sm:px-6 sm:pt-32">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-mute">{eyebrow}</p>
        <h2 data-reveal className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.03] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
          {title} {accent && <span className="text-gradient">{accent}</span>}
        </h2>
        <p data-reveal className="mt-4 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">{text}</p>
        <div data-reveal className="flex w-full flex-1 flex-col items-center justify-center py-8">{children}</div>
        <ButtonLink href={href} variant="light">{cta}</ButtonLink>
      </div>
    </section>
  );
}
