import { notFound } from "next/navigation";

import { ContactForm } from "@/components/ContactForm";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { hospital } from "@/data/products";
import { liveServices } from "@/data/services";
import type { Lang } from "@/i18n/config";
import { localePath, pageMetadata } from "@/i18n/config";
import { dict } from "@/i18n/dict";
import { offices, primaryEmail, site, telHref, whatsappLink } from "@/lib/site";

/* ---------- Contact ---------- */

export const contactMeta = (lang: Lang) =>
  pageMetadata(lang, "/contact", lang === "de" ? "Kontakt" : "Contact", dict[lang].contactPage.metaDescription);

export function ContactView({ lang, service, idea }: { lang: Lang; service?: string; idea?: string }) {
  const t = dict[lang].contactPage;
  const options = [
    ...liveServices(lang).map((s) => ({ slug: s.slug, title: s.title })),
    { slug: "hospital-management", title: `${hospital.name} (${hospital.status[lang]})` },
  ];
  const preset = options.some((o) => o.slug === service) ? service : undefined;
  const wa = whatsappLink(dict[lang].cta.waMessage);
  const email = primaryEmail(lang);

  const channels = [
    { label: t.email, value: email, href: `mailto:${email}` },
    ...(email !== site.email ? [{ label: `${t.email} · India`, value: site.email, href: `mailto:${site.email}` }] : []),
    { label: t.phone, value: site.phone, href: telHref(site.phone) },
    ...(wa ? [{ label: t.whatsapp, value: t.chat, href: wa }] : []),
  ];

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro} />
      <section data-theme="light" className="bg-cream py-20 sm:py-28">
        <Container className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <ContactForm lang={lang} services={options} defaultService={preset} defaultMessage={idea?.slice(0, 500)} />
          <aside className="space-y-3">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white p-6 transition-colors hover:border-night"
              >
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">{c.label}</span>
                  <span className="mt-1 block truncate font-display text-lg font-semibold">{c.value}</span>
                </span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            ))}
            <div className="rounded-2xl bg-night p-6 text-white" data-theme="dark">
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-mute">{t.offices}</span>
              <div className="mt-4 grid gap-5">
                {offices.map((o) => (
                  <div key={o.key} className="border-t border-night-line pt-4 first:border-0 first:pt-0">
                    <p className="font-display text-lg font-semibold">
                      {o.country[lang]} <span className="text-sm font-normal text-mute">· {o.label[lang]}</span>
                    </p>
                    {o.lines[lang].length > 0 && (
                      <address className="mt-2 text-sm not-italic leading-relaxed text-mute">
                        {o.lines[lang].map((l) => (
                          <span key={l} className="block">{l}</span>
                        ))}
                      </address>
                    )}
                    {o.phone && (
                      <a href={telHref(o.phone)} className="mt-2 block text-sm text-white hover:text-saffron">{o.phone}</a>
                    )}
                    {o.email && (
                      <a href={`mailto:${o.email}`} className="mt-2 block text-sm text-white hover:text-saffron">{o.email}</a>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-5 border-t border-night-line pt-4 text-sm text-mute">{t.worldwide}</p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}

/* ---------- 404 ---------- */

export function NotFoundView({ lang }: { lang: Lang }) {
  const t = dict[lang].notFound;
  return (
    <section data-theme="dark" className="flex min-h-[80svh] items-center bg-night text-white">
      <Container className="py-32 text-center">
        <p className="text-gradient font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] sm:text-[10rem]">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">{t.title}</h1>
        <div className="mt-10">
          <ButtonLink href={localePath(lang, "/")} variant="light">{t.back}</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
