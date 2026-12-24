import "./footer.css";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { aspects } from "@/data/aspects";
import { liveServices } from "@/data/services";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { dict } from "@/i18n/dict";
import { legal, offices, primaryEmail, site, siteText, telHref, whatsappLink } from "@/lib/site";

const copy = {
  en: { lineA: "Intelligence,", lineB: "architected.", text: "Websites, software, AI and growth, engineered by one team across three continents.", start: "Start a project", disciplines: "Disciplines", company: "Company", templates: "Website builder", contact: "Contact", emergency: "Emergency", follow: "Follow ArqoraTech", offices: "Offices", india: "Headquarters for engineering and delivery. Meetings online or in person." },
  de: { lineA: "Intelligence,", lineB: "architected.", text: "Websites, Software, KI und Wachstum, entwickelt von einem Team auf drei Kontinenten.", start: "Projekt starten", disciplines: "Disziplinen", company: "Unternehmen", templates: "Website-Baukasten", contact: "Kontakt", emergency: "Notfall", follow: "ArqoraTech folgen", offices: "Büros", india: "Hauptsitz für Entwicklung und Umsetzung. Termine online oder vor Ort." },
};

export function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang].footer;
  const c = copy[lang];
  const wa = whatsappLink(dict[lang].cta.waMessage);
  const emails = Array.from(new Set([primaryEmail(lang), site.email]));
  const to = (p: string) => localePath(lang, p);

  return (
    <footer data-theme="dark" className="ft">
      <span className="ft-glow" aria-hidden="true" />

      {/* Closing statement */}
      <div className="ft-wrap ft-top">
        <div>
          <p className="ft-big"><span>{c.lineA}</span> <em>{c.lineB}</em></p>
          <p className="ft-text">{c.text}</p>
        </div>
        <div className="ft-ctas">
          <Link href={`${to("/")}#enquiry`} className="ft-btn ft-btn-gold">{c.start} <ArrowUpRight size={16} /></Link>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="ft-btn ft-btn-ghost"><MessageCircle size={16} /> WhatsApp</a>}
        </div>
      </div>

      {/* Links */}
      <div className="ft-wrap ft-cols">
        <div className="ft-brand">
          <Link href={to("/")} className="ft-logo" aria-label={site.name}>
            <Logo size={30} />
            <span>ARQORA<b>TECH</b></span>
          </Link>
          <p>{siteText[lang].tagline}</p>
          <ul className="ft-contact">
            {emails.map((e) => <li key={e}><a href={`mailto:${e}`}><Mail size={14} /> {e}</a></li>)}
            <li><a href={telHref(site.phone)}><Phone size={14} /> {site.phone}</a></li>
            <li><a href={`mailto:${site.emergencyEmail}`} aria-label={`${c.emergency}: ${site.emergencyEmail}`}><Mail size={14} /> <span><small className="ft-emLabel">{c.emergency}</small> {site.emergencyEmail}</span></a></li>
          </ul>
          <SocialLinks className="ft-social" label={c.follow} only={["linkedin", "instagram", "facebook", "youtube"]} />
        </div>

        <nav aria-label={c.disciplines}>
          <h3>{c.disciplines}</h3>
          <ul>
            {aspects[lang].map((a) => <li key={a.slug}><Link href={to(`/${a.slug}`)}>{a.label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label={t.services} className="ft-services">
          <h3>{t.services}</h3>
          <ul>
            {liveServices(lang).map((s) => <li key={s.slug}><Link href={to(`/services/${s.slug}`)}>{s.title}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label={c.company}>
          <h3>{c.company}</h3>
          <ul>
            <li><Link href={to("/work")}>{t.work}</Link></li>
            <li><Link href={to("/about")}>{t.about}</Link></li>
            <li><Link href={to("/website-builder")}>{c.templates}</Link></li>
            {lang === "en" && <li><Link href="/free-website">Free website</Link></li>}
            {lang === "en" && <li><Link href="/lifetime-hosting">Lifetime hosting</Link></li>}
            <li><Link href={to("/contact")}>{c.contact}</Link></li>
          </ul>
        </nav>
      </div>

      {/* Offices */}
      <div className="ft-wrap">
        <h3 className="ft-officesTitle">{c.offices}</h3>
        <ul className="ft-offices">
          {offices.map((o) => (
            <li key={o.key} className="ft-office">
              <p className="ft-country">{o.country[lang]}</p>
              <p className="ft-role">{o.label[lang]}</p>
              <address>
                {o.lines[lang].length > 1 ? o.lines[lang].slice(1).map((l) => <span key={l}>{l}</span>) : <span>{c.india}</span>}
              </address>
              {o.email && <a href={`mailto:${o.email}`}>{o.email}</a>}
              {o.phone && <a href={telHref(o.phone)}>{o.phone}</a>}
            </li>
          ))}
        </ul>
      </div>

      {/* Legal */}
      <div className="ft-legal">
        <div className="ft-wrap ft-legalIn">
          <p>
            © {new Date().getFullYear()} {legal.operator}, {legal.operatorCountry[lang]}. {t.rights}
            <span>{lang === "de" ? `${site.name} ist eine Marke von ${legal.operator}, ${legal.operatorCountry.de}.` : `${site.name} is a brand of ${legal.operator}, ${legal.operatorCountry.en}.`}</span>
          </p>
          <p className="ft-legalLinks">
            <Link href={to("/impressum")}>{t.impressum}</Link>
            <Link href={to("/privacy")}>{t.privacy}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
