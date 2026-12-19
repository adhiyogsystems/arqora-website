"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Menu that pops in under the header once you scroll past the page opening,
 * and highlights the section you are on.
 */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(-1);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const hero = document.getElementById("top");
    // Whatever sits under the middle of the screen wins: -1 hides the menu (opening), -2 shows it with nothing lit.
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      const hit = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return r.top <= mid && r.bottom >= mid;
      };
      if (hero && hit(hero)) return setActive(-1);
      const i = els.findIndex(hit);
      setActive(i >= 0 ? i : -2);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // Keep the active pill in view on small screens.
  useEffect(() => {
    const el = list.current?.children[active] as HTMLElement | undefined;
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  const visible = active !== -1;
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
