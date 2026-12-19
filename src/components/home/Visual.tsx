/* eslint-disable @next/next/no-img-element -- the photo comes from Unsplash's image CDN, sized via URL parameters */
import { Check, MessageCircle, Phone, Star, TriangleAlert, X } from "lucide-react";
import Image from "next/image";

import type { VisualKind } from "@/data/aspects";
import { BrowserFrame, PhoneFrame } from "@/components/home/frames";
import { Logo } from "@/components/Logo";
import { homeText } from "@/data/home";
import { img, looks } from "@/demo/looks";
import type { Lang } from "@/i18n/config";

const card = "relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border border-[#f0c27a]/20 bg-gradient-to-br from-[#1d160d] to-[#0a0705] p-4 text-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] sm:p-6";
const bar = "rounded-full bg-white/10";

const bars = [38, 55, 44, 70, 62, 88, 100];

/**
 * A small picture for each offering, used in the header tray and on the
 * aspect pages. Pure markup, no words except the ones passed in, so it works
 * in every language.
 */
export function Visual({ kind, lang, className = "" }: { kind: VisualKind; lang: Lang; className?: string }) {
  const h = homeText[lang];

  if (kind === "site")
    return (
      <div className={`relative flex aspect-[4/3] w-full items-center justify-center ${className}`}>
        <BrowserFrame src="/showcase/desk-restaurant.jpg" alt="" url="your-brand.com" sizes="(min-width: 1024px) 520px, 90vw" className="w-[88%]" />
        <PhoneFrame src="/showcase/phone-restaurant.jpg" alt="" sizes="140px" className="absolute -bottom-3 right-1 w-[22%] max-w-[8rem]" />
      </div>
    );

  if (kind === "app")
    return (
      <div className={`relative flex aspect-[4/3] w-full items-center justify-center gap-4 ${className}`}>
        <PhoneFrame src="/showcase/phone-gym.jpg" alt="" sizes="200px" className="w-[30%] max-w-[9.5rem] -rotate-6" />
        <PhoneFrame src="/showcase/phone-clinic.jpg" alt="" sizes="200px" className="mt-6 w-[30%] max-w-[9.5rem] rotate-3" />
        <PhoneFrame src="/showcase/phone-salon.jpg" alt="" sizes="200px" className="hidden w-[26%] max-w-[8rem] rotate-6 sm:block" />
      </div>
    );

  if (kind === "dashboard")
    return (
      <div className={`${card} ${className}`}>
        <div className="grid grid-cols-3 gap-2">
          {[["248", "text-iris"], ["₹4.2L", "text-saffron"], ["86%", "text-[#7ee0a3]"]].map(([v, c]) => (
            <div key={v} className="rounded-xl bg-white/[0.06] p-3">
              <p className={`font-display text-lg font-semibold sm:text-2xl ${c}`}>{v}</p>
              <span className={`mt-2 block h-1.5 w-2/3 ${bar}`} />
            </div>
          ))}
        </div>
        <div data-reveal className="mt-4 flex h-[48%] items-end gap-2 rounded-xl bg-white/[0.04] p-3">
          {bars.map((v, i) => (
            <span key={i} style={{ height: `${v}%`, "--b": i } as React.CSSProperties} className="grow-bar flex-1 rounded-t-md bg-gradient-to-t from-brand to-iris" />
          ))}
        </div>
      </div>
    );

  if (kind === "hms") {
    const m = h.flagship.mock;
    return (
      <div className={`${card} ${className}`}>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[[m.patients, "248"], [m.beds, "86%"], [m.revenue, "₹4.2L"]].map(([l, v]) => (
            <div key={l} className="rounded-xl bg-white/[0.06] p-2.5">
              <p className="font-display text-lg font-semibold sm:text-xl">{v}</p>
              <p className="truncate text-[10px] text-mute">{l}</p>
            </div>
          ))}
        </div>
        <ul className="mt-3 space-y-1">
          {m.rows.slice(0, 3).map(([n, d, t], i) => (
            <li key={n} style={{ "--q": i } as React.CSSProperties} className="queue-row flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs">
              <span className="truncate font-medium">{n}</span>
              <span className="shrink-0 text-mute">{d}</span>
              <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold">{t}</span>
            </li>
          ))}
        </ul>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl bg-white/[0.06] px-3 py-2 text-[11px] sm:inset-x-6 sm:bottom-5">
          <span className="font-semibold text-saffron">{m.offline}</span>
          <span className="relative mx-3 h-px flex-1 bg-white/15">
            {[0, 1].map((p) => (
              <span key={p} style={{ "--p": p, "--dist": "5rem" } as React.CSSProperties} className="packet absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-iris" />
            ))}
          </span>
          <span className="font-semibold text-[#7ee0a3]">{m.online}</span>
        </div>
      </div>
    );
  }

  if (kind === "gov")
    return (
      <div className={`${card} ${className}`}>
        <div className="flex items-center gap-2"><span className="h-7 w-7 rounded-lg bg-iris/30" /><span className={`h-2 w-1/3 ${bar}`} /></div>
        <ul className="mt-4 space-y-2.5">
          {[78, 62, 88, 54].map((w, i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-3 py-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7ee0a3]/20 text-[#7ee0a3]"><Check size={14} strokeWidth={3} /></span>
              <span style={{ width: `${w}%` }} className={`h-2 ${bar}`} />
            </li>
          ))}
        </ul>
        <span className="absolute bottom-4 right-4 rotate-[-8deg] rounded-md border-2 border-saffron/70 px-3 py-1 text-xs font-bold uppercase tracking-widest text-saffron/80">e-gov</span>
      </div>
    );

  if (kind === "chat")
    return (
      <div className={`${card} flex flex-col justify-center gap-2.5 ${className}`}>
        <div className="mb-1 flex items-center gap-2 text-xs text-mute"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25d366] text-white"><MessageCircle size={13} /></span> WhatsApp</div>
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#d9fdd3] px-3.5 py-2 text-[13px] text-ink">{h.services.mock.chatIn}</p>
        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2 text-[13px] text-ink">{h.services.mock.chatOut}</p>
        <p className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2.5" aria-hidden="true">
          {[0, 1, 2].map((d) => (
            <span key={d} style={{ animationDelay: `${d * 150}ms` }} className="h-1.5 w-1.5 animate-bounce rounded-full bg-saffron" />
          ))}
        </p>
      </div>
    );

  if (kind === "flow")
    return (
      <div className={`${card} flex items-center justify-center ${className}`}>
        <div className="flex w-full items-center justify-between gap-1">
          {["WhatsApp", "AI", "Sheets", "Email"].map((n, i, a) => (
            <div key={n} className="flex flex-1 items-center">
              <span className={`mx-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 text-[10px] font-semibold sm:h-16 sm:w-16 sm:text-xs ${i === 1 ? "bg-iris/25 text-iris" : "bg-white/[0.06]"}`}>{n}</span>
              {i < a.length - 1 && (
                <span className="relative h-px flex-1 bg-white/20" aria-hidden="true">
                  <span style={{ "--p": i, "--dist": "2.6rem" } as React.CSSProperties} className="packet absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-saffron" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    );

  if (kind === "rank")
    return (
      <div className={`${card} ${className}`}>
        <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs text-mute"><span className="h-2 w-2 rounded-full bg-iris" /><span className={`h-2 w-1/2 ${bar}`} /></div>
        <ul className="mt-4 space-y-2.5">
          {[0, 1, 2].map((i) => (
            <li key={i} className={`flex items-center gap-3 rounded-2xl p-3 ${i === 0 ? "bg-saffron/15 ring-1 ring-saffron/50" : "bg-white/[0.05]"}`}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${i === 0 ? "bg-saffron text-night" : "bg-white/10"}`}>#{i + 1}</span>
              <span className="flex-1 space-y-1.5">
                <span className={`block h-2 w-2/3 ${bar}`} />
                <span className="flex gap-0.5 text-saffron">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={11} fill={i === 0 || s < 4 ? "currentColor" : "none"} />)}</span>
              </span>
              {i === 0 && <span className="shine rounded-full bg-saffron px-2.5 py-1 text-[10px] font-bold text-night">Maps</span>}
            </li>
          ))}
        </ul>
      </div>
    );

  if (kind === "ads")
    return (
      <div className={`${card} ${className}`}>
        <div className="flex items-end justify-between">
          <div className="flex gap-1.5">{["G", "M", "▶"].map((c) => <span key={c} className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold">{c}</span>)}</div>
          <p className="font-display text-3xl font-semibold text-saffron sm:text-4xl">3.4×</p>
        </div>
        <div data-reveal className="mt-4 h-[52%] rounded-xl bg-white/[0.04] p-3">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
            <path pathLength="1" className="draw" d="M0 36 C 12 34, 18 28, 30 26 S 52 22, 62 14 S 86 6, 100 3" fill="none" stroke="#d9a24a" strokeWidth="1.8" strokeLinecap="round" />
            <path pathLength="1" className="draw" d="M0 38 C 20 37, 40 36, 60 33 S 85 30, 100 28" fill="none" stroke="#e6c98e" strokeWidth="1.2" strokeLinecap="round" opacity=".6" />
          </svg>
        </div>
      </div>
    );

  if (kind === "social")
    return (
      <div className={`${card} grid grid-cols-3 gap-2 ${className}`}>
        {["phone-restaurant", "phone-salon", "phone-bakery", "phone-hotel", "phone-clinic", "phone-gym"].map((n, i) => (
          <div key={n} className="relative overflow-hidden rounded-xl">
            <Image src={`/showcase/${n}.jpg`} alt="" fill sizes="140px" className="object-cover object-top" />
            <span className="absolute bottom-1 left-1 flex items-center gap-1 rounded-full bg-black/55 px-1.5 py-0.5 text-[9px] font-semibold backdrop-blur">♥ {[1.2, 3.4, 880, 2.1, 640, 1.8][i]}{i === 2 || i === 4 ? "" : "k"}</span>
          </div>
        ))}
      </div>
    );

  if (kind === "photo")
    return (
      <div className={`${card} p-3 sm:p-4 ${className}`}>
        <div className="relative h-full overflow-hidden rounded-2xl">
          <img src={img(looks.clinic.hero, 900)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"].map((c) => (
            <span key={c} className={`absolute h-5 w-5 border-white/90 ${c}`} />
          ))}
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1 text-[10px] font-semibold tracking-wider backdrop-blur">f/1.8 · 1/250 · ISO 100</span>
          <span className="absolute right-4 top-4 flex items-center gap-1.5 text-[10px] font-bold text-white"><span className="pulse-ring h-2 w-2 rounded-full bg-red-500" /> REC</span>
        </div>
      </div>
    );

  if (kind === "reviews")
    return (
      <div className={`${card} flex items-center gap-5 ${className}`}>
        <div className="text-center">
          <p className="font-display text-6xl font-semibold">4.9</p>
          <p className="mt-1 flex justify-center gap-0.5 text-saffron">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={14} fill="currentColor" />)}</p>
        </div>
        <ul className="flex-1 space-y-2">
          {[92, 6, 2, 0, 0].map((w, i) => (
            <li key={i} className="flex items-center gap-2 text-[11px] text-mute">
              {5 - i}<span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><span style={{ width: `${w}%` }} className="block h-full rounded-full bg-saffron" /></span>
            </li>
          ))}
        </ul>
      </div>
    );

  if (kind === "brand")
    return (
      <div className={`${card} flex items-center gap-5 ${className}`}>
        <div className="flex flex-1 flex-col items-center gap-3">
          <Logo size={88} />
          <span className="font-display text-xl font-semibold tracking-tight">arqora</span>
        </div>
        <div className="space-y-3">
          <div className="flex gap-2">{["#3b4bd8", "#151b4d", "#e6c98e", "#d9a24a"].map((c) => <span key={c} style={{ background: c }} className="h-9 w-9 rounded-full ring-2 ring-white/20" />)}</div>
          <p className="font-display text-4xl font-semibold leading-none">Aa</p>
          <span className={`block h-2 w-24 ${bar}`} /><span className={`block h-2 w-16 ${bar}`} />
        </div>
      </div>
    );

  if (kind === "roadmap")
    return (
      <div className={`${card} ${className}`}>
        <ol className="relative flex h-full flex-col justify-between border-l border-white/15 pl-6">
          {["W1", "W2", "W3", "W4"].map((w, i) => (
            <li key={w} className="relative">
              <span className={`absolute -left-[1.95rem] top-1 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-[#10143a] ${i < 3 ? "bg-saffron" : "bg-white/25"}`} />
              <div className="flex items-center gap-3"><span className="w-7 text-xs font-bold text-saffron">{w}</span><span style={{ width: `${[70, 55, 80, 40][i]}%` }} className={`h-2.5 ${bar}`} /></div>
            </li>
          ))}
        </ol>
      </div>
    );

  if (kind === "audit")
    return (
      <div className={`${card} ${className}`}>
        <ul className="space-y-2.5">
          {[["ok", 70], ["warn", 58], ["bad", 84], ["ok", 46]].map(([s, w], i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-3 py-3">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${s === "ok" ? "bg-[#7ee0a3]/20 text-[#7ee0a3]" : s === "warn" ? "bg-saffron/20 text-saffron" : "bg-red-400/20 text-red-300"}`}>
                {s === "ok" ? <Check size={14} strokeWidth={3} /> : s === "warn" ? <TriangleAlert size={14} /> : <X size={14} strokeWidth={3} />}
              </span>
              <span style={{ width: `${w}%` }} className={`h-2 ${bar}`} />
            </li>
          ))}
        </ul>
      </div>
    );

  // call
  return (
    <div className={`${card} flex flex-col items-center justify-center gap-4 text-center ${className}`}>
      <span className="pulse-ring flex h-16 w-16 items-center justify-center rounded-full bg-[#25d366] text-white"><Phone size={26} /></span>
      <p className="font-display text-5xl font-semibold">10<span className="ml-1 text-xl text-mute">min</span></p>
      <span className="flex gap-2">{[0, 1, 2].map((i) => <span key={i} className="h-9 w-9 rounded-full bg-gradient-to-br from-iris to-brand ring-2 ring-night" style={{ marginLeft: i ? "-0.6rem" : 0 }} />)}</span>
    </div>
  );
}
