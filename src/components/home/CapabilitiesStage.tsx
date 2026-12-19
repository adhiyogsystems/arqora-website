"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { CapGroup, CapKey } from "@/data/capabilities";

const icons: Record<CapKey, React.ReactNode> = {
  build: <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" />,
  ai: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z" /></>,
  integ: <><circle cx="5" cy="12" r="2.5" /><circle cx="19" cy="5" r="2.5" /><circle cx="19" cy="19" r="2.5" /><path d="M7.3 11 16.7 6M7.3 13l9.4 5" /></>,
  grow: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  advise: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
  hospital: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M12 8v8M8 12h8" /></>,
};

/** A small stepped glass pyramid. Dim at rest; lights tier by tier when its card is chosen. */
function Pyramid({ k }: { k: CapKey }) {
  const cx = 100;
  const tiers = [0, 1, 2, 3].map((i) => ({ a: 84 - i * 19, y: 138 - i * 27, i }));
  return (
    <svg viewBox="0 0 200 180" className="cx-pyr" aria-hidden="true">
      <ellipse cx={cx} cy="160" rx="92" ry="13" className="cx-floor" />
      {tiers.map(({ a, y, i }) => {
        const d = a * 0.38;
        const t = 13;
        return (
          <g key={i} className="cx-tier" style={{ "--t": i } as React.CSSProperties}>
            <path d={`M${cx - a} ${y}L${cx} ${y + d}V${y + d + t}L${cx - a} ${y + t}Z`} className="cx-l" />
            <path d={`M${cx + a} ${y}L${cx} ${y + d}V${y + d + t}L${cx + a} ${y + t}Z`} className="cx-r" />
            <path d={`M${cx - a} ${y}L${cx} ${y - d}L${cx + a} ${y}L${cx} ${y + d}Z`} className="cx-t" />
          </g>
        );
      })}
      <path d={`M${cx} 4V44`} className="cx-beam" />
      <g transform={`translate(${cx - 11} 30) scale(.92)`} className="cx-ico" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {icons[k]}
      </g>
    </svg>
  );
}

export function CapabilitiesStage({ groups, exploreLabel, countLabel }: { groups: CapGroup[]; exploreLabel: string; countLabel: string }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={root} className={`cx-row ${seen ? "cx-in" : ""}`}>
      {groups.map((x, i) => {
        const on = i === active;
        return (
          <li
            key={x.key}
            className="cx-card"
            data-on={on}
            style={{ "--i": i } as React.CSSProperties}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
          >
            <button type="button" className="cx-head" aria-expanded={on} aria-controls={`cx-body-${x.key}`} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="cx-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="cx-img"><Image src={`/capabilities/${x.key}.webp`} alt={x.title} fill sizes="(min-width: 1100px) 520px, 80px" /></span>
              <Pyramid k={x.key} />
              <span className="cx-title">{x.title}</span>
              {x.badge && <span className="cx-badge">{x.badge}</span>}
              <span className="cx-count">{x.items.length} {countLabel}</span>
            </button>
            <div id={`cx-body-${x.key}`} className="cx-body">
              <div className="cx-inner">
                <p className="cx-line">{x.line}</p>
                <ul className="cx-list">
                  {x.items.map((item, k) => (
                    <li key={item} style={{ "--k": k } as React.CSSProperties}>{item}</li>
                  ))}
                </ul>
                <Link href={x.href} className="cx-more" tabIndex={on ? 0 : -1}>
                  {exploreLabel}
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
