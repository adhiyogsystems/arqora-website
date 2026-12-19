import { Dimensions, type Dimension } from "@/components/home/Dimensions";
import type { Lang } from "@/i18n/config";

const copy = {
  en: {
    num: "02",
    eyebrow: "THE ARQORA PHILOSOPHY",
    title: "Beyond Ordinary Development.",
    sub: "Complex challenges deserve intelligent architecture.",
    text: "We bring architecture, intelligence, integration and engineering together to create digital systems that work as one.",
    dims: [
      ["01", "ARCHITECTURE", "Designing strong digital foundations and scalable systems."],
      ["02", "INTELLIGENCE", "Turning information and data into intelligent capabilities."],
      ["03", "INTEGRATION", "Connecting applications, people, workflows and technologies."],
      ["04", "EVOLUTION", "Building adaptable systems that grow with businesses."],
    ],
  },
  de: {
    num: "02",
    eyebrow: "DIE ARQORA-PHILOSOPHIE",
    title: "Mehr als gewöhnliche Entwicklung.",
    sub: "Komplexe Aufgaben verdienen intelligente Architektur.",
    text: "Wir verbinden Architektur, Intelligenz, Integration und Engineering zu digitalen Systemen, die als Ganzes funktionieren.",
    dims: [
      ["01", "ARCHITEKTUR", "Wir entwerfen starke digitale Fundamente und skalierbare Systeme."],
      ["02", "INTELLIGENZ", "Wir machen aus Informationen und Daten intelligente Fähigkeiten."],
      ["03", "INTEGRATION", "Wir verbinden Anwendungen, Menschen, Abläufe und Technologien."],
      ["04", "EVOLUTION", "Wir bauen anpassungsfähige Systeme, die mit Unternehmen wachsen."],
    ],
  },
};

export const philosophyLabel = { en: "Philosophy", de: "Philosophie" };

const stagger = (i: number, step = 110) => ({ "--d": `${i * step}ms` }) as React.CSSProperties;

/** Section 02: the internal structure of the Living Arch. Server-rendered; one small client island for the four forms. */
export function Philosophy({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const dims: Dimension[] = c.dims.map(([num, title, text]) => ({ num, title, text }));
  return (
    <section id="philosophy" data-theme="dark" aria-labelledby="philosophy-title" className="panel pf relative flex items-center overflow-hidden text-[#f4ecdc]">
      <svg aria-hidden="true" focusable="false" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute inset-0 h-full w-full">
        <g fill="none" stroke="#d9a24a">
          {[340, 470, 600, 730].map((r, i) => <path key={r} d={`M${800 - r} 900A${r} ${r} 0 0 1 ${800 + r} 900`} strokeOpacity={0.12 - i * 0.02} strokeWidth="1" />)}
        </g>
      </svg>
      <div className="relative z-[1] mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="pf-eyebrow"><span aria-hidden="true">{c.num}</span><i aria-hidden="true" />{c.eyebrow}</p>
          <h2 id="philosophy-title" data-reveal style={stagger(1)} className="mt-5 font-display text-[2.4rem] font-medium leading-[1.06] tracking-[-0.025em] text-[#f6efe0] sm:text-5xl lg:text-[3.6rem]">{c.title}</h2>
          <p data-reveal style={stagger(2)} className="mt-5 font-display text-lg font-medium text-[#e6c98e] sm:text-xl">{c.sub}</p>
          <p data-reveal style={stagger(3)} className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#f4ecdc]/70 sm:text-[17px]">{c.text}</p>
        </div>
        <div className="mt-14 md:mt-16"><Dimensions items={dims} /></div>
      </div>
    </section>
  );
}
