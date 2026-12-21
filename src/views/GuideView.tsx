import "@/components/aspect/aspect.css";
import "@/components/company/company.css";
import "@/components/guide/guide.css";
import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ScrollProgress } from "@/components/motion";
import { niches } from "@/demo/niches";
import { nicheText } from "@/data/nicheSeo";
import { pageMetadata } from "@/i18n/config";
import { orgRef, siteUpdated, siteUrl } from "@/lib/site";

const path = "/website-cost-india";
const updated = siteUpdated;
const updatedLabel = "21 December 2026";
const title = "Website Cost in India 2026: Full Price Guide | ArqoraTech";
const description = "How much a website costs in India in 2026: prices by type, by who builds it and by industry, plus domain, hosting, GST and hidden costs to watch.";

export const guideMeta = (): Metadata => {
  const m = pageMetadata("en", path, { absolute: title }, description);
  return { ...m, alternates: { canonical: path }, openGraph: { ...m.openGraph, type: "article" } };
};

/* ============================== data ============================== */

const summary: [string, string][] = [
  ["Basic business website", "₹5,000 – ₹20,000"],
  ["Agency website, 5–10 pages", "₹15,000 – ₹60,000"],
  ["Online shop or dynamic website", "₹40,000 – ₹2,00,000+"],
  ["Yearly running costs", "₹500 – ₹10,000+"],
];

const byType: [string, string, string, string][] = [
  ["One-page or basic website", "₹5,000 – ₹15,000", "3–7 days", "Small shops, clinics, freelancers who need to be found and contacted."],
  ["Business website (5–10 pages)", "₹15,000 – ₹60,000", "2–4 weeks", "Service businesses, schools, hotels, restaurants with menus and galleries."],
  ["Premium design with animation", "₹15,000 – ₹1,00,000", "2–5 weeks", "Brands that compete on look and trust: salons, hotels, architects, D2C."],
  ["Online shop (e-commerce)", "₹40,000 – ₹2,00,000+", "3–8 weeks", "Selling products with cart, payments, stock and delivery."],
  ["Dynamic website or web app", "₹60,000 – ₹5,00,000+", "1–4 months", "Logins, bookings, dashboards, portals and custom workflows."],
];

const byWho: [string, string, string][] = [
  ["Do it yourself (Wix, Shopify, WordPress builders)", "₹3,000 – ₹15,000 a year", "Cheapest to start, but you pay every year, build and update it yourself, and are limited by the template."],
  ["Freelancer", "₹5,000 – ₹20,000", "Good value when you find the right person. Quality, deadlines and support after launch vary a lot."],
  ["Small agency or studio", "₹15,000 – ₹60,000", "Design, content help and SEO basics, with a team behind it. Many quotes add 18% GST."],
  ["Large agency", "₹1,00,000+", "Strategy, research and big teams. Usually more than a small business needs."],
];

const running: [string, string, string][] = [
  ["Domain name (.com or .in)", "₹500 – ₹1,500 a year", "Renewals often cost more than the first-year offer. Make sure it is registered in your name."],
  ["Hosting", "₹0 – ₹6,000 a year", "Fast static websites can be hosted almost free. WordPress and shops need paid hosting."],
  ["SSL certificate (https)", "Usually free", "Free certificates are standard now. Nobody should charge you extra for https."],
  ["Business email", "₹0 – ₹2,000 per user a year", "Free plans exist for small teams; paid plans add storage and support."],
  ["Updates and maintenance", "₹3,000 – ₹15,000 a year", "Or pay per change. Ask what is included before you sign."],
  ["Plugins, themes and tools", "₹0 – ₹10,000+ a year", "Premium WordPress plugins, booking tools and shop apps are often billed yearly."],
];

const drivers: [string, string][] = [
  ["Number of pages", "Each extra page needs design, content and testing. A one-pager costs far less than a 20-page site."],
  ["Custom design or template", "A template is quicker and cheaper; a design made for your brand costs more but looks like you."],
  ["Features", "Bookings, payments, logins, search and admin panels are what turn a ₹10,000 website into a ₹1,00,000 one."],
  ["Content", "If you supply photos and text, it costs less. Professional photos and copywriting add to the price."],
  ["Languages", "Each extra language, such as Hindi, Marathi or English, adds translation and testing work."],
  ["SEO and speed", "Basic SEO should be included. Ongoing SEO, blogging and Google Ads are separate monthly services."],
  ["Integrations", "Connecting WhatsApp, Google Maps, payment gateways, billing or CRM software adds development time."],
];

const hidden = [
  "The domain is registered in the developer's name, so you cannot move it later.",
  "First-year domain and hosting offers that renew at two or three times the price.",
  "Every small change billed separately, with no maintenance plan.",
  "Yearly plugin or theme licences you did not know about.",
  "Hosting you cannot move, or code you do not own.",
  "GST added on top of the quoted price at the end.",
];

const checklist = [
  "Ask for the price in writing, with GST shown separately.",
  "Confirm the domain and hosting accounts will be in your name.",
  "Ask what yearly costs there will be after launch, item by item.",
  "Check two or three live websites the developer has built, on your phone.",
  "Ask how changes are handled and what they cost.",
  "Make sure the site is mobile-first and loads in under three seconds.",
  "Confirm you get Google Maps, WhatsApp and basic SEO set up.",
];

const examples: [string, string, string][] = [
  ["Clinic, simple website", "≈ ₹5,800 first year", "₹4,999 ArqoraTech Simple website + about ₹800 for a .in domain + free static hosting. Renewal after that: domain only."],
  ["Restaurant, motion website", "≈ ₹15,000 first year", "₹15,000 ArqoraTech Motion website with the domain included, menu, gallery and WhatsApp orders. Online payments quoted separately."],
  ["Grocery store, online shop", "₹40,000 – ₹1,50,000", "Catalogue, stock, payments and delivery slots. Typical market range; at ArqoraTech priced on features after a call."],
];

const faqs: [string, string][] = [
  ["How much does a website cost in India in 2026?", "A basic business website costs ₹5,000 to ₹20,000 from a freelancer and ₹15,000 to ₹60,000 from an agency. Online shops and dynamic websites start around ₹40,000. Add ₹500 to ₹1,500 a year for the domain and up to ₹6,000 a year for hosting."],
  ["What is the cheapest way to get a business website?", "A hand-coded one-page or basic website from a small studio or freelancer is usually cheapest over time, because static sites cost almost nothing to host. DIY builders look cheap but are billed every year. ArqoraTech also builds a one-page website for free, with the domain bought by you and hosting charges applying."],
  ["Is GST charged on website development?", "Yes. Website design and development is taxed at 18% GST in India when the developer is GST-registered. Ask whether a quote includes or excludes GST."],
  ["How much does website maintenance cost per year?", "Typically ₹3,000 to ₹15,000 a year for updates, backups and small changes, or a per-change fee. Shops and dynamic websites cost more to maintain."],
  ["How much does an e-commerce website cost in India?", "A small online shop typically costs ₹40,000 to ₹2,00,000 or more, depending on the number of products, payment gateways, delivery integrations and an admin panel. Shopify-type platforms add a monthly fee."],
  ["Should I choose WordPress or a hand-coded website?", "WordPress is good when you want to edit everything yourself and need plugins. A hand-coded website is faster, more secure and cheaper to host, and suits businesses that send changes to their developer."],
  ["How long does it take to build a website?", "A basic website takes 3 to 7 days, a 5–10 page business website 2 to 4 weeks, and an online shop or web app one to four months."],
  ["How much does ArqoraTech charge for a website?", "A hand-coded Simple website is ₹4,999 (domain and hosting paid by you) and a Motion website is ₹15,000 with the domain included. Dynamic websites, software and customisation are quoted on a call."],
];

const toc: [string, string][] = [
  ["gd-type", "Cost by type of website"],
  ["gd-who", "Cost by who builds it"],
  ["gd-industry", "Cost by industry"],
  ["gd-running", "Yearly running costs"],
  ["gd-drivers", "What changes the price"],
  ["gd-hidden", "Hidden costs to watch"],
  ["gd-examples", "Real examples"],
  ["gd-check", "Checklist before you hire"],
  ["gd-faq", "FAQ"],
];

const order = ["clinic", "restaurant", "salon", "gym", "hotel", "school", "coaching", "bakery", "supermarket", "bookshop"];

/* ============================== view ============================== */

const Ld = ({ data }: { data: object[] }) => <>{data.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}</>;

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="pc-tableWrap gd-table">
    <table className="pc-table">
      <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map(([a, ...rest]) => <tr key={a}><th scope="row">{a}</th>{rest.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

const Sec = ({ id, eyebrow, h, children, alt }: { id: string; eyebrow: string; h: [string, string]; children: React.ReactNode; alt?: boolean }) => (
  <section data-theme="dark" className={`ap-dark ${alt ? "ap-method" : ""}`} aria-labelledby={id}>
    <span className="ap-line" aria-hidden="true" />
    <div className="ap-wrap gd-wrap">
      <p className="ap-eyebrow">{eyebrow}</p>
      <h2 id={id} className="ap-h2"><span>{h[0]}</span> <em className="ap-gold">{h[1]}</em></h2>
      {children}
    </div>
  </section>
);

export function GuideView() {
  const url = new URL(path, siteUrl).toString();
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Website Cost in India 2026: Full Price Guide",
      description,
      url,
      mainEntityOfPage: url,
      datePublished: updated,
      dateModified: updated,
      inLanguage: "en-IN",
      image: new URL("/og/arqora-en.jpg", siteUrl).toString(),
      author: orgRef,
      publisher: orgRef,
      about: { "@type": "Thing", name: "Website development cost in India" },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl.origin },
        { "@type": "ListItem", position: 2, name: "Pricing", item: new URL("/pricing", siteUrl).toString() },
        { "@type": "ListItem", position: 3, name: "Website cost in India", item: url },
      ],
    },
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />

      <section id="top" data-theme="dark" className="ap-dark ap-hero" aria-labelledby="gd-title" style={{ minHeight: "auto" }}>
        <div className="ap-wrap gd-wrap" style={{ paddingTop: "9rem", paddingBottom: "3rem" }}>
          <nav aria-label="Breadcrumb">
            <ol className="ap-crumbs"><li><Link href="/">Home</Link></li><li><Link href="/pricing">Pricing</Link></li><li aria-current="page">Website cost in India</li></ol>
          </nav>
          <p className="ap-eyebrow">Price guide 2026</p>
          <h1 id="gd-title" className="ap-h1"><span>How much does a website</span> <em className="ap-gold">cost in India?</em></h1>
          <p className="gd-meta">By the ArqoraTech team · Updated <time dateTime={updated}>{updatedLabel}</time> · 8 min read</p>

          <div className="gd-answer">
            <p><strong>Short answer:</strong> in 2026, a basic business website in India costs <strong>₹5,000 to ₹20,000</strong>, an agency-built 5–10 page website <strong>₹15,000 to ₹60,000</strong>, and an online shop or dynamic website <strong>₹40,000 to ₹2,00,000 or more</strong>. On top of that, budget <strong>₹500 to ₹1,500 a year</strong> for the domain and up to ₹6,000 a year for hosting. 18% GST applies when the developer is registered.</p>
            <dl className="gd-sum">{summary.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>

          <nav className="gd-toc" aria-label="On this page">
            <p>On this page</p>
            <ol>{toc.map(([id, l]) => <li key={id}><a href={`#${id}`}>{l}</a></li>)}</ol>
          </nav>
        </div>
      </section>

      <Sec id="gd-type" eyebrow="By type" h={["Cost by", "type of website."]}>
        <p className="ap-lead">The biggest factor is what the website has to do. A site that shows information costs far less than one that takes payments or logins.</p>
        <Table head={["Type of website", "Typical cost", "Time", "Best for"]} rows={byType} />
      </Sec>

      <Sec id="gd-who" eyebrow="By who builds it" h={["Cost by", "who builds it."]} alt>
        <p className="ap-lead">The same website can cost five times more depending on who builds it. Cheapest at the start is not always cheapest over three years.</p>
        <Table head={["Built by", "Typical cost", "What to expect"]} rows={byWho} />
      </Sec>

      <Sec id="gd-industry" eyebrow="By industry" h={["Cost by", "industry."]}>
        <p className="ap-lead">Most local businesses need the same core: services or menu, photos, timings, Google Maps and WhatsApp. The difference is in the extras each industry adds. Open any industry to see a free preview of your own website.</p>
        <ul className="gd-inds">
          {order.map((slug) => {
            const n = niches.find((x) => x.slug === slug);
            const t = nicheText[slug]?.en;
            if (!n || !t) return null;
            return (
              <li key={slug}>
                <Link href={`/website-builder/${slug}`}>
                  <strong>{n.label} website</strong>
                  <span className="gd-from">from ₹4,999</span>
                  <span>Often adds: {t.addOns.slice(0, 2).map((x) => x[0].toLowerCase() + x.slice(1)).join(", ")}</span>
                  <em>Preview and price <ArrowUpRight size={14} aria-hidden="true" /></em>
                </Link>
              </li>
            );
          })}
        </ul>
      </Sec>

      <Sec id="gd-running" eyebrow="Every year" h={["Yearly", "running costs."]} alt>
        <p className="ap-lead">The build is a one-time cost. These are the costs that come back every year, so ask about each one before you start.</p>
        <Table head={["Item", "Typical cost", "Good to know"]} rows={running} />
      </Sec>

      <Sec id="gd-drivers" eyebrow="Price drivers" h={["What changes", "the price."]}>
        <dl className="gd-grid">{drivers.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Sec>

      <Sec id="gd-hidden" eyebrow="Watch out" h={["Hidden costs", "to watch for."]} alt>
        <p className="ap-lead">Most complaints about website prices come from costs that were never mentioned at the start.</p>
        <ul className="gd-list gd-warn">{hidden.map((x) => <li key={x}>{x}</li>)}</ul>
      </Sec>

      <Sec id="gd-examples" eyebrow="Examples" h={["What real projects", "cost."]}>
        <p className="ap-lead">Three typical projects: two at ArqoraTech fixed prices, and an online shop at typical market rates.</p>
        <ul className="gd-ex">{examples.map(([a, b, c]) => <li key={a}><h3>{a}</h3><p className="gd-exPrice">{b}</p><p>{c}</p></li>)}</ul>
      </Sec>

      <Sec id="gd-check" eyebrow="Checklist" h={["Before you hire", "anyone."]} alt>
        <ul className="gd-list">{checklist.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
        <div className="gd-cta">
          <div>
            <h3>See your website before you pay anything.</h3>
            <p>Build a free preview in one minute with your name, logo and colours. Simple websites from ₹4,999, Motion websites ₹15,000 with the domain included.</p>
          </div>
          <div className="ap-ctas">
            <Link href="/website-builder" className="ap-btn ap-btn-gold">Build a free preview <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link href="/pricing" className="ap-btn ap-btn-ghost">Our prices</Link>
            <Link href="/free-website" className="ap-btn ap-btn-ghost">Free one-page website</Link>
          </div>
        </div>
      </Sec>

      <section data-theme="dark" className="ap-dark ap-faq" aria-labelledby="gd-faq">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap gd-wrap">
          <p className="ap-eyebrow">Questions, answered</p>
          <h2 id="gd-faq" className="ap-h2"><span>Website cost</span> <em className="ap-gold">FAQ.</em></h2>
          <div className="ap-qs">
            {faqs.map(([q, a], i) => <details key={q} className="ap-q" open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
          </div>
          <p className="gd-note">Prices are typical market ranges in India as of December 2026, for guidance only. Your price depends on pages, features and content.</p>
        </div>
      </section>
    </>
  );
}
