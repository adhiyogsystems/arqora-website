import { ArchHero } from "@/components/home/ArchHero";
import { Capabilities, capabilitiesLabel } from "@/components/home/Capabilities";
import { FaqStrip } from "@/components/home/FaqStrip";
import { Journey, journeyLabel } from "@/components/home/Journey";
import { PanelNav } from "@/components/home/PanelUI";
import { Philosophy, philosophyLabel } from "@/components/home/Philosophy";
import { Process, processLabel } from "@/components/home/Process";
import { Studio, studioLabel } from "@/components/home/Studio";
import { Together, togetherLabel } from "@/components/home/Together";
import { Why, whyLabel } from "@/components/home/Why";
import { ScrollProgress } from "@/components/motion";
import { faqs } from "@/data/faq";
import { homeText } from "@/data/home";
import type { Lang } from "@/i18n/config";

/** The eight chapters of the home page, in order; the right-side dots follow these ids. */
const panelIds = ["p-home", "philosophy", "capabilities", "journey", "why", "process", "studio", "together"];

export function HomeView({ lang }: { lang: Lang }) {
  const pn = homeText[lang].panels;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqs[lang].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <ScrollProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PanelNav
        ids={panelIds}
        labels={[pn.nav[0], philosophyLabel[lang], capabilitiesLabel[lang], journeyLabel[lang], whyLabel[lang], processLabel[lang], studioLabel[lang], togetherLabel[lang]]}
        scrollLabel={pn.scroll}
      />

      {/* 01 · Hero: three golden arches */}
      <ArchHero lang={lang} />
      {/* 02 · The Arqora philosophy: we think in systems */}
      <Philosophy lang={lang} />
      {/* 03 · Capabilities: what we engineer */}
      <Capabilities lang={lang} />
      {/* 04 · Vision to reality: real work, honestly staged */}
      <Journey lang={lang} />
      {/* 05 · Why ArqoraTech: diagonal split, trust lattice */}
      <Why lang={lang} />
      {/* 06 · The Arqora method: a blueprint path that prints itself */}
      <Process lang={lang} />
      {/* 07 · Built in-house: the live website studio */}
      <Studio lang={lang} />
      {/* 08 · Let's build together: ways to work, contact, offices, final call to action */}
      <Together lang={lang} />
      {/* Questions, answered: collapsed, fully readable for search and AI */}
      <FaqStrip lang={lang} />
    </>
  );
}
