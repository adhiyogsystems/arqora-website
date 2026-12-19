"use client";

/* eslint-disable @next/next/no-img-element -- logo previews come from any link the visitor pastes */
import {
  ArrowUpRight,
  BedDouble,
  BookOpen,
  CakeSlice,
  Check,
  Copy,
  Dumbbell,
  GraduationCap,
  Monitor,
  School,
  Scissors,
  Send,
  ShoppingCart,
  Smartphone,
  Stethoscope,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cleanHex, cleanLogo, demoHref, isDesign, palettesFor, tiers, type BuilderState, type DesignKey } from "@/demo/design";

const icons: Record<string, LucideIcon> = { Scissors, GraduationCap, School, ShoppingCart, BookOpen, Stethoscope, Dumbbell, UtensilsCrossed, BedDouble, CakeSlice };

export type BuilderNiche = { slug: string; label: string; icon: string; sample: string; bg: string; accent: string };

export type BuilderCopy = {
  steps: [string, string, string, string];
  stepHints: [string, string, string, string];
  name: string;
  namePh: string;
  city: string;
  cityPh: string;
  phone: string;
  phonePh: string;
  logo: string;
  logoPh: string;
  logoNote: string;
  logoBad: string;
  palette: string;
  industryColours: string;
  bg: string;
  accent: string;
  font: string;
  serif: string;
  sans: string;
  layout: string;
  preview: string;
  phoneView: string;
  desktopView: string;
  open: string;
  copy: string;
  copied: string;
  share: string;
  shareText: string;
  loading: string;
  seePreview: string;
  get: {
    eyebrow: string;
    title: [string, string];
    text: string;
    summary: string;
    name: string;
    contact: string;
    contactPh: string;
    email: string;
    note: string;
    notePh: string;
    send: string;
    sending: string;
    required: string;
    done: string;
    doneText: string;
    fail: string;
    whatsapp: string;
    privacy: string;
  };
};

type Lang = "en" | "de";

const initial = (niche: string): BuilderState => ({
  niche,
  design: "motion",
  base: "motion",
  palette: "default",
  bg: "0d0b08",
  accent: "d6b16a",
  font: "serif",
  name: "",
  city: "",
  phone: "",
  logo: "",
});

/**
 * The public website builder: industry → design → details → brand, with a live preview of the
 * real demo website in a phone or desktop frame. Everything lives in the preview link, so it
 * costs nothing to run. "Get this website" emails the choices to the team (/api/contact).
 */
export function Builder({ lang, niches, initialNiche, copy, whatsapp }: { lang: Lang; niches: BuilderNiche[]; initialNiche: string; copy: BuilderCopy; whatsapp: string }) {
  const [st, setSt] = useState<BuilderState>(() => initial(initialNiche));
  const [view, setView] = useState<"phone" | "desktop">("phone");
  const [src, setSrc] = useState(() => demoHref(initial(initialNiche), true));
  const [loaded, setLoaded] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("https://www.arqoratech.com");
  const stageRef = useRef<HTMLDivElement>(null);
  const srcRef = useRef(src);
  const [scale, setScale] = useState(0.75);

  const set = <K extends keyof BuilderState>(k: K, v: BuilderState[K]) => setSt((s) => ({ ...s, [k]: v }));
  const niche = niches.find((n) => n.slug === st.niche) ?? niches[0];
  const tier = tiers.find((t) => t.key === st.design)!;
  const shareLink = `${origin}${demoHref(st)}`;

  // Reopen with the choices from a preview link ("Get this website" on a demo sends people here).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get("s") ?? "";
    const b = q.get("b") ?? "";
    const next: BuilderState = {
      ...initial(initialNiche),
      design: isDesign(s) ? s : q.size ? "simple" : "motion",
      base: b === "simple" || b === "signature" ? b : "motion",
      palette: q.get("t") ?? "default",
      bg: cleanHex(q.get("bg")) || "0d0b08",
      accent: cleanHex(q.get("ac")) || "d6b16a",
      font: q.get("f") === "sans" ? "sans" : "serif",
      name: (q.get("n") ?? "").slice(0, 60),
      city: (q.get("c") ?? "").slice(0, 40),
      phone: (q.get("p") ?? "").slice(0, 13),
      logo: cleanLogo(q.get("l")),
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the address bar after hydration
    setOrigin(window.location.origin);
    if (q.size) setSt(next);
  }, [initialNiche]);

  // Reload the preview shortly after the visitor stops typing.
  useEffect(() => {
    const t = setTimeout(() => {
      const next = demoHref(st, true);
      if (next !== srcRef.current) {
        srcRef.current = next;
        setLoaded(false);
        setSrc(next);
      }
    }, 550);
    return () => clearTimeout(t);
  }, [st]);

  // Fit the 390px phone or 1280px desktop page into the frame.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / (view === "phone" ? 390 : 1280)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [view]);

  const chooseDesign = (k: DesignKey) =>
    setSt((s) => ({ ...s, design: k, palette: k === "signature" ? "obsidian" : palettesFor(k).some((p) => p.key === s.palette) ? s.palette : "default" }));

  const palettes = palettesFor(st.design);
  const logoLink = cleanLogo(st.logo);

  return (
    <div className="wb-builder">
      <div className="wb-steps">
        {/* 1 · Industry */}
        <fieldset className="wb-step">
          <legend><span className="wb-n">01</span>{copy.steps[0]}</legend>
          <p className="wb-hint">{copy.stepHints[0]}</p>
          <div className="wb-niches">
            {niches.map((n) => {
              const Icon = icons[n.icon] ?? Stethoscope;
              return (
                <label key={n.slug} className="wb-niche" data-on={n.slug === st.niche}>
                  <input type="radio" name="wb-niche" value={n.slug} checked={n.slug === st.niche} onChange={() => set("niche", n.slug)} />
                  <Icon size={17} aria-hidden="true" />
                  <span>{n.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* 2 · Design */}
        <fieldset className="wb-step">
          <legend><span className="wb-n">02</span>{copy.steps[1]}</legend>
          <p className="wb-hint">{copy.stepHints[1]}</p>
          <div className="wb-tiers">
            {tiers.map((t) => (
              <label key={t.key} className="wb-tier" data-on={t.key === st.design} data-key={t.key}>
                <input type="radio" name="wb-design" value={t.key} checked={t.key === st.design} onChange={() => chooseDesign(t.key)} />
                <span className="wb-tierTop">
                  <strong>{t.name[lang]}</strong>
                  <em>{t.price[lang]}</em>
                </span>
                <span className="wb-tierText">{t.short[lang]}</span>
                <i className="wb-tick" aria-hidden="true"><Check size={13} /></i>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 3 · Details */}
        <fieldset className="wb-step">
          <legend><span className="wb-n">03</span>{copy.steps[2]}</legend>
          <p className="wb-hint">{copy.stepHints[2]}</p>
          <div className="wb-fields">
            <label className="wb-field wb-wide">
              <span>{copy.name}</span>
              <input value={st.name} maxLength={60} onChange={(e) => set("name", e.target.value)} placeholder={niche.sample} autoComplete="organization" />
            </label>
            <label className="wb-field">
              <span>{copy.city}</span>
              <input value={st.city} maxLength={40} onChange={(e) => set("city", e.target.value)} placeholder={copy.cityPh} autoComplete="address-level2" />
            </label>
            <label className="wb-field">
              <span>{copy.phone}</span>
              <input value={st.phone} maxLength={16} inputMode="tel" onChange={(e) => set("phone", e.target.value)} placeholder={copy.phonePh} autoComplete="tel" />
            </label>
          </div>
        </fieldset>

        {/* 4 · Brand */}
        <fieldset className="wb-step">
          <legend><span className="wb-n">04</span>{copy.steps[3]}</legend>
          <p className="wb-hint">{copy.stepHints[3]}</p>

          <label className="wb-field wb-wide">
            <span>{copy.logo}</span>
            <span className="wb-logoRow">
              <input
                value={st.logo}
                maxLength={400}
                inputMode="url"
                onChange={(e) => {
                  set("logo", e.target.value);
                  setLogoOk(true);
                }}
                placeholder={copy.logoPh}
              />
              {logoLink && (
                <span className="wb-logoPrev" data-bad={!logoOk}>
                  <img src={logoLink} alt="" referrerPolicy="no-referrer" onError={() => setLogoOk(false)} onLoad={() => setLogoOk(true)} />
                </span>
              )}
            </span>
            <small className={logoOk ? "" : "wb-bad"}>{logoOk ? copy.logoNote : copy.logoBad}</small>
          </label>

          {st.design === "custom" ? (
            <div className="wb-custom">
              <div className="wb-seg" role="radiogroup" aria-label={copy.layout}>
                <span className="wb-segLabel">{copy.layout}</span>
                {(["simple", "motion", "signature"] as const).map((b) => (
                  <button key={b} type="button" role="radio" aria-checked={st.base === b} data-on={st.base === b} onClick={() => set("base", b)}>
                    {tiers.find((t) => t.key === b)!.name[lang]}
                  </button>
                ))}
              </div>
              <div className="wb-colours">
                <label className="wb-colour">
                  <input type="color" value={`#${cleanHex(st.bg) || "0d0b08"}`} onChange={(e) => set("bg", e.target.value.slice(1))} />
                  <span>{copy.bg}<code>#{cleanHex(st.bg) || "0d0b08"}</code></span>
                </label>
                <label className="wb-colour">
                  <input type="color" value={`#${cleanHex(st.accent) || "d6b16a"}`} onChange={(e) => set("accent", e.target.value.slice(1))} />
                  <span>{copy.accent}<code>#{cleanHex(st.accent) || "d6b16a"}</code></span>
                </label>
              </div>
              <div className="wb-seg" role="radiogroup" aria-label={copy.font}>
                <span className="wb-segLabel">{copy.font}</span>
                {(["serif", "sans"] as const).map((f) => (
                  <button key={f} type="button" role="radio" aria-checked={st.font === f} data-on={st.font === f} data-font={f} onClick={() => set("font", f)}>
                    {f === "serif" ? copy.serif : copy.sans}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="wb-palettes" role="radiogroup" aria-label={copy.palette}>
              <span className="wb-segLabel">{copy.palette}</span>
              <div>
                {st.design !== "signature" && (
                  <button type="button" role="radio" aria-checked={st.palette === "default"} data-on={st.palette === "default"} onClick={() => set("palette", "default")} className="wb-swatch">
                    <i style={{ background: `linear-gradient(135deg, ${niche.bg} 50%, ${niche.accent} 50%)` }} />
                    <span>{copy.industryColours}</span>
                  </button>
                )}
                {palettes.map((p) => (
                  <button key={p.key} type="button" role="radio" aria-checked={st.palette === p.key} data-on={st.palette === p.key} onClick={() => set("palette", p.key)} className="wb-swatch">
                    <i style={{ background: `linear-gradient(135deg, ${p.colors.bg} 50%, ${p.colors.accent} 50%)` }} />
                    <span>{p.name[lang]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </fieldset>

        <a href="#wb-preview" className="wb-jump">{copy.seePreview} ↓</a>
      </div>

      {/* Live preview */}
      <div className="wb-previewCol" id="wb-preview">
        <div className="wb-sticky">
          <div className="wb-bar">
            <p className="wb-previewTitle">
              <span className="wb-live" aria-hidden="true" />
              {copy.preview} · <strong>{tier.name[lang]}</strong>
            </p>
            <div className="wb-views" role="radiogroup" aria-label={copy.preview}>
              <button type="button" role="radio" aria-checked={view === "phone"} data-on={view === "phone"} onClick={() => setView("phone")} aria-label={copy.phoneView}><Smartphone size={16} /></button>
              <button type="button" role="radio" aria-checked={view === "desktop"} data-on={view === "desktop"} onClick={() => setView("desktop")} aria-label={copy.desktopView}><Monitor size={16} /></button>
            </div>
          </div>
          <div className={`wb-device wb-${view}`}>
            <div ref={stageRef} className="wb-stage" style={{ "--s": scale } as React.CSSProperties}>
              <iframe key={view} src={src} title={`${copy.preview}: ${st.name || niche.sample}`} onLoad={() => setLoaded(true)} loading="lazy" />
              {!loaded && <span className="wb-loading">{copy.loading}</span>}
            </div>
          </div>
          <div className="wb-actions">
            <a href={demoHref(st)} target="_blank" rel="noopener" className="wb-btn wb-btnGhost">{copy.open} <ArrowUpRight size={15} /></a>
            <button
              type="button"
              className="wb-btn wb-btnGhost"
              onClick={() => {
                navigator.clipboard?.writeText(shareLink);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? copy.copied : copy.copy}
            </button>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${copy.shareText} ${shareLink}`)}`} target="_blank" rel="noopener noreferrer" className="wb-btn wb-btnGhost">{copy.share}</a>
            <a href="#get" className="wb-btn wb-btnGold">{copy.get.send} <Send size={15} /></a>
          </div>
        </div>
      </div>

      <GetForm lang={lang} copy={copy.get} st={st} tierName={tier.name[lang]} tierPrice={tier.price[lang]} industry={niche.label} link={shareLink} whatsapp={whatsapp} />
    </div>
  );
}

/** "Get this website": sends the choices and the preview link to the team by email, with WhatsApp as fallback. */
function GetForm({ lang, copy, st, tierName, tierPrice, industry, link, whatsapp }: { lang: Lang; copy: BuilderCopy["get"]; st: BuilderState; tierName: string; tierPrice: string; industry: string; link: string; whatsapp: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail">("idle");
  const summary = [
    `${lang === "de" ? "Branche" : "Industry"}: ${industry}`,
    `Design: ${tierName} (${tierPrice})`,
    st.design === "custom" ? `${lang === "de" ? "Farben" : "Colours"}: #${cleanHex(st.bg)} / #${cleanHex(st.accent)} · ${st.font} · ${st.base}` : st.palette !== "default" ? `${lang === "de" ? "Farben" : "Colours"}: ${st.palette}` : "",
    cleanLogo(st.logo) ? `Logo: ${cleanLogo(st.logo)}` : "",
    `${lang === "de" ? "Vorschau" : "Preview"}: ${link}`,
  ].filter(Boolean);
  const waText = `${lang === "de" ? "Hallo Arqora, ich möchte diese Website" : "Hi Arqora, I'd like this website"}${st.name ? ` (${st.name})` : ""}:\n${summary.join("\n")}`;
  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(waText)}`;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("contact") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          business: st.name,
          contact: [phone, email].filter(Boolean).join(" · "),
          interest: `Website builder · ${tierName}`,
          budget: tierPrice,
          message: [...summary, "", String(f.get("note") ?? "")].join("\n").trim(),
          lang,
          page: window.location.pathname,
          website: f.get("website"),
        }),
      });
      setState(r.ok ? "done" : "fail");
    } catch {
      setState("fail");
    }
  }

  return (
    <section id="get" className="wb-get" aria-labelledby="wb-get-title">
      <div className="wb-getIntro">
        <p className="ap-eyebrow">{copy.eyebrow}</p>
        <h2 id="wb-get-title" className="ap-h2"><span>{copy.title[0]}</span> <em className="ap-gold">{copy.title[1]}</em></h2>
        <p className="ap-lead">{copy.text}</p>
        <div className="wb-summary">
          <p>{copy.summary}</p>
          <ul>{summary.slice(0, -1).map((x) => <li key={x}><Check size={14} aria-hidden="true" />{x}</li>)}</ul>
        </div>
      </div>
      {state === "done" ? (
        <div className="wb-form wb-done" role="status">
          <span className="wb-doneMark"><Check size={26} /></span>
          <h3>{copy.done}</h3>
          <p>{copy.doneText}</p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="wb-btn wb-btnGold">{copy.whatsapp} <ArrowUpRight size={15} /></a>
        </div>
      ) : (
        <form className="wb-form" onSubmit={submit}>
          <label className="wb-field">
            <span>{copy.name} *</span>
            <input name="name" required maxLength={80} autoComplete="name" />
          </label>
          <label className="wb-field">
            <span>{copy.contact} *</span>
            <input name="contact" required maxLength={40} inputMode="tel" autoComplete="tel" placeholder={copy.contactPh} />
          </label>
          <label className="wb-field">
            <span>{copy.email}</span>
            <input name="email" type="email" maxLength={80} autoComplete="email" />
          </label>
          <label className="wb-field">
            <span>{copy.note}</span>
            <textarea name="note" rows={3} maxLength={1000} placeholder={copy.notePh} />
          </label>
          <input name="website" tabIndex={-1} autoComplete="off" className="wb-hp" aria-hidden="true" />
          <button type="submit" className="wb-btn wb-btnGold wb-submit" disabled={state === "sending"}>
            {state === "sending" ? copy.sending : copy.send} <Send size={15} />
          </button>
          {state === "fail" && (
            <p className="wb-fail" role="alert">
              {copy.fail} <a href={waHref} target="_blank" rel="noopener noreferrer">{copy.whatsapp}</a>
            </p>
          )}
          <p className="wb-privacy">{copy.privacy}</p>
        </form>
      )}
    </section>
  );
}
