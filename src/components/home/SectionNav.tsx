"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Menu that pops in under the header once you scroll past the page opening,
 * and highlights the section you are on. Also turns on full-screen snapping.
 */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(-1);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("snap-home");
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const hero = document.getElementById("top");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setActive(e.target === hero ? -1 : els.indexOf(e.target as HTMLElement));
        }
      },
      { threshold: 0.55 },
    );
    els.forEach((el) => io.observe(el));
    if (hero) io.observe(hero);
    return () => {
      root.classList.remove("snap-home");
      io.disconnect();
    };
  }, [items]);

  // Keep the active pill in view on small screens.
  useEffect(() => {
    const el = list.current?.children[active] as HTMLElement | undefined;
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  const visible = active >= 0;
  return (
    <nav
      aria-label="Sections"
      className={`fixed inset-x-0 top-[4.25rem] z-40 flex justify-center px-3 transition-all duration-500 sm:top-[5rem] ${visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`}
    >
      <ul ref={list} className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/12 bg-night/70 p-1 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        {items.map((it, i) => (
          <li key={it.id} className="shrink-0">
            <a
              href={`#${it.id}`}
              aria-current={active === i}
              className={`block rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-300 ${active === i ? "bg-white text-night" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
