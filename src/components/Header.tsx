"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { ArchMark } from "@/components/ArchMark";
import { aspects, aspectUi } from "@/data/aspects";
import { aspectCaps, capabilities } from "@/data/capabilities";
import { menuData } from "@/data/menu";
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
      className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[12px] font-semibold uppercase tracking-wide transition-colors ${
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

  const light = dark; // text colour on the bar
  const wa = whatsappLink(dict[lang].cta.waMessage);
  const email = primaryEmail(lang);
  const items = aspects[lang];
  const more = active === "more";
  const current = items.find((g) => g.slug === active) ?? items[0];
  const sec = current.sections[Math.min(hover, current.sections.length - 1)];
  const caps = capabilities[lang].filter((c) => aspectCaps[current.slug]?.includes(c.key)).flatMap((c) => c.items).slice(0, 9);

  const barTone = dark
    ? `text-[#f4ecdc] border-[#d9a24a]/25 bg-[#070605]/60 backdrop-blur-xl ${scrolled || open ? "bg-[#070605]/78" : ""}`
    : `text-ink border-ink/10 bg-white/75 backdrop-blur-xl ${scrolled || open ? "shadow-[0_8px_30px_-16px_rgba(14,18,34,0.25)]" : ""}`;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={hide}
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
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
        <div ref={bar} className={`relative z-[2] mx-3 mt-3 rounded-full border transition-colors duration-500 sm:mx-auto sm:w-[calc(100%-3rem)] sm:max-w-[66rem] ${barTone}`}>
          <div className="mx-auto flex h-12 items-center justify-between gap-3 px-4 sm:h-[3.25rem] sm:px-6">
            <Link href={localePath(lang, "/")} className="flex items-center gap-2.5">
              <ArchMark size={36} />
              <span className="text-[13px] font-medium uppercase tracking-[0.26em] sm:text-[14px]">ARQORA<span className="text-[#d9a24a]">TECH</span></span>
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
                    className={`relative rounded-md px-3.5 py-1.5 text-[14px] font-medium transition-colors ${light ? "hover:bg-[#d9a24a]/15" : "hover:bg-ink/5"} ${open && active === g.slug ? (light ? "bg-[#d9a24a]/15" : "bg-ink/5") : ""}`}
                  >
                    {g.label}
                    {here && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#f6d28b] to-[#c8903a]" />}
                  </Link>
                );
              })}
              <button
                type="button"
                aria-expanded={open && more}
                aria-controls="site-tray"
                onPointerEnter={(e) => e.pointerType === "mouse" && show("more")}
                onClick={() => (open && more ? hide() : show("more"))}
                className={`rounded-md px-3.5 py-1.5 text-[14px] font-medium transition-colors ${light ? "hover:bg-[#d9a24a]/15" : "hover:bg-ink/5"} ${open && more ? (light ? "bg-[#d9a24a]/15" : "bg-ink/5") : ""}`}
              >
                {m.more}
              </button>
            </nav>

            <div className="flex items-center gap-1">
              <span className="hidden sm:block">
                <LangSwitch lang={lang} dark={light} pathname={pathname} />
              </span>
              <Link
                href={localePath(lang, m.talkHref)}
                className={`mx-1 hidden items-center gap-1.5 rounded-full border px-4 py-1.5 text-[14px] font-semibold transition-colors lg:flex ${light ? "border-[#d9a24a]/70 text-[#f6d28b] hover:bg-[#d9a24a]/15" : "border-[#b9822f] text-[#8a5a14] hover:bg-[#b9822f]/10"}`}
              >
                {m.talk}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              <button
                type="button"
                aria-expanded={open}
                aria-controls="site-tray"
                onPointerEnter={(e) => e.pointerType === "mouse" && window.innerWidth >= 1024 && show(active)}
                onClick={() => (open ? hide() : show(active))}
                className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-[14px] font-semibold transition-colors ${light ? "hover:bg-[#d9a24a]/15" : "hover:bg-ink/5"}`}
              >
                {open ? m.close : m.menu}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h16" />}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* The tray: holds the whole site. Quiet on purpose: two zones, one fade. */}
        <div
          id="site-tray"
          data-open={open}
          inert={!open}
          aria-hidden={!open}
          className="tray absolute inset-x-3 top-[4.25rem] z-[1] mx-auto max-h-[calc(100svh-5.5rem)] max-w-[66rem] overflow-y-auto overflow-x-hidden rounded-[1.75rem] border border-[#c9a45c]/40 bg-[#f6eee0] text-ink shadow-[0_30px_70px_-28px_rgba(40,24,6,0.55)] sm:inset-x-6"
        >
          <div className="flex flex-col px-5 py-5 sm:px-7 sm:py-6">
            {/* Phones: the four aspects, each with its offerings as quiet chips */}
            <ul className="space-y-4 lg:hidden">
              {items.map((g) => (
                <li key={g.slug}>
                  <Link href={localePath(lang, `/${g.slug}`)} className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{g.label}</Link>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {g.sections.map((x) => (
                      <li key={x.id}>
                        <Link href={`${localePath(lang, `/${g.slug}`)}#${x.id}`} className="block rounded-full border border-ink/15 px-3 py-1 text-[13px] text-ink/75 transition-colors hover:bg-ink/5">{x.nav}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              <li>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">{m.more}</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {m.company.links.map((l) => (
                    <li key={l.label}><Link href={to(l.href)} className="text-[15px] text-ink/75 hover:text-ink">{l.label}</Link></li>
                  ))}
                </ul>
              </li>
            </ul>

            {/* Desktop: what is inside the aspect, and a picture of the one you point at */}
            {!more && (
              <div key={current.slug} className="fade-swap hidden gap-10 lg:grid lg:grid-cols-[1fr_0.9fr]">
                <div>
                  <p className="max-w-xs text-[13px] leading-relaxed text-ink-soft">{current.tagline}</p>
                  <ul className="mt-4 space-y-0">
                    {current.sections.map((x, xi) => (
                      <li key={x.id}>
                        <Link
                          href={`${localePath(lang, `/${current.slug}`)}#${x.id}`}
                          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(xi)}
                          onFocus={() => setHover(xi)}
                          className="block py-1.5"
                        >
                          <span className={`flex items-center gap-3 font-display text-[1.25rem] font-medium tracking-[-0.025em] transition-colors duration-300 ${hover === xi ? "text-ink" : "text-ink/35"}`}>
                            {x.nav}
                            {x.id === "hospital" && <span className="rounded-full bg-saffron px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-night">{lang === "de" ? "Early Access" : "Early access"}</span>}
                          </span>
                          <span className={`mt-0.5 block text-[13px] transition-colors duration-300 ${hover === xi ? "text-ink-soft" : "text-transparent"}`}>{x.hook}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {caps.length > 0 && (
                    <div className="mt-4 border-t border-ink/10 pt-3">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">{lang === "de" ? "Außerdem" : "Also"}</p>
                      <ul className="mt-2 flex max-w-md flex-wrap gap-1.5">
                        {caps.map((c) => (
                          <li key={c}>
                            <Link href={`${localePath(lang, "/")}#capabilities`} className="block rounded-full border border-ink/12 px-2.5 py-0.5 text-[12px] text-ink/70 transition-colors hover:border-[#b9822f]/60 hover:text-ink">{c}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <Link key={sec.id} href={`${localePath(lang, `/${current.slug}`)}#${sec.id}`} className="fade-swap group block self-center">
                  <div className="mx-auto w-[82%]"><Visual kind={sec.visual} lang={lang} /></div>
                  <p className="mt-4 font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.02em]">{sec.title}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft"><span className="mr-2 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">{aspectUi[lang].forLabel}</span>{sec.persona}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold">
                    {aspectUi[lang].explore} <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            )}

            {/* Desktop "More": the rest of the site */}
            {more && (
              <div className="fade-swap hidden lg:block">
                <ul className="grid grid-cols-3 gap-x-10 gap-y-0">
                  {m.company.links.map((l) => (
                    <li key={l.label}>
                      <Link href={to(l.href)} className="block py-2.5">
                        <span className="font-display text-[1.25rem] font-medium tracking-[-0.025em] text-ink/70 transition-colors duration-300 hover:text-ink">{l.label}</span>
                        <span className="mt-0.5 block text-[13px] text-ink-soft">{l.hint}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* One quiet strip: talk to us, from any page */}
            <div className="mt-5 flex flex-col gap-3 border-t border-ink/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <Link href={to(m.talkHref)} className="rounded-full bg-ink px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand">{t.talk}</Link>
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-[13px] font-semibold transition-colors hover:bg-ink/5">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-ink-soft">
                <a href={`mailto:${email}`} className="hover:text-ink">{email}</a>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-ink">{site.phone}</a>
                <span className="sm:hidden"><LangSwitch lang={lang} dark={false} pathname={pathname} /></span>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
