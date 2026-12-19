import "@/components/aspect/aspect.css";
import "@/components/company/legal.css";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { aspects } from "@/data/aspects";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { whatsappLink } from "@/lib/site";
import { dict } from "@/i18n/dict";

/* ---------- 404 ---------- */

const copy = {
  en: { eyebrow: "Error 404", a: "This page", b: "is not on the blueprint.", text: "The link may be old or mistyped. Start again from the home page, or go straight to what you came for.", home: "Back to home", contact: "Talk to us", work: "Our work", services: "Services" },
  de: { eyebrow: "Fehler 404", a: "Diese Seite", b: "steht nicht im Bauplan.", text: "Der Link ist vielleicht veraltet oder falsch geschrieben. Starten Sie auf der Startseite oder gehen Sie direkt zu Ihrem Ziel.", home: "Zur Startseite", contact: "Kontakt", work: "Projekte", services: "Leistungen" },
};

export function NotFoundView({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const wa = whatsappLink(dict[lang].cta.waMessage);
  const to = (p: string) => localePath(lang, p);
  return (
    <section data-theme="dark" className="ap-dark ap-hero lg-404" aria-labelledby="nf-title">
      <div className="ap-wrap">
        <div className="ap-emblem" aria-hidden="true" style={{ marginInline: "auto" }}>
          <svg viewBox="0 0 400 500">
            <defs><linearGradient id="ap-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0cc" /><stop offset=".5" stopColor="#f0b55e" /><stop offset="1" stopColor="#b8782a" /></linearGradient></defs>
            {[190, 150, 112].map((r, i) => (
              <path key={r} className="ap-arch" pathLength={1} d={`M${200 - r} 490V${200 + (190 - r) * 0.6}A${r} ${r} 0 0 1 ${200 + r} ${200 + (190 - r) * 0.6}V490`} strokeWidth={i === 0 ? 1.6 : 1.1} strokeOpacity={0.9 - i * 0.2} />
            ))}
            <line x1="0" y1="490" x2="400" y2="490" stroke="url(#ap-g)" strokeOpacity=".55" />
            <text x="200" y="340" textAnchor="middle" className="ap-glyph" fill="currentColor" style={{ fontSize: 96, letterSpacing: "-4px" }}>404</text>
          </svg>
        </div>
        <p className="ap-eyebrow">{c.eyebrow}</p>
        <h1 id="nf-title" className="ap-h1"><span>{c.a}</span> <em className="ap-gold">{c.b}</em></h1>
        <p className="ap-intro">{c.text}</p>
        <div className="ap-ctas">
          <Link href={to("/")} className="ap-btn ap-btn-gold">{c.home} <ArrowUpRight size={16} /></Link>
          {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="ap-btn ap-btn-ghost">{c.contact}</a> : <Link href={to("/contact")} className="ap-btn ap-btn-ghost">{c.contact}</Link>}
        </div>
        <ul className="lg-links">
          {aspects[lang].map((a) => <li key={a.slug}><Link href={to(`/${a.slug}`)}>{a.label}</Link></li>)}
          <li><Link href={to("/services")}>{c.services}</Link></li>
          <li><Link href={to("/work")}>{c.work}</Link></li>
        </ul>
      </div>
    </section>
  );
}
