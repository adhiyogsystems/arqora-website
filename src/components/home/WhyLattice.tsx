"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { Reason, WhyKey } from "@/data/why";

const icons: Record<WhyKey, React.ReactNode> = {
  design: <><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1.2-1-1.4-1-2.5 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.6 17 3 12 3z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="14.5" cy="7" r="1" /></>,
  vision: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  budget: <><path d="M6 3h12l3 6-9 12L3 9z" /><path d="M3 9h18M9 3l3 18 3-18" /></>,
  code: <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" />,
  years: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  global: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" /></>,
  evolve: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  systems: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="8.5" y="14" width="7" height="7" rx="1.5" /><path d="M6.5 10v2h11v-2M12 12v2" /></>,
  ai: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z" /></>,
  process: <><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></>,
  seo: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4M8 11h6M11 8v6" /></>,
  own: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></>,
};

/** Twelve rounded squares tiled as a diamond lattice (4 × 3 in rotated space), with one plaque that explains the chosen tile. */
export function WhyLattice({ items }: { items: Reason[] }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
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

  return (
    <div ref={root} className={`wy-stage ${seen ? "wy-in" : ""}`}>
      <div className="wy-lattice" role="tablist" aria-orientation="horizontal">
        {items.map((r, k) => (
          <button
            key={r.key}
            type="button"
            role="tab"
            id={`wy-tab-${r.key}`}
            aria-selected={k === active}
            aria-controls={`wy-panel-${r.key}`}
            className={`wy-tile ${r.image ? "has-img" : ""}`}
            style={{ "--i": k % 4, "--j": Math.floor(k / 4), "--k": k } as React.CSSProperties}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(k)}
            onFocus={() => setActive(k)}
            onClick={() => setActive(k)}
          >
            <span className="wy-face">
              {r.image && <Image src={r.image} alt="" fill sizes="10rem" className="wy-photo" />}
              <span className="wy-content">
                <svg className="wy-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[r.key]}</svg>
                <span className="wy-short">{r.short}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="wy-plaques">
        {items.map((r, k) => (
          <div key={r.key} id={`wy-panel-${r.key}`} role="tabpanel" aria-labelledby={`wy-tab-${r.key}`} className="wy-plaque" data-on={k === active}>
            <span className="wy-pnum">{String(k + 1).padStart(2, "0")}<i>/ 12</i></span>
            <h3 className="wy-ptitle">{r.title}</h3>
            <p className="wy-ptext">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
