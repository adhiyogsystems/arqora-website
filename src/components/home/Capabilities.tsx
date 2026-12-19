import { CapabilitiesStage } from "@/components/home/CapabilitiesStage";
import "./capabilities.css";
import { capabilities } from "@/data/capabilities";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";

const copy = {
  en: {
    eyebrow: "03 — CAPABILITIES",
    title: "What we",
    accent: "engineer.",
    text: "Five disciplines, one team. Choose a discipline to light it up and see everything inside.",
    explore: "Explore",
    count: "capabilities",
  },
  de: {
    eyebrow: "03 — LEISTUNGEN",
    title: "Was wir",
    accent: "entwickeln.",
    text: "Fünf Disziplinen, ein Team. Wählen Sie eine Disziplin, um alles darin zu sehen.",
    explore: "Mehr erfahren",
    count: "Leistungen",
  },
};

export const capabilitiesLabel = { en: "Capabilities", de: "Leistungen" };

/** Section 03. A warm bronze break after the black sections; all capabilities are real text for search. */
export function Capabilities({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const groups = capabilities[lang].filter((g) => g.key !== "hospital").map((g) => ({ ...g, href: localePath(lang, g.href) }));
  return (
    <section id="capabilities" data-theme="dark" aria-labelledby="capabilities-title" className="panel cp-section">
      <div className="cp-wrap">
        <header className="cp-head">
          <p className="cp-eyebrow">{c.eyebrow}<i aria-hidden="true" /></p>
          <h2 id="capabilities-title" className="cp-title">{c.title} <em>{c.accent}</em></h2>
          <p className="cp-lead">{c.text}</p>
        </header>
        <CapabilitiesStage groups={groups} exploreLabel={c.explore} countLabel={c.count} />
      </div>
    </section>
  );
}
