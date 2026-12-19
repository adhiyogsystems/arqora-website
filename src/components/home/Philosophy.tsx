import Link from "next/link";

import { Cube3D, SystemVisual } from "@/components/home/SystemArt";
import { SystemsStage, type Module } from "@/components/home/SystemsStage";
import "./systems.css";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";

const copy = {
  en: {
    eyebrow: "02 — THE ARQORA PHILOSOPHY",
    line1: "We think in systems.",
    line2: "Not just",
    accent: "software.",
    text: "Technology becomes powerful when architecture, intelligence and integration work together.",
    cta: "Discover Our Thinking",
    dims: [
      ["01", "Architecture", "Designing strong digital foundations and scalable systems."],
      ["02", "Intelligence", "Turning information and data into intelligent capabilities."],
      ["03", "Integration", "Connecting applications, people, workflows and technologies."],
      ["04", "Evolution", "Building adaptable systems that grow with businesses."],
    ],
  },
  de: {
    eyebrow: "02 — DIE ARQORA-PHILOSOPHIE",
    line1: "Wir denken in Systemen.",
    line2: "Nicht nur in",
    accent: "Software.",
    text: "Technologie wird leistungsstark, wenn Architektur, Intelligenz und Integration zusammenarbeiten.",
    cta: "Unser Denken entdecken",
    dims: [
      ["01", "Architektur", "Wir entwerfen starke digitale Fundamente und skalierbare Systeme."],
      ["02", "Intelligenz", "Wir machen aus Informationen und Daten intelligente Fähigkeiten."],
      ["03", "Integration", "Wir verbinden Anwendungen, Menschen, Abläufe und Technologien."],
      ["04", "Evolution", "Wir bauen anpassungsfähige Systeme, die mit Unternehmen wachsen."],
    ],
  },
};

export const philosophyLabel = { en: "Philosophy", de: "Philosophie" };
const keys = ["arch", "intel", "integ", "evol"] as const;
const imgs = ["architecture", "intelligence", "integration", "evolution"];
const hrefs = ["/build", "/ai", "/services", "/advise"];
const more = { en: "Explore", de: "Mehr erfahren" };

/** Section 02. Everything important is server-rendered; one small client island handles the interaction. */
export function Philosophy({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const modules: Module[] = c.dims.map(([num, title, text], i) => ({ key: keys[i], num, title, text, img: `/philosophy/${imgs[i]}.webp`, href: localePath(lang, hrefs[i]), cta: `${more[lang]}: ${title}` }));
  const left = (
    <>
      <p className="sy-eyebrow">{c.eyebrow}<i aria-hidden="true" /></p>
      <h2 id="philosophy-title" className="sy-title">
        <span>{c.line1}</span>
        <span>{c.line2} <em>{c.accent}</em></span>
      </h2>
      <span aria-hidden="true" className="sy-rule" />
      <p className="sy-lead">{c.text}</p>
      <Link href={localePath(lang, "/about")} className="sy-cta">
        {c.cta}
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </Link>
    </>
  );
  return (
    <section id="philosophy" data-theme="dark" aria-labelledby="philosophy-title" className={`panel sy-section`}>
      <div className="sy-wrap">
        <SystemsStage copy={left} visual={<><SystemVisual /><Cube3D /></>} modules={modules} />
      </div>
    </section>
  );
}
