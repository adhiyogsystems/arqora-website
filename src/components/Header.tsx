"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { Logo } from "@/components/Logo";
import { aspects, aspectUi } from "@/data/aspects";
import { menuData } from "@/data/menu";
import { hospital } from "@/data/products";
import { Visual } from "@/components/home/Visual";
import type { Lang } from "@/i18n/config";
import { localePath, switchPath } from "@/i18n/config";
import { dict } from "@/i18n/dict";
import { primaryEmail, site, whatsappLink } from "@/lib/site";

/** Globe + language code. Goes to the same page in the other language. */
function LangSwitch({ lang, dark, pathname }: { lang: Lang; dark: boolean; pathname: string }) {
  const target = switchPath(pathname);
  return (
    <a
      href={target.href}
      hrefLang={target.lang}
      lang={target.lang}
      title={dict[lang].switchTo}
      aria-label={dict[lang].switchTo}
      className={`flex items-center gap-1.5 rounded-md px-2.5 py-2 text-[13px] font-semibold uppercase tracking-wide transition-colors ${
        dark ? "hover:bg-white/10" : "hover:bg-ink/5"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
      </svg>
      <span>{target.lang}</span>
    </a>
  );
}

/** A big faint arch: the mark, drawn huge behind the tray. */
function ArchDecor() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -bottom-52 -right-20 hidden h-[34rem] w-[34rem] text-white/[0.06] lg:block">
      <path d="M70 380V200a130 130 0 0 1 260 0v180" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" />
      <path d="M140 380V210a60 60 0 0 1 120 0v170" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
      <circle cx="200" cy="34" r="16" fill="#f0a04b" fillOpacity=".3" />
    </svg>
  );
}

/**
 * Tesla-style header: a thin bar (logo, four headline aspects, menu) and one
 * large tray that drops from the top and holds the whole site. Hovering an
 * aspect, or pressing Menu, opens the tray; the tray highlights that aspect.
 */
export function Header({ lang }: { lang: Lang }) {
  const m = menuData[lang];
  const t = dict[lang].nav;
  const pathname = usePathname();
  // The tray is open only for the page it was opened on, so navigating closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [active, setActive] = useState<string>("build");
  const [hover, setHover] = useState(0);
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const tray = useRef<HTMLDivElement>(null);
  const leave = useRef<ReturnType<typeof setTimeout> | null>(null);
  const to = (path: string) => localePath(lang, path);

  const pick = useCallback((key: string) => {
    setActive((prev) => {
      if (prev !== key) setHover(0);
      return key;
    });
  }, []);
  const show = useCallback((key: string) => {
    if (leave.current) clearTimeout(leave.current);
    pick(key);
    setOpenAt(pathname);
  }, [pathname, pick]);
  const hide = useCallback(() => {
    if (leave.current) clearTimeout(leave.current);
    setOpenAt(null);
  }, []);
  const hideSoon = () => {
    if (leave.current) clearTimeout(leave.current);
    leave.current = setTimeout(() => setOpenAt(null), 160);
  };

  // Escape closes; on small screens the page behind does not scroll while the tray is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    window.addEventListener("keydown", onKey);
    const lock = window.innerWidth < 1024;
    if (lock) document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      if (lock) document.documentElement.style.overflow = "";
    };
  }, [open, hide]);

  // The bar reads the theme of the section under it (dark or light) while the tray is closed.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const points = document.elementsFromPoint(window.innerWidth / 2, 40);
      for (const el of points) {
        if (bar.current?.closest("header")?.contains(el)) continue;
        const section = el.closest("[data-theme]");
        if (section) {
          setDark(section.getAttribute("data-theme") === "dark");
          return;
        }
      }
      setDark(false);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // A soft aura in the tray follows the pointer.
  const onTrayMove = (e: React.PointerEvent) => {
    const el = tray.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - r.left}px`);
    el.style.setProperty("--sy", `${e.clientY - r.top}px`);
  };

  const light = open ? true : dark; // text colour on the bar
  const wa = whatsappLink(dict[lang].cta.waMessage);
  const email = primaryEmail(lang);
  const items = aspects[lang];
  const current = items.find((g) => g.slug === active) ?? items[0];
  const sec = current.sections[Math.min(hover, current.sections.length - 1)];

  const barTone = open
    ? "text-white"
    : dark
      ? `text-white ${scrolled ? "bg-night/55 backdrop-blur-xl" : ""}`
      : `text-ink ${scrolled ? "bg-white/75 backdrop-blur-xl shadow-[0_8px_30px_-16px_rgba(14,18,34,0.25)]" : ""}`;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={hide}
        className={`fixed inset-0 z-40 bg-black/55 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <header
        className="fixed inset-x-0 top-0 z-50"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse" && leave.current) clearTimeout(leave.current);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && open) hideSoon();
        }}
      >
        {/* The bar */}
        <div ref={bar} className={`relative z-[2] transition-colors duration-500 ${barTone}`}>
          <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-4 sm:h-[4.5rem] sm:px-7">
            <Link href={localePath(lang, "/")} className="flex items-center gap-2.5" aria-label={site.name}>
              <Logo size={32} />
              <span className="font-display text-[19px] font-semibold tracking-tight">arqora</span>
            </Link>

            <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex">
              {items.map((g) => {
                const here = pathname === localePath(lang, `/${g.slug}`);
                return (
                  <Link
                    key={g.slug}
                    href={localePath(lang, `/${g.slug}`)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && show(g.slug)}
                    onFocus={() => show(g.slug)}
                    className={`relative rounded-md px-4 py-2 text-[15px] font-medium transition-colors ${light ? "hover:bg-white/10" : "hover:bg-ink/5"} ${open && active === g.slug ? (light ? "bg-white/10" : "bg-ink/5") : ""}`}
                  >
                    {g.label}
                    {here && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-iris to-saffron" />}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-1">
              <span className="hidden sm:block">
                <LangSwitch lang={lang} dark={light} pathname={pathname} />
              </span>
              <Link
                href={localePath(lang, m.talkHref)}
                className={`hidden rounded-md px-4 py-2 text-[15px] font-medium transition-colors lg:block ${light ? "hover:bg-white/10" : "hover:bg-ink/5"}`}
              >
                {m.talk}
              </Link>
              <button
                type="button"
                aria-expanded={open}
                aria-controls="site-tray"
                onPointerEnter={(e) => e.pointerType === "mouse" && window.innerWidth >= 1024 && show(active)}
                onClick={() => (open ? hide() : show(active))}
                className={`flex items-center gap-2 rounded-md px-3.5 py-2 text-[15px] font-semibold transition-colors ${light ? "hover:bg-white/10" : "hover:bg-ink/5"}`}
              >
                {open ? m.close : m.menu}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h16" />}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* The tray: holds the whole site */}
        <div
          id="site-tray"
          ref={tray}
          onPointerMove={onTrayMove}
          data-open={open}
          inert={!open}
          aria-hidden={!open}
          className="tray absolute inset-x-0 top-0 z-[1] max-h-[100svh] overflow-y-auto overflow-x-hidden bg-night/95 text-white backdrop-blur-2xl lg:max-h-[88svh]"
        >
          <div aria-hidden="true" className="aurora pointer-events-none absolute inset-0 opacity-60" />
          <div aria-hidden="true" className="tray-aura pointer-events-none absolute inset-0" />
          <ArchDecor />

          <div className="relative mx-auto flex max-w-[90rem] flex-col px-5 pb-8 pt-28 sm:px-8 lg:min-h-[66svh] lg:pt-28">
            <div className="grid flex-1 items-start gap-10 lg:grid-cols-[0.85fr_1fr_1.1fr] lg:gap-20">
              {/* 1 · The four aspects */}
              <div>
                <ul className="space-y-1 lg:space-y-3">
                  {items.map((g, gi) => (
                    <li key={g.slug} className="tray-item" style={{ "--i": gi * 2 } as React.CSSProperties}>
                      <Link
                        href={localePath(lang, `/${g.slug}`)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && pick(g.slug)}
                        className={`group flex items-baseline gap-3 font-display text-4xl font-semibold tracking-[-0.04em] transition-all duration-300 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] ${active === g.slug ? "text-white" : "text-white/35 hover:text-white/70"}`}
                      >
                        {g.label}
                        <ArrowUpRight size={22} className={`translate-y-0.5 text-saffron transition-all duration-300 ${active === g.slug ? "opacity-100" : "-translate-x-1 opacity-0"}`} />
                      </Link>
                      {/* On phones every aspect lists its offerings right under it. */}
                      <ul className="mb-5 mt-2 flex flex-wrap gap-2 lg:hidden">
                        {g.sections.map((x) => (
                          <li key={x.id}>
                            <Link href={`${localePath(lang, `/${g.slug}`)}#${x.id}`} className="block rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80 transition-colors hover:bg-white/10">{x.nav}</Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
                <div className="tray-item mt-10 hidden lg:block" style={{ "--i": 9 } as React.CSSProperties}>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-mute">{m.company.title}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
                    {m.company.links.map((l) => (
                      <li key={l.label}><Link href={to(l.href)} className="text-[15px] text-white/70 transition-colors hover:text-white">{l.label}</Link></li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 2 · What is inside the aspect you are on */}
              <div key={`list-${current.slug}`} className="hidden lg:block">
                <p className="swap-in text-sm leading-relaxed text-mute" style={{ "--i": 0 } as React.CSSProperties}>{current.tagline}</p>
                <ul className="mt-6 space-y-0.5">
                  {current.sections.map((x, xi) => (
                    <li key={x.id} className="swap-in" style={{ "--i": xi + 1 } as React.CSSProperties}>
                      <Link
                        href={`${localePath(lang, `/${current.slug}`)}#${x.id}`}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(xi)}
                        onFocus={() => setHover(xi)}
                        className={`group/l block rounded-2xl px-4 py-2.5 -mx-4 transition-all duration-300 ${hover === xi ? "bg-white/[0.07]" : ""}`}
                      >
                        <span className={`flex items-center justify-between font-display text-[1.45rem] font-medium tracking-[-0.02em] transition-colors ${hover === xi ? "text-white" : "text-white/60"}`}>
                          {x.nav}
                          {x.id === "hospital" && <span className="rounded-full bg-saffron px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-night">{lang === "de" ? "Early Access" : "Early access"}</span>}
                        </span>
                        <span className={`mt-1 block text-sm transition-colors ${hover === xi ? "text-mute" : "text-white/30"}`}>{x.hook}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3 · A picture and the hook for the one you point at */}
              <div key={`prev-${current.slug}-${sec.id}`} className="swap-in hidden lg:block" style={{ "--i": 0 } as React.CSSProperties}>
                <Link href={`${localePath(lang, `/${current.slug}`)}#${sec.id}`} className="group block">
                  <Visual kind={sec.visual} lang={lang} />
                  <p className="mt-5 font-display text-2xl font-semibold leading-snug tracking-[-0.02em]">{sec.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-saffron/90"><span className="mr-1.5 text-[10px] font-bold uppercase tracking-[0.16em]">{aspectUi[lang].forLabel}</span>{sec.persona}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                    {aspectUi[lang].explore} <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Bottom strip: talk to us, from any page */}
            <div className="tray-item mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between" style={{ "--i": 12 } as React.CSSProperties}>
              <div className="flex flex-wrap items-center gap-3">
                <Link href={to(m.talkHref)} className="rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-night transition-colors hover:bg-saffron">{t.talk}</Link>
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[15px] font-semibold transition-colors hover:bg-white/10">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                )}
                <Link href={to(`/products/${hospital.slug}`)} className="hidden items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:text-white md:flex">
                  <span className="pulse-ring h-2 w-2 rounded-full bg-saffron" /> {hospital.name} · {hospital.status[lang]}
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mute">
                <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.phone}</a>
                <span className="sm:hidden"><LangSwitch lang={lang} dark pathname={pathname} /></span>
              </div>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 lg:hidden">
              {m.company.links.map((l) => (
                <li key={l.label}><Link href={to(l.href)} className="text-sm text-white/65 hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
