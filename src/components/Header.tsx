"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { ArchMark } from "@/components/ArchMark";
import { aspects, aspectUi } from "@/data/aspects";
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

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; setScrolled(window.scrollY > 8); });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const wa = whatsappLink(dict[lang].cta.waMessage);
  const email = primaryEmail(lang);
  const items = aspects[lang];
  const more = active === "more";
  const current = items.find((g) => g.slug === active) ?? items[0];
  const sec = current.sections[Math.min(hover, current.sections.length - 1)];

  const barTone = `text-ink border-[#c9a45c]/45 bg-[#f6eee0]/[0.97] backdrop-blur-xl ${scrolled || open ? "shadow-[0_14px_40px_-18px_rgba(40,24,6,0.45)]" : "shadow-[0_10px_30px_-20px_rgba(40,24,6,0.35)]"}`;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={hide}
        className={`fixed inset-0 z-40 bg-black/45 transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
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
              <ArchMark size={36} tone="deep" />
              <span className="text-[13px] font-medium uppercase tracking-[0.26em] sm:text-[14px]">ARQORA<span className="text-[#a8741f]">TECH</span></span>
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
                    className={`relative rounded-md px-3.5 py-1.5 text-[14px] font-medium transition-colors ${"hover:bg-[#8a5a14]/10"} ${open && active === g.slug ? "bg-[#8a5a14]/10" : ""}`}
                  >
                    {g.label}
                    {here && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#b9822f] to-[#8a5a14]" />}
                  </Link>
                );
              })}
              <button
                type="button"
                aria-expanded={open && more}
                aria-controls="site-tray"
                onPointerEnter={(e) => e.pointerType === "mouse" && show("more")}
                onClick={() => (open && more ? hide() : show("more"))}
                className={`rounded-md px-3.5 py-1.5 text-[14px] font-medium transition-colors ${"hover:bg-[#8a5a14]/10"} ${open && more ? "bg-[#8a5a14]/10" : ""}`}
              >
                {m.more}
              </button>
            </nav>

            <div className="flex items-center gap-1">
              <span className="hidden sm:block">
                <LangSwitch lang={lang} dark={false} pathname={pathname} />
              </span>
              <Link
                href={localePath(lang, m.talkHref)}
                className={`mx-1 hidden items-center gap-1.5 rounded-full border px-4 py-1.5 text-[14px] font-semibold transition-colors lg:flex border-[#a8741f]/70 text-[#7a4a0e] hover:bg-[#a8741f]/10`}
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
                className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-[14px] font-semibold transition-colors ${"hover:bg-[#8a5a14]/10"}`}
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
          className="tray absolute inset-x-0 top-0 z-[1] max-h-[100svh] overflow-y-auto overflow-x-hidden bg-[#f6eee0] text-ink shadow-[0_40px_80px_-30px_rgba(40,24,6,0.55)] lg:rounded-b-[2.25rem]"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-6 pb-9 pt-20 sm:px-8 lg:pt-24">
            {/* Phones: the four aspects, each with its offerings as quiet chips */}
            <ul className="space-y-6 lg:hidden">
              {items.map((g) => (
                <li key={g.slug}>
                  <Link href={localePath(lang, `/${g.slug}`)} className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">{g.label}</Link>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {g.sections.map((x) => (
                      <li key={x.id}>
                        <Link href={`${localePath(lang, `/${g.slug}`)}#${x.id}`} className="block rounded-full border border-ink/15 px-3.5 py-1.5 text-sm text-ink/75 transition-colors hover:bg-ink/5">{x.nav}</Link>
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
              <div key={current.slug} className="fade-swap hidden gap-20 lg:grid lg:grid-cols-[1fr_1.1fr]">
                <div>
                  <p className="max-w-xs text-sm leading-relaxed text-ink-soft">{current.tagline}</p>
                  <ul className="mt-9 space-y-1">
                    {current.sections.map((x, xi) => (
                      <li key={x.id}>
                        <Link
                          href={`${localePath(lang, `/${current.slug}`)}#${x.id}`}
                          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(xi)}
                          onFocus={() => setHover(xi)}
                          className="block py-3"
                        >
                          <span className={`flex items-center gap-3 font-display text-[1.65rem] font-medium tracking-[-0.025em] transition-colors duration-300 ${hover === xi ? "text-ink" : "text-ink/35"}`}>
                            {x.nav}
                            {x.id === "hospital" && <span className="rounded-full bg-saffron px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-night">{lang === "de" ? "Early Access" : "Early access"}</span>}
                          </span>
                          <span className={`mt-1 block text-sm transition-colors duration-300 ${hover === xi ? "text-ink-soft" : "text-transparent"}`}>{x.hook}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link key={sec.id} href={`${localePath(lang, `/${current.slug}`)}#${sec.id}`} className="fade-swap group block self-center">
                  <Visual kind={sec.visual} lang={lang} />
                  <p className="mt-6 font-display text-[1.65rem] font-semibold leading-snug tracking-[-0.02em]">{sec.title}</p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft"><span className="mr-2 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">{aspectUi[lang].forLabel}</span>{sec.persona}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                    {aspectUi[lang].explore} <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            )}

            {/* Desktop "More": the rest of the site */}
            {more && (
              <div className="fade-swap hidden lg:block">
                <ul className="grid grid-cols-3 gap-x-16 gap-y-2">
                  {m.company.links.map((l) => (
                    <li key={l.label}>
                      <Link href={to(l.href)} className="block py-4">
                        <span className="font-display text-[1.65rem] font-medium tracking-[-0.025em] text-ink/70 transition-colors duration-300 hover:text-ink">{l.label}</span>
                        <span className="mt-1 block text-sm text-ink-soft">{l.hint}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* One quiet strip: talk to us, from any page */}
            <div className="mt-10 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <Link href={to(m.talkHref)} className="rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand">{t.talk}</Link>
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-[15px] font-semibold transition-colors hover:bg-ink/5">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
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
