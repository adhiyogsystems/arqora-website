import { ProcessStage } from "@/components/home/ProcessStage";
import "./process.css";
import type { Lang } from "@/i18n/config";

type Step = { key: string; name: string; tagline: string; text: string; gets: string[] };

const copy: Record<Lang, { eyebrow: string; line1: string; accent: string; lead: string; getsLabel: string; replay: string; steps: Step[] }> = {
  en: {
    eyebrow: "06 — THE ARQORA METHOD",
    line1: "From first conversation",
    accent: "to living system.",
    lead: "Five clear stages, the same for a starter website and an enterprise platform. You always know what happens next, and what you will get.",
    getsLabel: "What you get",
    replay: "Replay",
    steps: [
      { key: "discover", name: "Discover", tagline: "Understand the business before the code.", text: "Workshops on your goals, users and current tools, so we solve the right problem.", gets: ["Discovery workshop", "Requirements & user journeys", "Scope and estimate"] },
      { key: "architect", name: "Architect", tagline: "Design the system, not just the screens.", text: "Architecture, technology stack, data model and UI/UX design, approved before we build.", gets: ["System architecture", "UI/UX prototype", "Fixed milestones"] },
      { key: "engineer", name: "Engineer", tagline: "Hand-coded, tested and reviewed.", text: "Agile sprints with weekly demos, code reviews, testing, speed and SEO built in.", gets: ["Weekly demos", "Clean, tested code", "Live staging preview"] },
      { key: "integrate", name: "Integrate", tagline: "Connect everything it needs to talk to.", text: "Payments, WhatsApp, CRM, ERP, AI models and APIs, data migration and a safe launch.", gets: ["Integrations & migration", "Security checks", "Go-live"] },
      { key: "evolve", name: "Evolve", tagline: "Launch is day one.", text: "Monitoring, analytics, SEO growth, new features and AI improvements, month after month.", gets: ["Monitoring & support", "Analytics & SEO reports", "Roadmap updates"] },
    ],
  },
  de: {
    eyebrow: "06 — DIE ARQORA-METHODE",
    line1: "Vom ersten Gespräch",
    accent: "zum lebenden System.",
    lead: "Fünf klare Phasen, gleich für eine Einstiegs-Website wie für eine Unternehmensplattform. Sie wissen immer, was als Nächstes kommt und was Sie bekommen.",
    getsLabel: "Das bekommen Sie",
    replay: "Erneut abspielen",
    steps: [
      { key: "discover", name: "Verstehen", tagline: "Erst das Geschäft verstehen, dann programmieren.", text: "Workshops zu Zielen, Nutzern und vorhandenen Werkzeugen, damit wir das richtige Problem lösen.", gets: ["Discovery-Workshop", "Anforderungen & Nutzerwege", "Umfang und Schätzung"] },
      { key: "architect", name: "Entwerfen", tagline: "Das System gestalten, nicht nur die Oberfläche.", text: "Architektur, Technologie, Datenmodell und UI/UX-Design, freigegeben, bevor wir bauen.", gets: ["Systemarchitektur", "UI/UX-Prototyp", "Feste Meilensteine"] },
      { key: "engineer", name: "Entwickeln", tagline: "Handcodiert, getestet und geprüft.", text: "Agile Sprints mit wöchentlichen Demos, Code-Reviews, Tests, Tempo und SEO inklusive.", gets: ["Wöchentliche Demos", "Sauberer, getesteter Code", "Live-Vorschau"] },
      { key: "integrate", name: "Integrieren", tagline: "Alles verbinden, womit es sprechen muss.", text: "Zahlungen, WhatsApp, CRM, ERP, KI-Modelle und APIs, Datenmigration und ein sicherer Start.", gets: ["Integrationen & Migration", "Sicherheitsprüfung", "Go-live"] },
      { key: "evolve", name: "Weiterentwickeln", tagline: "Der Start ist erst Tag eins.", text: "Monitoring, Analysen, SEO-Wachstum, neue Funktionen und KI-Verbesserungen, Monat für Monat.", gets: ["Monitoring & Support", "Analyse- & SEO-Berichte", "Roadmap-Updates"] },
    ],
  },
};

/** The five stages, shared with the Build, AI, Grow and Advise pages. */
export const processSteps = { en: copy.en.steps, de: copy.de.steps };

export const processLabel = { en: "Process", de: "Ablauf" };

/** Line art that "prints" stroke by stroke. All paths use pathLength=1 so one animation fits all. */
const art: Record<string, React.ReactNode> = {
  discover: <><circle cx="21" cy="21" r="12" /><path d="m30 30 10 10" /><path d="M21 14v4M21 24v4M14 21h4M24 21h4" /></>,
  architect: <><path d="M24 6 42 16 24 26 6 16z" /><path d="M6 24l18 10 18-10M6 32l18 10 18-10" /></>,
  engineer: <><rect x="5" y="9" width="38" height="30" rx="4" /><path d="M5 16h38M18 24l-5 4 5 4M30 24l5 4-5 4M26 22l-4 12" /></>,
  integrate: <><circle cx="10" cy="24" r="5" /><circle cx="38" cy="10" r="5" /><circle cx="38" cy="38" r="5" /><path d="M15 22l18-10M15 26l18 10M38 15v18" /></>,
  evolve: <><path d="M8 38 20 26l7 7 13-15" /><path d="M32 18h8v8" /><path d="M6 44h36" /></>,
};

function Art({ k }: { k: string }) {
  return (
    <svg viewBox="0 0 48 48" className="pr-art" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className="pr-ink">{art[k]}</g>
    </svg>
  );
}

const D = "M100 70C200 70 200 120 300 120S400 70 500 70S600 120 700 120S800 70 900 70";
const nodes = [[100, 70], [300, 120], [500, 70], [700, 120], [900, 70]];

/** Section 06. A blueprint path; each stage prints in, one after another. */
export function Process({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const path = (
    <svg viewBox="0 0 1000 170" className="pr-path" aria-hidden="true">
      <path d="M0 70H100M900 70H1000" className="pr-leadin" />
      <path d={D} className="pr-track" />
      <path d={D} className="pr-trace" pathLength={1} />
      {nodes.map(([x, y], k) => (
        <g key={k} className="pr-node" style={{ "--k": k } as React.CSSProperties}>
          <circle cx={x} cy={y} r="16" className="pr-halo" />
          <circle cx={x} cy={y} r="8" className="pr-ring" />
          <circle cx={x} cy={y} r="3.2" className="pr-core" />
          <text x={x} y={y + (y < 100 ? -26 : 38)} className="pr-nlabel">{String(k + 1).padStart(2, "0")}</text>
        </g>
      ))}
      <circle r="6" className="pr-pen" style={{ offsetPath: `path("${D}")` }} />
    </svg>
  );

  return (
    <section id="process" data-theme="dark" aria-labelledby="process-title" className="panel pr-section">
      <div className="pr-wrap">
        <header className="pr-head">
          <p className="pr-eyebrow">{c.eyebrow}<i aria-hidden="true" /></p>
          <h2 id="process-title" className="pr-title"><span>{c.line1}</span> <em>{c.accent}</em></h2>
          <p className="pr-lead">{c.lead}</p>
        </header>
        <ProcessStage path={path} replayLabel={c.replay}>
          {c.steps.map((s, k) => (
            <li key={s.key} className="pr-step" style={{ "--k": k } as React.CSSProperties}>
              <div className="pr-card">
                <div className="pr-top">
                  <span className="pr-num">{String(k + 1).padStart(2, "0")}</span>
                  <Art k={s.key} />
                </div>
                <h3 className="pr-name"><span>{s.name}</span></h3>
                <p className="pr-tag">{s.tagline}</p>
                <p className="pr-text">{s.text}</p>
                <p className="pr-getsLabel">{c.getsLabel}</p>
                <ul className="pr-gets">
                  {s.gets.map((g, j) => <li key={g} style={{ "--j": j } as React.CSSProperties}>{g}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ProcessStage>
      </div>
    </section>
  );
}
