"use client";

import { ArrowUpRight, Check, Mail, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type Offer = { key: string; name: string; price: string; note?: string; text: string; points: string[]; badge?: string; cta: string };
export type Office = { key: string; city: string; country: string; role: string; tz: string };
export type TogetherCopy = {
  offersFoot: string;
  formTitle: string;
  formText: string;
  f: { name: string; business: string; contact: string; contactPh: string; interest: string; budget: string; message: string; messagePh: string; send: string; sending: string; required: string };
  interests: string[];
  budgets: string[];
  ok: string;
  okText: string;
  fallback: string;
  error: string;
  directTitle: string;
  whatsapp: string;
  call: string;
  email: string;
  officesTitle: string;
  open: string;
  closed: string;
};

/** Live local time and whether that office is in working hours (Mon–Sat, 9:00–19:00). */
function useClock(tz: string) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return { time: "--:--", open: false, ready: false };
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const hour = Number(get("hour"));
  return { time: `${get("hour")}:${get("minute")}`, open: get("weekday") !== "Sun" && hour >= 9 && hour < 19, ready: true };
}

function OfficeRow({ o, copy }: { o: Office; copy: TogetherCopy }) {
  const c = useClock(o.tz);
  return (
    <li className="tg-office">
      <span className="tg-ocity">{o.city}<em>{o.country} · {o.role}</em></span>
      <span className="tg-otime" suppressHydrationWarning>{c.time}</span>
      <span className="tg-ostate" data-open={c.open} data-ready={c.ready}>{c.ready ? (c.open ? copy.open : copy.closed) : "\u00a0"}</span>
    </li>
  );
}

export function TogetherForm({ offers, offices, copy, lang, whatsapp, phone, email, initialInterest = "", initialMessage = "", hideOffers = false }: { offers: Offer[]; offices: Office[]; copy: TogetherCopy; lang: string; whatsapp: string | null; phone: string; email: string; initialInterest?: string; initialMessage?: string; hideOffers?: boolean }) {
  const [interest, setInterest] = useState(initialInterest);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fallback" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const choose = (name: string) => {
    setInterest(name);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus({ preventScroll: true }), 500);
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, lang, page: location.pathname }) });
      if (r.ok) {
        setState("ok");
        return;
      }
      if (r.status === 422) {
        setState("error");
        return;
      }
    } catch {
      /* falls through to the fallback below */
    }
    // Email service not set up or unreachable: hand the message to WhatsApp or email so it is never lost.
    const msg = [`${data.name}${data.business ? ` (${data.business})` : ""}`, data.interest, data.budget, data.message, data.contact].filter(Boolean).join("\n");
    const href = whatsapp ? `${whatsapp.split("?")[0]}?text=${encodeURIComponent(msg)}` : `mailto:${email}?subject=${encodeURIComponent(`Enquiry: ${data.name}`)}&body=${encodeURIComponent(msg)}`;
    window.open(href, "_blank", "noopener");
    setState("fallback");
  }

  return (
    <>
      {!hideOffers && <>
      <ol className="tg-offers">
        {offers.map((o, i) => (
          <li key={o.key} className="tg-offer" data-badge={Boolean(o.badge)} style={{ "--i": i } as React.CSSProperties}>
            {o.badge && <span className="tg-badge">{o.badge}</span>}
            <h3 className="tg-oname">{o.name}</h3>
            <p className="tg-price">{o.price}</p>
            {o.note && <p className="tg-note">{o.note}</p>}
            <p className="tg-otext">{o.text}</p>
            <ul className="tg-points">
              {o.points.map((p) => <li key={p}><Check size={14} aria-hidden="true" />{p}</li>)}
            </ul>
            <button type="button" className="tg-choose" onClick={() => choose(o.name)}>{o.cta}<ArrowUpRight size={14} aria-hidden="true" /></button>
          </li>
        ))}
      </ol>
      <p className="tg-offersFoot">{copy.offersFoot}</p>
      </>}

      <div className="tg-connect">
        <form ref={formRef} id="enquiry" className="tg-form" onSubmit={onSubmit}>
          <h3 className="tg-ftitle">{copy.formTitle}</h3>
          <p className="tg-ftext">{copy.formText}</p>
          {state === "ok" ? (
            <div className="tg-done" role="status">
              <span className="tg-tick"><Check size={22} aria-hidden="true" /></span>
              <strong>{copy.ok}</strong>
              <p>{copy.okText}</p>
            </div>
          ) : (
            <>
              <div className="tg-grid">
                <label className="tg-field"><span>{copy.f.name} *</span><input name="name" required maxLength={80} autoComplete="name" /></label>
                <label className="tg-field"><span>{copy.f.business}</span><input name="business" maxLength={120} autoComplete="organization" /></label>
                <label className="tg-field tg-wide"><span>{copy.f.contact} *</span><input name="contact" required maxLength={120} placeholder={copy.f.contactPh} autoComplete="email" /></label>
                <label className="tg-field">
                  <span>{copy.f.interest}</span>
                  <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
                    <option value="">—</option>
                    {[...offers.map((o) => o.name), ...copy.interests].map((x) => <option key={x} value={x}>{x}</option>)}
                  </select>
                </label>
                <label className="tg-field">
                  <span>{copy.f.budget}</span>
                  <select name="budget" defaultValue="">
                    <option value="">—</option>
                    {copy.budgets.map((x) => <option key={x} value={x}>{x}</option>)}
                  </select>
                </label>
                <label className="tg-field tg-wide"><span>{copy.f.message} *</span><textarea name="message" defaultValue={initialMessage} required minLength={5} maxLength={3000} rows={4} placeholder={copy.f.messagePh} /></label>
                <label className="tg-hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <button type="submit" className="tg-send" disabled={state === "sending"}>
                {state === "sending" ? copy.f.sending : copy.f.send}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p className="tg-req">{copy.f.required}</p>
              {state === "fallback" && <p className="tg-msg" role="status">{copy.fallback}</p>}
              {state === "error" && <p className="tg-msg tg-err" role="alert">{copy.error}</p>}
            </>
          )}
        </form>

        <aside className="tg-side">
          <h3 className="tg-stitle">{copy.directTitle}</h3>
          <div className="tg-direct">
            {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="tg-dbtn tg-wa"><MessageCircle size={18} aria-hidden="true" />{copy.whatsapp}</a>}
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="tg-dbtn"><Phone size={18} aria-hidden="true" />{copy.call}<em>{phone}</em></a>
            <a href={`mailto:${email}`} className="tg-dbtn"><Mail size={18} aria-hidden="true" />{copy.email}<em>{email}</em></a>
          </div>
          <h3 className="tg-stitle tg-st2">{copy.officesTitle}</h3>
          <ul className="tg-offices">
            {offices.map((o) => <OfficeRow key={o.key} o={o} copy={copy} />)}
          </ul>
        </aside>
      </div>
    </>
  );
}
