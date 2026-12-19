import Image from "next/image";

import { WhyLattice } from "@/components/home/WhyLattice";
import "./why.css";
import { reasons } from "@/data/why";
import type { Lang } from "@/i18n/config";

/** Optional team or office photo for the dark half, e.g. "/why/team.jpg". Leave null to hide the frame. */
const teamPhoto: string | null = null;

const copy = {
  en: {
    eyebrow: "05 — WHY ARQORATECH",
    line1: "Built different.",
    accent: "Built to last.",
    text: "A custom software, AI and digital growth company with offices in India, Germany and the USA. Twelve reasons businesses choose to build with us, and stay.",
    stats: [["10+", "years delivering"], ["3", "continents"], ["0", "plugins, all code"]],
    photo: "The Arqora team at work",
  },
  de: {
    eyebrow: "05 — WARUM ARQORATECH",
    line1: "Anders gebaut.",
    accent: "Gebaut, um zu bleiben.",
    text: "Ein Unternehmen für individuelle Software, KI und digitales Wachstum mit Büros in Indien, Deutschland und den USA. Zwölf Gründe, warum Unternehmen mit uns bauen und bleiben.",
    stats: [["10+", "Jahre Erfahrung"], ["3", "Kontinente"], ["0", "Plugins, nur Code"]],
    photo: "Das Arqora-Team bei der Arbeit",
  },
};

export const whyLabel = { en: "Why us", de: "Warum wir" };

/** Section 05. A diagonal split (obsidian / champagne) with twelve trust tiles in a diamond lattice. */
export function Why({ lang }: { lang: Lang }) {
  const c = copy[lang];
  return (
    <section id="why" data-theme="dark" aria-labelledby="why-title" className="panel wy-section">
      <svg className="wy-diag" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <g className="wy-diag-wide">
          <line x1="100" y1="0" x2="0" y2="100" className="wy-diag-glow" />
          <line x1="100" y1="0" x2="0" y2="100" className="wy-diag-line" pathLength={1} />
        </g>
        <g className="wy-diag-tall">
          <line x1="100" y1="44" x2="0" y2="100" className="wy-diag-glow" />
          <line x1="100" y1="44" x2="0" y2="100" className="wy-diag-line" pathLength={1} />
        </g>
      </svg>
      <div className="wy-wrap">
        <header className="wy-head">
          <p className="wy-eyebrow">{c.eyebrow}<i aria-hidden="true" /></p>
          <h2 id="why-title" className="wy-title"><span>{c.line1}</span> <em>{c.accent}</em></h2>
          <p className="wy-lead">{c.text}</p>
          <dl className="wy-stats">
            {c.stats.map(([n, l]) => (
              <div key={l}><dt>{l}</dt><dd>{n}</dd></div>
            ))}
          </dl>
          {teamPhoto && (
            <div className="wy-photoFrame">
              <Image src={teamPhoto} alt={c.photo} fill sizes="16rem" />
            </div>
          )}
        </header>
        <WhyLattice items={reasons[lang]} />
      </div>
    </section>
  );
}
