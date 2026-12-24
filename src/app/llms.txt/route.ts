import { faqs } from "@/data/faq";
import { getProjects } from "@/data/projects";
import { aspects } from "@/data/aspects";
import { hospital } from "@/data/products";
import { liveServices, serviceSeo } from "@/data/services";
import { localePath } from "@/i18n/config";
import { nicheText } from "@/data/nicheSeo";
import { niches } from "@/demo/niches";
import { legal, offices, site, siteText, siteUpdated, siteUrl, socials } from "@/lib/site";

export const dynamic = "force-static";

/** A plain-text summary for AI answer engines (llmstxt.org), built from the same data as the site. */
export function GET() {
  const u = (p: string) => new URL(p, siteUrl).toString();
  const lines = [
    `# ${site.name}`,
    "",
    `> ${siteText.en.seoDescription}`,
    "",
    `Last updated: ${siteUpdated}`,
    "",
    `${site.name} (${site.shortName}) is a brand of ${legal.operator}, ${legal.operatorCountry.en}. Engineering in India, with an office in Kiel, Germany. Works with clients worldwide in English and German.`,
    "",
    "## Services",
    ...liveServices("en").map((s) => `- [${serviceSeo("en", s.slug)?.seoTitle ?? s.title}](${u(`/services/${s.slug}`)}): ${s.short}`),
    "",
    "## What we do",
    ...aspects.en.map((a) => `- [${a.label}: ${a.seoTitle}](${u(`/${a.slug}`)}): ${a.sections.map((x) => x.nav).join(", ")}.`),
    "",
    "## Flagship product",
    `- [${hospital.name}: hospital management software](${u(`/products/${hospital.slug}`)}): offline-first and cloud-synced hospital management (OPD, IPD, billing, pharmacy, lab, patient app, dashboards). Currently in early access.`,
    "",
    "## Website pricing (India)",
    "- Free one-page website: design and build free for small businesses in India; domain bought by the customer, hosting charges apply.",
    "- Lifetime hosting: ₹6,999 one time for a static business website (early offer, first 100 bookings); domain renewal paid by the customer.",
    "- Simple / Starter website: ₹4,999 (domain, hosting and third-party charges paid by the customer).",
    "- Motion website: ₹15,000 with the domain name included.",
    "- Dynamic websites, custom software, AI and customisation: quoted after a call.",
    `- [Pricing](${u("/pricing")}) · [Website cost in India 2026 guide](${u("/website-cost-india")}) · [Free website builder](${u("/website-builder")}) · [Free one-page website](${u("/free-website")}) · [Lifetime hosting](${u("/lifetime-hosting")})`,
    "",
    "## Website builder (free preview) by industry",
    ...niches.map((n) => `- [${n.label} website](${u(`/website-builder/${n.slug}`)}): ${nicheText[n.slug]?.en.cost ?? "from ₹4,999"}`),
    "",
    "## Engagement models",
    "- Fixed-price project: defined scope, fixed price and delivery date.",
    "- Dedicated developers: engineers working as part of the client's team, billed monthly.",
    "- Care & growth plan: monthly hosting, updates, fixes, security and improvements.",
    "",
    "## Selected work",
    ...getProjects("en").map((p) => `- [${p.name}](${p.url}): ${p.summary}`),
    "",
    "## FAQ",
    ...faqs.en.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Contact",
    `- Email: ${site.email}`,
    `- Emergency contact: ${site.emergencyEmail}`,
    ...offices.filter((o) => o.email).map((o) => `- Email (${o.country.en}): ${o.email}`),
    `- Phone / WhatsApp: ${site.phone}`,
    ...socials.map((x) => `- ${x.label}: ${x.url}`),
    ...offices.filter((o) => o.lines.en.length).map((o) => `- ${o.country.en} office: ${o.lines.en.slice(1).join(", ")}`),
    "",
    "## Pages",
    `- [Home](${u("/")}) · [German version](${u(localePath("de", "/"))})`,
    `- [Services](${u("/services")})`,
    `- [Pricing (India)](${u("/pricing")})`,
    `- [Website cost in India 2026: price guide](${u("/website-cost-india")})`,
    `- [Website builder](${u("/website-builder")})`,
    `- [Our work](${u("/work")})`,
    `- [About](${u("/about")})`,
    `- [Contact](${u("/contact")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
