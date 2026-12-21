"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";

const copy = {
  en: {
    eyebrow: "ARQORATECH",
    title: "Intelligence,",
    accent: "Architected.",
    lead: "We engineer intelligent digital systems that turn ambitious ideas into reality.",
    cta: "Explore Our Capabilities",
    cta2: "See Our Work",
    tags: ["ARCHITECTURE", "INTELLIGENCE", "ENGINEERING"],
    scroll: "SCROLL TO EXPLORE",
  },
  de: {
    eyebrow: "ARQORATECH",
    title: "Intelligenz,",
    accent: "architektiert.",
    lead: "Wir entwickeln intelligente digitale Systeme, die ehrgeizige Ideen Wirklichkeit werden lassen.",
    cta: "Unsere Leistungen entdecken",
    cta2: "Unsere Projekte",
    tags: ["ARCHITEKTUR", "INTELLIGENZ", "ENGINEERING"],
    scroll: "ZUM ENTDECKEN SCROLLEN",
  },
};

type Geo = { id: string; w: number; h: number; cx: number; hy: number; r: [number, number, number]; k: number; ripples: number };

/** One composition of the three arches, their glow and their reflection. Pure SVG. */
function Arches({ id, w, h, cx, hy, r, k, ripples }: Geo) {
  const top = hy - r[0];
  const arc = (rad: number) => `M${cx - rad} ${hy}A${rad} ${rad} 0 0 1 ${cx + rad} ${hy}`;
  const widths = [3.2 * k, 2.4 * k, 1.4 * k];
  const halo = [[[64, 0.045], [36, 0.08], [16, 0.16], [7, 0.3]], [[22, 0.05], [9, 0.11], [4.5, 0.2]], [[10, 0.04], [4, 0.1]]];
  const lines = Array.from({ length: ripples }, (_, i) => {
    const y = hy + 10 + i * ((h - hy - 14) / ripples);
    const col = [cx - r[0], cx - r[1], cx + r[1], cx + r[0]][(i * 3) % 4];
    const len = (20 + ((i * 53) % 60)) * (k > 0.8 ? 1 : 0.5);
    return { y, x: col - len / 2 + ((i * 29) % 14) - 7, len, o: 0.5 - (i / ripples) * 0.4 };
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="ah-svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-s`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={hy}>
          <stop offset="0" stopColor="#ffe6b3" />
          <stop offset=".5" stopColor="#cfa05a" />
          <stop offset="1" stopColor="#ffdba3" />
        </linearGradient>
        <radialGradient id={`${id}-in`} gradientUnits="userSpaceOnUse" cx={cx} cy={hy} r={r[1]}>
          <stop offset="0" stopColor="#e0a14a" stopOpacity=".34" />
          <stop offset=".6" stopColor="#c8873a" stopOpacity=".07" />
          <stop offset="1" stopColor="#c8873a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-top`} gradientUnits="userSpaceOnUse" cx={cx} cy={top} r={r[0] * 0.2}>
          <stop offset="0" stopColor="#ffc46e" stopOpacity=".24" />
          <stop offset="1" stopColor="#ffc46e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-foot`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={r[0] * 0.42}>
          <stop offset="0" stopColor="#ffe2ae" stopOpacity="1" />
          <stop offset=".25" stopColor="#f6b45c" stopOpacity=".5" />
          <stop offset=".6" stopColor="#e08a30" stopOpacity=".14" />
          <stop offset="1" stopColor="#f0a04b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-hz`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffcf86" stopOpacity="0" />
          <stop offset=".5" stopColor="#ffe0a8" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffcf86" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-spread`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity=".5" />
          <stop offset=".5" stopColor="#e0a14a" stopOpacity=".14" />
          <stop offset="1" stopColor="#e0a14a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-beam`} gradientUnits="userSpaceOnUse" x1="0" y1={hy} x2="0" y2={h}>
          <stop offset="0" stopColor="#ffd9a0" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" x1="0" y1={hy} x2="0" y2={h}>
          <stop offset="0" stopColor="#fff" stopOpacity=".8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="0" y={hy} width={w} height={h - hy}>
          <rect x="0" y={hy} width={w} height={h - hy} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>

      {/* aura: grows after the arches are lit */}
      <g className="ah-aura">
        <ellipse cx={cx} cy={hy} rx={r[1]} ry={r[1] * 0.95} fill={`url(#${id}-in)`} />
        <circle cx={cx} cy={top} r={r[0] * 0.2} fill={`url(#${id}-top)`} />
        <circle cx={cx - r[0]} cy={hy} r={r[0] * 0.42} fill={`url(#${id}-foot)`} />
        <circle cx={cx + r[0]} cy={hy} r={r[0] * 0.42} fill={`url(#${id}-foot)`} />
        <circle cx={cx - r[1]} cy={hy} r={r[0] * 0.22} fill={`url(#${id}-foot)`} opacity=".8" />
        <circle cx={cx + r[1]} cy={hy} r={r[0] * 0.22} fill={`url(#${id}-foot)`} opacity=".8" />
        {[-r[0], r[0], -r[1], r[1]].map((dx, i) => (
          <g key={dx}>
            <circle cx={cx + dx} cy={hy} r={(i < 2 ? 4.5 : 3) * k} fill="#fff1cf" opacity=".9" />
          </g>
        ))}
      </g>

      {/* faint structure, always there */}
      <g fill="none" stroke="#d9a24a" strokeOpacity=".1" strokeWidth={k}>
        {r.map((rad) => <path key={rad} d={arc(rad)} />)}
      </g>

      {/* the arches: traced by light, outer first */}
      {r.map((rad, i) => (
        <g key={rad} fill="none" strokeLinecap="round" className={`ah-arch ah-arch-${i}`}>
          {halo[i].map(([wd, op]) => <path key={wd} d={arc(rad)} pathLength="1" className="ah-trace" stroke="#f0b865" strokeOpacity={op} strokeWidth={wd * k} />)}
          <path d={arc(rad)} pathLength="1" className="ah-trace" stroke={`url(#${id}-s)`} strokeOpacity={i === 2 ? 0.7 : 1} strokeWidth={widths[i]} />
          {i === 0 && <path d={arc(rad - 9 * k)} pathLength="1" className="ah-trace" stroke="#ffdca0" strokeOpacity=".22" strokeWidth={1 * k} />}
          {i === 2 && <path d={arc(rad - 10 * k)} pathLength="1" className="ah-trace" stroke="#ffdca0" strokeOpacity=".28" strokeWidth={0.8 * k} />}
          {i === 2 && <path d={arc(rad - 22 * k)} pathLength="1" className="ah-trace" stroke="#d9a24a" strokeOpacity=".12" strokeWidth={0.7 * k} />}
          <path d={arc(rad)} pathLength="1" className="ah-head ah-head-glow" stroke="#ffb94f" strokeOpacity=".55" strokeWidth={(i === 0 ? 22 : 16) * k} />
          <path d={arc(rad)} pathLength="1" className="ah-head" stroke="#fff6e0" strokeWidth={(i === 0 ? 5 : 4) * k} />
          {i === 0 && <path d={arc(rad)} pathLength="1" className="ah-glint" stroke="#fff1cf" strokeWidth={widths[0] * 1.5} />}
        </g>
      ))}

      {/* horizon and its reflection */}
      <g className="ah-water">
        <ellipse cx={cx} cy={hy} rx={r[0] * 0.9} ry={r[0] * 0.07} fill={`url(#${id}-spread)`} />
        <ellipse cx={cx} cy={hy + r[0] * 0.18} rx={r[0] * 0.6} ry={r[0] * 0.2} fill={`url(#${id}-spread)`} opacity=".5" />
        <rect x={cx - r[0] * 1.45} y={hy - k * 0.9} width={r[0] * 2.9} height={k * 1.8} fill={`url(#${id}-hz)`} />
        <ellipse cx={cx} cy={hy} rx={r[2] * 0.42} ry={4 * k} fill="#fff0cc" opacity=".55" />
        <g mask={`url(#${id}-m)`}>
          <g transform={`translate(0 ${hy * 2}) scale(1 -1)`} fill="none" strokeLinecap="round">
            <path d={arc(r[0])} stroke={`url(#${id}-s)`} strokeOpacity=".8" strokeWidth={widths[0] * 1.3} />
            <path d={arc(r[0])} stroke="#f0b865" strokeOpacity=".16" strokeWidth={9 * k} />
            <path d={arc(r[1])} stroke={`url(#${id}-s)`} strokeOpacity=".6" strokeWidth={widths[1] * 1.3} />
            <path d={arc(r[2])} stroke={`url(#${id}-s)`} strokeOpacity=".35" strokeWidth={widths[2]} />
          </g>
          {[-r[0], -r[1], r[1], r[0]].map((dx, i) => (
            <g key={dx} opacity={i === 0 || i === 3 ? 1 : 0.6}>
              <rect x={cx + dx - 9 * k} y={hy} width={18 * k} height={h - hy} fill={`url(#${id}-beam)`} opacity=".45" />
              <rect x={cx + dx - 2 * k + (i - 1.5) * 6 * k} y={hy} width={3.5 * k} height={(h - hy) * 0.8} fill={`url(#${id}-beam)`} opacity=".8" />
            </g>
          ))}
          <circle cx={cx - r[0]} cy={hy + 20 * k} r={r[0] * 0.14} fill={`url(#${id}-foot)`} opacity=".55" />
          <circle cx={cx + r[0]} cy={hy + 20 * k} r={r[0] * 0.14} fill={`url(#${id}-foot)`} opacity=".55" />
        </g>
        <g fill="#ffd9a0">
          {lines.map((l, i) => <rect key={i} x={l.x} y={l.y} width={l.len} height={1.3 * (k > 0.8 ? 1 : 0.8)} rx=".6" opacity={l.o * 0.3} />)}
        </g>
      </g>
    </svg>
  );
}

const desktop: Geo = { id: "ahd", w: 1600, h: 900, cx: 800, hy: 735, r: [640, 530, 450], k: 1, ripples: 12 };
const mobile: Geo = { id: "ahm", w: 400, h: 345, cx: 200, hy: 310, r: [196, 165, 135], k: 0.55, ripples: 6 };

export function ArchHero({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  // Ambient loops stop while the tab is hidden.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const sync = () => el.classList.toggle("ah-paused", document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const rise = (delay: number, y = 14) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 0.8, 0.2, 1] as [number, number, number, number] },
    className: "ah-m",
  });

  return (
    <section ref={root} id="p-home" data-theme="dark" className="panel ah relative overflow-hidden text-[#f4ecdc]">
      <noscript>
        <style>{".ah-m{opacity:1!important;transform:none!important}"}</style>
      </noscript>
      <div className="ah-stage">
        <div className="ah-art ah-art-wide"><div aria-hidden="true" className="ah-atmo" /><Arches {...desktop} /></div>
        <div className="ah-art ah-art-tall"><div aria-hidden="true" className="ah-atmo" /><Arches {...mobile} /></div>

        <LazyMotion features={domAnimation} strict>
          <div className="ah-copy">
            <m.p {...rise(0.7, 8)} className="ah-m ah-eyebrow"><span aria-hidden="true" />{c.eyebrow}<span aria-hidden="true" /></m.p>
            <m.h1 {...rise(0.85, 18)} className="ah-m ah-title">
              <span>{c.title}</span> <span className="ah-gold">{c.accent}</span>
            </m.h1>
            <m.p {...rise(1.15)} className="ah-m ah-lead">{c.lead}</m.p>
            <m.div {...rise(1.4)} className="ah-m ah-cta">
              <Link href="#capabilities" className="ah-btn ah-btn-gold">
                {c.cta}
                <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
              <Link href={localePath(lang, "/work")} className="ah-btn ah-btn-line">
                {c.cta2}
                <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </m.div>
            {lang === "en" && (
              <m.div {...rise(1.5, 6)} className="ah-m ah-offerWrap">
                <Link href="/free-website" className="ah-offer"><span className="ah-offerTag">Limited offer</span>Free website for your business<span aria-hidden="true">→</span></Link>
              </m.div>
            )}
            <m.ul {...rise(1.6, 6)} className="ah-m ah-tags" aria-label="ArqoraTech">
              {c.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </m.ul>
          </div>
          <m.a {...rise(2.1, 0)} href="#philosophy" className="ah-m ah-scroll">
            <span aria-hidden="true" className="ah-scroll-line" />
            <span>{c.scroll}</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </m.a>
        </LazyMotion>
      </div>
    </section>
  );
}
