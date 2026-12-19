import { ButtonLink, Container } from "@/components/ui";
import type { Lang } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { dict } from "@/i18n/dict";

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
