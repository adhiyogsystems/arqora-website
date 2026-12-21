import "@/components/aspect/aspect.css";
import "@/components/company/company.css";
import "@/components/guide/guide.css";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Together } from "@/components/home/Together";
import { ScrollProgress } from "@/components/motion";
import { niches } from "@/demo/niches";
import { pageMetadata } from "@/i18n/config";
import { orgRef, siteUpdated, siteUpdatedLabel, siteUrl, webPageLd, whatsappLink } from "@/lib/site";

const path = "/free-website";
const title = "Free Website for Small Business in India | ArqoraTech";
const description = "Get a free one-page website for your shop, clinic, restaurant or salon. We design and build it for ₹0: mobile-first, WhatsApp, Google Maps and SEO-ready. Hosting charges apply.";

export const freeWebsiteMeta = (): Metadata => {
  const m = pageMetadata("en", path, { absolute: title }, description);
  return { ...m, alternates: { canonical: path } };
};

/* ============================== data ============================== */

const hostingNote = "Small hosting charges apply, because every website needs hosting to stay online. We tell you the exact amount in writing before we start. The domain name is bought by you, in your own name.";

const summary: [string, string][] = [
  ["Design and build", "₹0"],
  ["Website", "1 page, mobile-first"],
  ["Domain name", "Bought by you, in your name"],
  ["Hosting", "Small charges apply"],
];

const included = [
  "One-page website designed for your business, in your logo and colours",
  "Your services, menu, products or price list",
  "Your photos, timings and address",
  "WhatsApp chat and call buttons on every screen",
  "Google Maps location and directions",
  "Basic SEO setup: page title, description and sitemap, ready for Google",
  "Free SSL certificate (https)",
  "Hand-coded and fast loading on mobile",
  "Connected to your own domain name",
];

const steps: [string, string][] = [
  ["Tell us about your business", "Send us your business name, services, photos and logo on WhatsApp or through the form below."],
  ["See your free design", "We design your one-page website and send you a preview. You can also try our website builder for an instant preview."],
  ["Buy your domain", "You buy your domain name (.com or .in) in your own name. We help you choose it and connect it."],
  ["Go live", "Your free website goes live on your domain, ready for customers and Google."],
];

const youPay: [string, string, string][] = [
  ["Design and build", "₹0", "Free. We design and build your one-page website at no cost."],
  ["Domain name", "Usually ₹800 – ₹1,500 a year", "Bought by you from any domain company, in your own name, so it always stays yours."],
  ["Hosting", "Small charges apply", "Every website needs hosting to stay online. We tell you the exact amount in writing before we start."],
  ["Extras (optional)", "Only if you ask", "More pages, online payments, bookings or later changes are priced in writing before any work."],
];

const order = ["clinic", "restaurant", "salon", "gym", "hotel", "school", "coaching", "bakery", "supermarket", "bookshop"];

const faqs: [string, string][] = [
  ["Is the website really free?", "Yes. ArqoraTech designs and builds a one-page business website for ₹0. You buy your own domain name, and small hosting charges apply, because every website needs hosting to stay online. We tell you the exact hosting amount in writing before we start."],
  ["What do I have to pay for?", "Only two running costs: your domain name, which you buy in your own name (usually ₹800 to ₹1,500 a year), and small hosting charges. There is no charge for design or building."],
  ["Who owns the domain name?", "You do. You buy the domain in your own name, so it always stays with you."],
  ["What is included in the free website?", "A mobile-first one-page website with your logo and colours, services or menu, photos, timings, WhatsApp and call buttons, Google Maps, basic SEO setup and free https."],
  ["Is there a catch? Why is it free?", "We build from our own ready designs for each industry, so a one-page website takes us little time. We earn from hosting and from the upgrades many businesses choose later, such as more pages or online bookings. All charges are told to you in writing first."],
  ["How long does it take to get my free website?", "Usually about a week after we receive your details, photos and logo, and your domain name is bought."],
  ["Will my free website show on Google?", "We set up basic SEO so Google can find and understand your website. No one can guarantee rankings, but a fast website with a Google Business Profile helps local customers find you."],
  ["Can I add more pages or features later?", "Yes. You can upgrade to a full Starter website (₹4,999) or a Motion website (₹15,000) any time, or add features such as bookings and payments. Every price is given in writing before work starts."],
  ["Which businesses can get a free website?", "Any small business in India: clinics, doctors, restaurants, cafes, salons, gyms, hotels, schools, coaching classes, bakeries, shops, supermarkets and service businesses."],
];

/* ============================== view ============================== */

const Ld = ({ data }: { data: object[] }) => <>{data.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}</>;

/** Visible "Hosting charges apply" note with an (i) button that opens the detail. Works without JavaScript. */
const HostingInfo = () => (
  <div className="fw-terms">
    <span>₹0 to design and build · Hosting charges apply</span>
    <details className="fw-info">
      <summary aria-label="About hosting charges">i</summary>
      <span className="fw-pop" role="note">{hostingNote}</span>
    </details>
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

export function FreeWebsiteView() {
  const url = new URL(path, siteUrl).toString();
  const wa = whatsappLink("Hello ArqoraTech, I would like the free one-page website for my business.");
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Free one-page website for small business",
      serviceType: "Website design and development",
      description,
      url,
      provider: orgRef,
      areaServed: { "@type": "Country", name: "India" },
      offers: {
        "@type": "Offer",
        name: "Free one-page website design and build",
        description: "Design and build of a one-page business website at no charge. Domain name bought by the customer; hosting charges apply.",
        price: "0",
        priceCurrency: "INR",
        url,
        seller: orgRef,
      },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl.origin },
        { "@type": "ListItem", position: 2, name: "Pricing", item: new URL("/pricing", siteUrl).toString() },
        { "@type": "ListItem", position: 3, name: "Free website", item: url },
      ],
    },
    webPageLd("en", url, "Free Website for Small Business in India"),
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />

      <section id="top" data-theme="dark" className="ap-dark ap-hero" aria-labelledby="fw-title" style={{ minHeight: "auto" }}>
        <div className="ap-wrap gd-wrap" style={{ paddingTop: "9rem", paddingBottom: "3rem" }}>
          <nav aria-label="Breadcrumb">
            <ol className="ap-crumbs"><li><Link href="/">Home</Link></li><li><Link href="/pricing">Pricing</Link></li><li aria-current="page">Free website</li></ol>
          </nav>
          <p className="ap-eyebrow">Free website for small business</p>
          <h1 id="fw-title" className="ap-h1"><span>A free website</span> <em className="ap-gold">for your business.</em></h1>
          <HostingInfo />

          <div className="gd-answer">
            <p><strong>Free website design and build:</strong> ArqoraTech designs and builds a <strong>one-page business website for free</strong> for shops, clinics, restaurants, salons and other small businesses in India. It is mobile-first, with WhatsApp, Google Maps and basic SEO, so customers can find and contact you. You buy your <strong>domain name in your own name</strong>, and small hosting charges apply.</p>
            <dl className="gd-sum">{summary.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>

          <div className="ap-ctas" style={{ marginTop: "2rem" }}>
            <a href="#enquiry" className="ap-btn ap-btn-gold">Get my free website <ArrowUpRight size={16} aria-hidden="true" /></a>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="ap-btn ap-btn-ghost"><MessageCircle size={16} aria-hidden="true" /> Ask on WhatsApp</a>}
          </div>
        </div>
      </section>

      <Sec id="fw-included" eyebrow="What you get" h={["Everything in your", "free website."]}>
        <p className="ap-lead">A complete one-page business website, not a template you have to build yourself. We design it, write it with you and set it up.</p>
        <ul className="gd-list">{included.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
      </Sec>

      <Sec id="fw-how" eyebrow="How it works" h={["Your free website", "in four steps."]} alt>
        <ol className="pc-steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </Sec>

      <Sec id="fw-pay" eyebrow="No surprises" h={["What is free,", "and what is not."]}>
        <p className="ap-lead">The design and build are free. A website also has running costs that every business pays, whoever builds it. Here they are, upfront.</p>
        <div className="pc-tableWrap gd-table">
          <table className="pc-table">
            <thead><tr><th scope="col">Item</th><th scope="col">Cost</th><th scope="col">Good to know</th></tr></thead>
            <tbody>{youPay.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
      </Sec>

      <Sec id="fw-industry" eyebrow="By industry" h={["Free website for", "every local business."]} alt>
        <p className="ap-lead">We have ready designs for these businesses. Open yours to see a free preview of your website in one minute.</p>
        <ul className="gd-inds">
          {order.map((slug) => {
            const n = niches.find((x) => x.slug === slug);
            if (!n) return null;
            return (
              <li key={slug}>
                <Link href={`/website-builder/${slug}`}>
                  <strong>Free {n.label.toLowerCase()} website</strong>
                  <span className="gd-from">₹0 design and build</span>
                  <em>See a free preview <ArrowUpRight size={14} aria-hidden="true" /></em>
                </Link>
              </li>
            );
          })}
        </ul>
      </Sec>

      <Sec id="fw-more" eyebrow="Need more?" h={["When one page", "is not enough."]}>
        <p className="ap-lead">Many businesses start with the free website and grow into more. Upgrade any time, with every price in writing first.</p>
        <div className="gd-cta">
          <div>
            <h3>Starter website ₹4,999 · Motion website ₹15,000</h3>
            <p>A full business website or a premium animated one, with the domain name included in Motion. Dynamic websites, bookings and payments are priced on a call.</p>
          </div>
          <div className="ap-ctas">
            <Link href="/pricing" className="ap-btn ap-btn-ghost">See all prices <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link href="/website-cost-india" className="ap-btn ap-btn-ghost">Website cost guide</Link>
          </div>
        </div>
      </Sec>

      <section data-theme="dark" className="ap-dark ap-faq" aria-labelledby="fw-faq">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap gd-wrap">
          <p className="ap-eyebrow">Questions, answered</p>
          <h2 id="fw-faq" className="ap-h2"><span>Free website</span> <em className="ap-gold">FAQ.</em></h2>
          <div className="ap-qs">
            {faqs.map(([q, a], i) => <details key={q} className="ap-q" open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
          </div>
          <p className="gd-note">Free offer covers the design and build of one-page websites for businesses in India. Domain name bought by the customer; hosting charges apply. <time dateTime={siteUpdated}>{siteUpdatedLabel.en}</time>.</p>
        </div>
      </section>

      <Together lang="en" eyebrow="Free website" hideOffers title={["Get your", "free website."]} message="I would like the free one-page website for my business." />
    </>
  );
}
