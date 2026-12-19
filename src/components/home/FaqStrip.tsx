import "./together.css";
import { faqs } from "@/data/faq";
import type { Lang } from "@/i18n/config";

const label = { en: { eyebrow: "Questions, answered", count: "questions" }, de: { eyebrow: "Fragen & Antworten", count: "Fragen" } };

/**
 * A quiet, collapsed FAQ strip above the footer. Every answer is real text in the page (native <details>),
 * so people can open what they need and search engines and AI assistants can read it all.
 */
export function FaqStrip({ lang }: { lang: Lang }) {
  const items = faqs[lang];
  const t = label[lang];
  return (
    <section id="faq" data-theme="dark" aria-labelledby="faq-title" className="fq-section">
      <div className="fq-wrap">
        <details className="fq-all">
          <summary className="fq-head">
            <h2 id="faq-title" className="fq-title">{t.eyebrow}</h2>
            <span className="fq-count">{items.length} {t.count}</span>
            <span className="fq-plus" aria-hidden="true" />
          </summary>
          <div className="fq-list">
            {items.map((f) => (
              <details key={f.q} className="fq-item">
                <summary><h3>{f.q}</h3><span aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
