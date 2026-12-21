import type { Lang } from "@/i18n/config";

export type MenuLink = { label: string; href: string; hint?: string };

export type MenuData = {
  company: { title: string; links: MenuLink[] };
  menu: string;
  more: string;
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
    more: "More",
    close: "Close",
    talk: "let's talk",
    talkHref: "/contact",
    company: {
      title: "Explore",
      links: [
        { label: "Our work", href: "/work", hint: "Live projects in use" },
        { label: "Website builder", href: "/website-builder", hint: "Build yours in one minute" },
        { label: "Free website", href: "/free-website", hint: "₹0 design and build" },
        { label: "Lifetime hosting", href: "/lifetime-hosting", hint: "Pay once ₹6,999" },
        { label: "Pricing (India)", href: "/pricing", hint: "Websites from ₹4,999" },
        { label: "Website cost guide", href: "/website-cost-india", hint: "What a website costs in 2026" },
        { label: "About us", href: "/about", hint: "India, Germany and the USA" },
        { label: "Contact", href: "/contact", hint: "A reply within a day" },
      ],
    },
  },
  de: {
    menu: "Menü",
    more: "Mehr",
    close: "Schließen",
    talk: "kontakt",
    talkHref: "/contact",
    company: {
      title: "Entdecken",
      links: [
        { label: "Projekte", href: "/work", hint: "Live im Einsatz" },
        { label: "Website-Baukasten", href: "/website-builder", hint: "Ihre Website in einer Minute" },
        { label: "Über uns", href: "/about", hint: "Indien, Deutschland und USA" },
        { label: "Kontakt", href: "/contact", hint: "Antwort innerhalb eines Tages" },
      ],
    },
  },
};
