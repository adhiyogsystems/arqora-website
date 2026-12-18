import type { Lang } from "@/i18n/config";

export type MenuLink = { label: string; href: string; badge?: string };

export type MenuData = {
  company: { title: string; links: MenuLink[] };
  menu: string;
  close: string;
  talk: string;
  talkHref: string;
};

/**
 * Header strings and the "Explore" links. The four aspects come from aspects.ts. Paths are
 * English; the header prefixes /de for German with localePath.
 */
export const menuData: Record<Lang, MenuData> = {
  en: {
    menu: "Menu",
    close: "Close",
    talk: "let's talk",
    talkHref: "/contact",
    company: {
      title: "Explore",
      links: [
        { label: "Our work", href: "/work" },
        { label: "Website templates", href: "/templates" },
        { label: "Pricing (India)", href: "/pricing" },
        { label: "About us", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
  },
  de: {
    menu: "Menü",
    close: "Schließen",
    talk: "kontakt",
    talkHref: "/contact",
    company: {
      title: "Entdecken",
      links: [
        { label: "Projekte", href: "/work" },
        { label: "Website-Vorlagen", href: "/templates" },
        { label: "Über uns", href: "/about" },
        { label: "Kontakt", href: "/contact" },
      ],
    },
  },
};
