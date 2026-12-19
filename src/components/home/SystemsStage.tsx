"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";


export type Module = { key: "arch" | "intel" | "integ" | "evol"; num: string; title: string; text: string; img: string; href: string; cta: string };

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
            <Link
              href={m.href}
              className="sy-card"
              data-active={active === m.key}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(m.key)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onFocus={() => setActive(m.key)}
              onBlur={() => setActive(null)}
            >
              <Image src={m.img} alt={`${m.num} ${m.title}. ${m.text}`} width={1200} height={675} sizes="(min-width: 768px) 46vw, 94vw" className="sy-cardImg" />
              <span className="sr-only">{m.cta}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
