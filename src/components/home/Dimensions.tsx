"use client";

import { useEffect, useRef, useState } from "react";

export type Dimension = { num: string; title: string; text: string };

/** Four architectural forms, each built from the arch. Pure SVG, drawn with stroke-dashoffset. */
const forms = [
  // 01 Architecture: a strong arch on a foundation
  <g key="a" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
    <path pathLength="1" d="M26 100V58a34 34 0 0 1 68 0v42" />
    <path pathLength="1" d="M42 100V62a18 18 0 0 1 36 0v38" strokeWidth="1.2" />
    <path pathLength="1" d="M14 100h92M20 108h80" />
    <path pathLength="1" d="M60 24v10" strokeWidth="1.2" />
  </g>,
  // 02 Intelligence: an arch holding a network
  <g key="i" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
    <path pathLength="1" d="M18 100a42 42 0 0 1 84 0" strokeWidth="1.7" />
    <path pathLength="1" d="M60 58 38 80M60 58l22 22M38 80h44M38 80l22 20M82 80l-22 20" strokeWidth="1.1" />
    <path pathLength="1" d="M10 100h100" />
    <circle cx="60" cy="58" r="3.4" />
    <circle cx="38" cy="80" r="3" />
    <circle cx="82" cy="80" r="3" />
    <circle cx="60" cy="100" r="3" />
  </g>,
  // 03 Integration: two arches joined
  <g key="g" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
    <path pathLength="1" d="M12 100a28 28 0 0 1 56 0" />
    <path pathLength="1" d="M52 100a28 28 0 0 1 56 0" />
    <path pathLength="1" d="M12 100h96" />
    <path pathLength="1" d="M60 62v38" strokeWidth="1.1" strokeDasharray="1" />
    <circle cx="60" cy="62" r="3.2" />
    <circle cx="60" cy="100" r="3" />
  </g>,
  // 04 Evolution: arches growing outward, the last one still open
  <g key="e" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
    <path pathLength="1" d="M48 100a12 12 0 0 1 24 0" />
    <path pathLength="1" d="M36 100a24 24 0 0 1 48 0" />
    <path pathLength="1" d="M24 100a36 36 0 0 1 72 0" />
    <path d="M12 100a48 48 0 0 1 96 0" strokeDasharray="2 5" strokeWidth="1.3" />
    <path pathLength="1" d="M8 100h104" />
  </g>,
];

/**
 * The four dimensions. All text is in the server-rendered HTML; this island only
 * adds the reveal-on-scroll and the hover / focus / tap interaction.
 */
export function Dimensions({ items }: { items: Dimension[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className={`dm ${seen ? "is-in" : ""}`} data-has-active={active !== null}>
      <ol className="dm-grid">
        <span aria-hidden="true" className="dm-line dm-line-h" />
        <span aria-hidden="true" className="dm-line dm-line-v" />
        {items.map((d, i) => (
          <li key={d.num}>
            <button
              type="button"
              className="dm-item"
              data-active={active === i}
              aria-pressed={active === i}
              style={{ "--d": `${i * 0.2}s`, "--l": `${0.45 + i * 0.5}s` } as React.CSSProperties}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === i ? null : i))}
            >
              <span className="dm-art">
                <span aria-hidden="true" className="dm-glow" />
                <svg viewBox="0 0 120 120" className="dm-form" aria-hidden="true" focusable="false">{forms[i]}</svg>
              </span>
              <span className="dm-copy">
                <span className="dm-num">{d.num}</span>
                <span className="dm-title">{d.title}</span>
                <span className="dm-text">{d.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
