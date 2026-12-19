"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";


export type Module = { key: "arch" | "intel" | "integ" | "evol"; num: string; title: string; text: string; art: ReactNode };

/**
 * Lays out section 02 and wires the interaction. The copy, the big picture and the module
 * pictures are server-rendered and passed in; this island only adds the scroll reveal and
 * the hover / focus / tap highlight that links a module to its part of the picture.
 */
export function SystemsStage({ copy, visual, modules }: { copy: ReactNode; visual: ReactNode; modules: Module[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState<Module["key"] | null>(null);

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
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className={`sy-stage ${seen ? "sy-in" : ""}`} data-focus={active ?? undefined}>
      <div className="sy-top">
        <div className="sy-copy">{copy}</div>
        <div className="sy-viz">{visual}</div>
      </div>
      <ol className="sy-modules">
        {modules.map((m) => (
          <li key={m.key}>
            <article
              className="sy-card"
              tabIndex={0}
              data-active={active === m.key}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(m.key)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onFocus={() => setActive(m.key)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === m.key ? null : m.key))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive((a) => (a === m.key ? null : m.key));
                }
              }}
            >
              <div className="sy-cardText">
                <span className="sy-num">{m.num}</span>
                <h3 className="sy-cardTitle">{m.title}</h3>
                <p className="sy-cardP">{m.text}</p>
              </div>
              <div className="sy-cardArt">{m.art}</div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
