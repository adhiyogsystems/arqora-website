import type { Lang } from "@/i18n/config";

export type MenuLink = { label: string; href: string; badge?: string };
export type MenuGroup = { key: string; label: string; tagline: string; href: string; links: MenuLink[] };

export type MenuData = {
  groups: MenuGroup[];
  company: { title: string; links: MenuLink[] };
  featured: { eyebrow: string; title: string; text: string; cta: string; href: string };
  menu: string;
  close: string;
  talk: string;
  talkHref: string;
};

const s = (slug: string) => `/services/${slug}`;

/**
 * Everything on the site, in one place, for the header tray. Paths are
 * English; the header prefixes /de for German with localePath.
 */
export const menuData: Record<Lang, MenuData> = {
  en: {
    menu: "Menu",
    close: "Close",
    talk: "let's talk",
    talkHref: "/contact",
    groups: [
      {
        key: "build",
        label: "Build",
        tagline: "Software, apps and hospital systems, built end to end.",
        href: s("crm-software"),
        links: [
          { label: "Websites & SEO", href: s("websites") },
          { label: "Mobile & web apps", href: s("apps") },
          { label: "CRM & business software", href: s("crm-software") },
          { label: "Hospital software (HMS)", href: "/products/hospital-management", badge: "Early access" },
          { label: "Government & institutions", href: s("government-projects") },
        ],
      },
      {
        key: "ai",
        label: "AI",
        tagline: "Agents and automation that work while you sleep.",
        href: s("ai-automation"),
        links: [
          { label: "AI chatbots & agents", href: s("ai-automation") },
          { label: "Workflow automation", href: s("ai-automation") },
          { label: "Dashboards & data", href: s("data-automation") },
          { label: "AI automation sprint", href: s("ai-automation") },
        ],
      },
      {
        key: "grow",
        label: "Grow",
        tagline: "Be found, be trusted, be chosen.",
        href: s("google-growth"),
        links: [
          { label: "SEO & Google profile", href: s("google-growth") },
          { label: "Paid ads", href: s("google-growth") },
          { label: "Social media management", href: s("google-growth") },
          { label: "Photography & video", href: s("google-growth") },
          { label: "Reputation management", href: s("google-growth") },
          { label: "Branding: create your brand", href: s("google-growth") },
        ],
      },
      {
        key: "advise",
        label: "Advise",
        tagline: "Know what to build before you spend.",
        href: s("consulting"),
        links: [
          { label: "Tech consultation", href: s("consulting") },
          { label: "Architecture & software audit", href: s("consulting") },
          { label: "Fractional CTO", href: s("consulting") },
          { label: "Book a free call", href: "/contact?service=consulting" },
        ],
      },
    ],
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
    featured: {
      eyebrow: "flagship · early access",
      title: "Arqora HMS",
      text: "Hospital management software that keeps working offline and syncs online.",
      cta: "see the product",
      href: "/products/hospital-management",
    },
  },
  de: {
    menu: "Menü",
    close: "Schließen",
    talk: "kontakt",
    talkHref: "/contact",
    groups: [
      {
        key: "build",
        label: "Bauen",
        tagline: "Software, Apps und Klinik-Systeme, durchgängig gebaut.",
        href: s("crm-software"),
        links: [
          { label: "Websites & SEO", href: s("websites") },
          { label: "Mobile & Web-Apps", href: s("apps") },
          { label: "CRM & Unternehmenssoftware", href: s("crm-software") },
          { label: "Klinik-Software (HMS)", href: "/products/hospital-management", badge: "Early Access" },
          { label: "Behörden & Institutionen", href: s("government-projects") },
        ],
      },
      {
        key: "ai",
        label: "KI",
        tagline: "Agenten und Automatisierung, die für Sie arbeiten.",
        href: s("ai-automation"),
        links: [
          { label: "KI-Chatbots & Agenten", href: s("ai-automation") },
          { label: "Workflow-Automatisierung", href: s("ai-automation") },
          { label: "Dashboards & Daten", href: s("data-automation") },
          { label: "KI-Automatisierungs-Sprint", href: s("ai-automation") },
        ],
      },
      {
        key: "grow",
        label: "Wachsen",
        tagline: "Gefunden werden, Vertrauen gewinnen, gewählt werden.",
        href: s("google-growth"),
        links: [
          { label: "SEO & Google-Profil", href: s("google-growth") },
          { label: "Bezahlte Anzeigen", href: s("google-growth") },
          { label: "Social-Media-Management", href: s("google-growth") },
          { label: "Foto & Video", href: s("google-growth") },
          { label: "Reputationsmanagement", href: s("google-growth") },
          { label: "Branding: Marke aufbauen", href: s("google-growth") },
        ],
      },
      {
        key: "advise",
        label: "Beraten",
        tagline: "Wissen, was zu bauen ist, bevor Sie investieren.",
        href: s("consulting"),
        links: [
          { label: "IT-Beratung", href: s("consulting") },
          { label: "Architektur & Software-Audit", href: s("consulting") },
          { label: "Fractional CTO", href: s("consulting") },
          { label: "Kostenloses Gespräch buchen", href: "/contact?service=consulting" },
        ],
      },
    ],
    company: {
      title: "Entdecken",
      links: [
        { label: "Projekte", href: "/work" },
        { label: "Website-Vorlagen", href: "/templates" },
        { label: "Über uns", href: "/about" },
        { label: "Kontakt", href: "/contact" },
      ],
    },
    featured: {
      eyebrow: "flaggschiff · early access",
      title: "Arqora HMS",
      text: "Krankenhaus-Software, die offline weiterläuft und online synchronisiert.",
      cta: "produkt ansehen",
      href: "/products/hospital-management",
    },
  },
};
