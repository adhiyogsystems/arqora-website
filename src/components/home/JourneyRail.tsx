"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The colonnade. Server-rendered arches come in as children; this island adds the scroll reveal,
 * the gold floor line that fills as you travel, and previous / next buttons.
 */
export function JourneyRail({ children, prevLabel, nextLabel }: { children: ReactNode; prevLabel: string; nextLabel: string }) {
  const rail = useRef<HTMLOListElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [edge, setEdge] = useState<"start" | "mid" | "end">("start");

  useEffect(() => {
    const el = wrap.current;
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

  useEffect(() => {
    const r = rail.current;
    const w = wrap.current;
    if (!r || !w) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = r.scrollWidth - r.clientWidth;
      const p = max > 0 ? r.scrollLeft / max : 1;
      w.style.setProperty("--p", p.toFixed(3));
      setEdge(max <= 2 ? "end" : r.scrollLeft < 4 ? "start" : r.scrollLeft > max - 4 ? "end" : "mid");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    r.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      r.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const r = rail.current;
    const first = r?.querySelector("li");
    if (!r || !first) return;
    r.scrollBy({ left: dir * (first.getBoundingClientRect().width + 24) * 2, behavior: "smooth" });
  };

  return (
    <div ref={wrap} className={`jy-railWrap ${seen ? "jy-in" : ""}`}>
      <ol ref={rail} className="jy-rail">{children}</ol>
      <div className="jy-floor" aria-hidden="true"><span /></div>
      <div className="jy-nav">
        <button type="button" onClick={() => go(-1)} disabled={edge === "start"} aria-label={prevLabel}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" onClick={() => go(1)} disabled={edge === "end"} aria-label={nextLabel}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
