"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

/** The visitor says what they want; we open the contact form with it filled in. */
export function IdeaBox({
  contactPath,
  label,
  placeholder,
  go,
  chips,
}: {
  contactPath: string;
  label: string;
  placeholder: string;
  go: string;
  chips: string[][];
}) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [service, setService] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (service) q.set("service", service);
    if (text.trim()) q.set("idea", text.trim());
    router.push(`${contactPath}${q.toString() ? `?${q}` : ""}`);
  };

  return (
    <form onSubmit={submit} className="w-full max-w-2xl">
      <label htmlFor="idea" className="mb-2 block text-center text-xs font-semibold uppercase tracking-[0.24em] text-mute">{label}</label>
      <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 p-1.5 pl-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-colors focus-within:border-white/50">
        <input
          id="idea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          maxLength={500}
          className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-white outline-none placeholder:text-white/45"
        />
        <button type="submit" className="flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-night transition-colors hover:bg-saffron">
          {go} <ArrowRight size={16} />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {chips.map(([name, slug]) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              setService(slug);
              setText((t) => (t ? t : name));
            }}
            className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              service === slug ? "border-saffron bg-saffron text-night" : "border-white/15 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/10"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </form>
  );
}

/**
 * Turns on full-screen snapping for the home page only, and shows a dot
 * navigation on the right. Snapping is "proximity", so the long sections
 * below the panels still scroll freely.
 */
export function PanelNav({ ids, labels, scrollLabel }: { ids: string[]; labels: string[]; scrollLabel: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("snap-home");
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLElement));
        }
      },
      // Whichever section crosses the middle of the screen is active, however tall it is.
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      root.classList.remove("snap-home");
      io.disconnect();
    };
  }, [ids]);

  const go = (i: number) => document.getElementById(ids[i])?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <nav aria-label="Sections" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-1 md:flex">
        {ids.map((id, i) => (
          <button
            key={id}
            type="button"
            onClick={() => go(i)}
            aria-label={labels[i]}
            aria-current={active === i ? "true" : undefined}
            className="group flex items-center gap-3 rounded-full py-2 pl-3 pr-1 outline-none"
          >
            <span className={`rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f4ecdc] backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${active === i ? "translate-x-0 opacity-0 lg:opacity-90" : "translate-x-1 opacity-0"}`}>{labels[i]}</span>
            <span className={`block rounded-full transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-[#f0c070] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-black ${active === i ? "h-7 w-1.5 bg-[#f0c070] shadow-[0_0_10px_rgba(240,192,112,0.6)]" : "h-2 w-2 bg-[#f4ecdc]/60 ring-1 ring-black/30 group-hover:scale-125 group-hover:bg-[#f0c070]"}`} />
          </button>
        ))}
      </nav>
      {active > 1 && active < ids.length - 1 && (
        <button
          type="button"
          onClick={() => go(Math.min(active + 1, ids.length - 1))}
          aria-label={scrollLabel}
          className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70 transition-colors hover:text-white sm:flex"
        >
          {scrollLabel}
          <ChevronDown size={18} className="animate-bounce" />
        </button>
      )}
    </>
  );
}
