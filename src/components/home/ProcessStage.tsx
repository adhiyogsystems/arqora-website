"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Starts the print when the section is seen; "replay" prints it again. Phones print each step as it scrolls in. */
export function ProcessStage({ path, children, replayLabel }: { path: ReactNode; children: ReactNode; replayLabel: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("pr-on");
          io.unobserve(e.target);
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    el.querySelectorAll(".pr-step").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [run]);

  return (
    <div ref={root} key={run} className="pr-stage">
      {path}
      <ol className="pr-steps">{children}</ol>
      <button type="button" className="pr-replay" onClick={() => setRun((r) => r + 1)}>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" /></svg>
        {replayLabel}
      </button>
    </div>
  );
}
