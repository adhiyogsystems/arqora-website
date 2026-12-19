"use client";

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

/** A stepped glass pyramid: one tier per capability group, bottom to top. */
function Pyramid({ active, labels }: { active: number; labels: string[] }) {
  const cx = 230;
  const tiers = labels.map((_, i) => {
    const a = 200 - i * 30;
    const y = 330 - i * 42;
    return { a, y, d: a * 0.36, t: 20 };
  });
  return (
    <svg viewBox="0 0 460 400" className="cp-pyr" aria-hidden="true">
      <defs>
        <linearGradient id="cp-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff8e6" />
          <stop offset="1" stopColor="#f1dcb2" />
        </linearGradient>
        <linearGradient id="cp-on" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe7b0" />
          <stop offset=".55" stopColor="#efb75f" />
          <stop offset="1" stopColor="#c98a32" />
        </linearGradient>
        <linearGradient id="cp-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1b65c" stopOpacity="0" />
          <stop offset="1" stopColor="#f1b65c" stopOpacity=".55" />
        </linearGradient>
        <radialGradient id="cp-floor">
          <stop offset="0" stopColor="#e9b264" stopOpacity=".45" />
          <stop offset="1" stopColor="#e9b264" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy="368" rx="215" ry="30" fill="url(#cp-floor)" />
      <ellipse cx={cx} cy="362" rx="222" ry="34" fill="none" stroke="#c69446" strokeOpacity=".35" strokeDasharray="3 6" />
      <g key={active} className="cp-tiers">
        {tiers.map(({ a, y, d, t }, i) => {
          const on = i === active;
          return (
            <g key={i} className={`cp-tier ${on ? "is-on" : ""}`} style={{ "--i": i } as React.CSSProperties}>
              <path d={`M${cx - a} ${y}L${cx} ${y + d}V${y + d + t}L${cx - a} ${y + t}Z`} className="cp-left" />
              <path d={`M${cx + a} ${y}L${cx} ${y + d}V${y + d + t}L${cx + a} ${y + t}Z`} className="cp-right" />
              <path d={`M${cx - a} ${y}L${cx} ${y - d}L${cx + a} ${y}L${cx} ${y + d}Z`} className="cp-top" />
              <path d={`M${cx - a * 0.55} ${y}L${cx} ${y - d * 0.55}L${cx + a * 0.55} ${y}L${cx} ${y + d * 0.55}Z`} className="cp-inner" />
            </g>
          );
        })}
      </g>
      <rect x={cx - 9} y="20" width="18" height={tiers[5].y - 20} fill="url(#cp-beam)" className="cp-beam" />
      <circle cx={cx} cy={tiers[5].y - 2} r="5" className="cp-apex" />
      {/* label pinned to the lit tier */}
      <g key={`l${active}`} className="cp-tag">
        <path d={`M${cx + tiers[active].a} ${tiers[active].y + 10}H${Math.min(cx + tiers[active].a + 40, 440)}`} stroke="#b9822f" strokeWidth="1.2" />
        <circle cx={cx + tiers[active].a} cy={tiers[active].y + 10} r="3.5" fill="#b9822f" />
      </g>
    </svg>
  );
}

export function CapabilitiesStage({ groups, exploreLabel, countLabel }: { groups: CapGroup[]; exploreLabel: string; countLabel: string }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The stage is display: contents on desktop (no box), so watch the section around it.
    const el = root.current?.closest("section") ?? root.current;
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

  const g = groups[active];

  return (
    <div ref={root} className={`cp-stage ${seen ? "cp-in" : ""}`}>
      <div className="cp-cards" role="tablist" aria-orientation="vertical">
        {groups.map((x, i) => (
          <button
            key={x.key}
            type="button"
            role="tab"
            id={`cp-tab-${x.key}`}
            aria-selected={i === active}
            aria-controls={`cp-panel-${x.key}`}
            className="cp-card"
            style={{ "--i": i } as React.CSSProperties}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span className="cp-num">{String(i + 1).padStart(2, "0")}</span>
            <svg className="cp-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[x.key]}</svg>
            <span className="cp-cardTitle">{x.title}</span>
            <span className="cp-cardLine">{x.line}</span>
            <span className="cp-count">{x.items.length} {countLabel}{x.badge && <em className="cp-badge">{x.badge}</em>}</span>
          </button>
        ))}
      </div>

      <div className="cp-side">
        <Pyramid active={active} labels={groups.map((x) => x.title)} />
        <div className="cp-panels">
          {groups.map((x, i) => (
            <div key={x.key} id={`cp-panel-${x.key}`} role="tabpanel" aria-labelledby={`cp-tab-${x.key}`} className="cp-panel" data-on={i === active}>
              <h3 className="cp-panelTitle">{x.title}</h3>
              <ul className="cp-chips">
                {x.items.map((item, k) => (
                  <li key={item} style={{ "--k": k } as React.CSSProperties}>{item}</li>
                ))}
              </ul>
              <Link href={x.href} className="cp-more" tabIndex={i === active ? 0 : -1}>
                {exploreLabel} {x.title}
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </Link>
            </div>
          ))}
        </div>
        <span className="sr-only" aria-live="polite">{g.title}</span>
      </div>
    </div>
  );
}
