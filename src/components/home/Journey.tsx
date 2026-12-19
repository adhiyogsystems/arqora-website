import Image from "next/image";
import Link from "next/link";

import { JourneyRail } from "@/components/home/JourneyRail";
import "./journey.css";
import { getVentures, type Blueprint, type Stage } from "@/data/journey";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";

const copy = {
  en: {
    eyebrow: "04 — VISION TO REALITY",
    line1: "Visions, built into",
    accent: "living systems.",
    text: "Every arch is an idea someone trusted us with. Some are live and serving people today, some are in beta, and some are being shaped in our studio right now.",
    stage: { live: "Live", beta: "Beta", studio: "In the studio" } as Record<Stage, string>,
    stats: [["5", "platforms live"], ["2", "in beta & ready"], ["3", "in the studio"]],
    visit: "Visit",
    soon: "Coming soon",
    all: "See all our work",
    prev: "Previous projects",
    next: "Next projects",
  },
  de: {
    eyebrow: "04 — VON DER VISION ZUR REALITÄT",
    line1: "Visionen, gebaut zu",
    accent: "lebenden Systemen.",
    text: "Jeder Bogen ist eine Idee, die man uns anvertraut hat. Manche sind live und dienen Menschen schon heute, manche sind in der Beta, manche entstehen gerade in unserem Studio.",
    stage: { live: "Live", beta: "Beta", studio: "In Arbeit" } as Record<Stage, string>,
    stats: [["5", "Plattformen live"], ["2", "in Beta & bereit"], ["3", "in Arbeit"]],
    visit: "Ansehen",
    soon: "Demnächst",
    all: "Alle Projekte ansehen",
    prev: "Vorherige Projekte",
    next: "Nächste Projekte",
  },
};

export const journeyLabel = { en: "Our work", de: "Projekte" };

/** Gold line drawings for work that is not public yet: the vision before it becomes the screenshot. */
function Plan({ kind }: { kind: Blueprint }) {
  const s = { fill: "none", stroke: "#f0c27a", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 200 240" className="jy-plan" aria-hidden="true">
      <g {...s}>
        {kind === "phone" && (<>
          <rect x="62" y="40" width="76" height="150" rx="14" />
          <path d="M88 50h24" /><rect x="72" y="64" width="56" height="34" rx="5" strokeOpacity=".7" />
          <path d="M72 110h56M72 122h40M72 134h48" strokeOpacity=".6" />
          <rect x="72" y="148" width="25" height="25" rx="5" strokeOpacity=".7" /><rect x="103" y="148" width="25" height="25" rx="5" strokeOpacity=".7" />
          <circle cx="100" cy="182" r="3" />
        </>)}
        {kind === "data" && (<>
          <ellipse cx="100" cy="62" rx="46" ry="13" /><path d="M54 62v96c0 7 21 13 46 13s46-6 46-13V62" />
          <path d="M54 94c0 7 21 13 46 13s46-6 46-13M54 126c0 7 21 13 46 13s46-6 46-13" strokeOpacity=".7" />
          <circle cx="74" cy="112" r="2.5" fill="#f0c27a" /><circle cx="74" cy="144" r="2.5" fill="#f0c27a" />
          <path d="M150 80l14-8M150 110h18M150 140l14 8" strokeOpacity=".55" />
        </>)}
        {kind === "site" && (<>
          <rect x="36" y="56" width="128" height="104" rx="8" /><path d="M36 72h128" /><circle cx="46" cy="64" r="2" /><circle cx="54" cy="64" r="2" />
          <path d="M96 92c-8-8-22-2-18 12 3 9 7 26 12 26 4 0 4-12 10-12s6 12 10 12c5 0 9-17 12-26 4-14-10-20-18-12z" />
          <path d="M48 140h40M48 148h28" strokeOpacity=".6" /><rect x="120" y="136" width="32" height="14" rx="7" strokeOpacity=".8" />
        </>)}
        {kind === "dash" && (<>
          <rect x="30" y="54" width="140" height="112" rx="8" /><path d="M64 54v112" strokeOpacity=".7" />
          <path d="M40 72h14M40 86h14M40 100h14M40 114h14" strokeOpacity=".6" />
          <rect x="74" y="66" width="40" height="28" rx="4" /><rect x="120" y="66" width="40" height="28" rx="4" />
          <path d="M74 150l18-18 14 10 22-24 32 18" /><circle cx="128" cy="118" r="3" fill="#f0c27a" />
        </>)}
        {kind === "academy" && (<>
          <path d="M100 52l66 28-66 28-66-28z" /><path d="M58 92v34c0 10 19 20 42 20s42-10 42-20V92" />
          <path d="M166 80v40" /><circle cx="166" cy="124" r="4" />
          <path d="M70 170h60M80 182h40" strokeOpacity=".6" />
        </>)}
      </g>
    </svg>
  );
}

/** Section 04. A colonnade of brand arches standing on the horizon: real work, honestly staged. */
export function Journey({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const ventures = getVentures(lang);
  return (
    <section id="journey" data-theme="dark" aria-labelledby="journey-title" className="panel jy-section">
      <div className="jy-wrap">
        <header className="jy-head">
          <div>
            <p className="jy-eyebrow">{c.eyebrow}<i aria-hidden="true" /></p>
            <h2 id="journey-title" className="jy-title"><span>{c.line1}</span> <em>{c.accent}</em></h2>
          </div>
          <div className="jy-side">
            <p className="jy-lead">{c.text}</p>
            <dl className="jy-stats">
              {c.stats.map(([n, l]) => (
                <div key={l}><dt>{l}</dt><dd>{n}</dd></div>
              ))}
            </dl>
          </div>
        </header>
      </div>

      <JourneyRail prevLabel={c.prev} nextLabel={c.next}>
        {ventures.map((v, i) => (
          <li key={v.slug} className="jy-item" data-stage={v.stage} style={{ "--i": i } as React.CSSProperties}>
            <article className="jy-card">
              <div className="jy-arch">
                {v.image ? (
                  <Image src={v.image} alt={`${v.name} — ${v.sector}`} fill sizes="(min-width: 1024px) 17rem, 70vw" className="jy-img" />
                ) : (
                  <div className="jy-blue"><Plan kind={v.blueprint ?? "site"} /><span>{c.soon}</span></div>
                )}
                <span className="jy-chip">{v.tag ?? c.stage[v.stage]}</span>
              </div>
              <div className="jy-info">
                <p className="jy-sector">{v.sector}</p>
                <h3 className="jy-name">{v.name}</h3>
                <p className="jy-line">{v.line}</p>
                {v.url && (
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="jy-visit">
                    {c.visit} <span className="sr-only">{v.name}</span>
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </JourneyRail>

      <div className="jy-wrap jy-foot">
        <Link href={localePath(lang, "/work")} className="jy-all">
          {c.all}
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
        </Link>
      </div>
    </section>
  );
}
