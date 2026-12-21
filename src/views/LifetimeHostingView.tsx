import "@/components/aspect/aspect.css";
import "@/components/company/company.css";
import "@/components/guide/guide.css";
import { ArrowUpRight, BadgeIndianRupee, Check, Globe2, MessageCircle, ShieldCheck, X, Zap } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Together } from "@/components/home/Together";
import { ScrollProgress } from "@/components/motion";
import { pageMetadata } from "@/i18n/config";
import { orgRef, siteUpdated, siteUpdatedLabel, siteUrl, webPageLd, whatsappLink } from "@/lib/site";

const path = "/lifetime-hosting";
const price = "₹6,999";
const title = "Lifetime Website Hosting in India, Pay Once ₹6,999 | ArqoraTech";
const description = "Early offer for the first 100 bookings: lifetime website hosting for a one-time ₹6,999. No monthly bills, free https, fast global network, no hidden charges.";

export const lifetimeHostingMeta = (): Metadata => {
  const m = pageMetadata("en", path, { absolute: title }, description);
  return { ...m, alternates: { canonical: path } };
};

/* ============================== data ============================== */

const hooks: { icon: React.ReactNode; t: string; d: string }[] = [
  { icon: <BadgeIndianRupee size={20} aria-hidden="true" />, t: "Pay once", d: `${price}, one time` },
  { icon: <ShieldCheck size={20} aria-hidden="true" />, t: "No monthly bills", d: "No hosting renewals" },
  { icon: <Zap size={20} aria-hidden="true" />, t: "Fast and secure", d: "Free https included" },
  { icon: <Globe2 size={20} aria-hidden="true" />, t: "Global network", d: "Quick to load anywhere" },
];

const compare: { k: string; v: string; d: string; us?: boolean }[] = [
  { k: "Monthly hosting", v: "Every month", d: "A bill every month, for as long as your website is online." },
  { k: "Lifetime hosting", v: `${price} once`, d: "Pay one time. No hosting bills again.", us: true },
];

const included = [
  "Hosting for your website on a fast global network (Cloudflare)",
  "Free SSL certificate (https), renewed automatically",
  "Your domain connected to your website",
  "We check that your website stays online",
  "Your website files kept safely backed up",
  "Help on WhatsApp if your website has a hosting problem",
];

const notIncluded = [
  "Domain name renewal: paid by you, in your own name",
  "Changes, new pages or new features: priced in writing first",
  "Business email",
  "Online shops, logins or databases (dynamic websites)",
];

const promise: [string, string][] = [
  ["What lifetime means", "Your website stays hosted for as long as it is on ArqoraTech hosting, with no more hosting charges."],
  ["If we ever stop", "We give you 90 days' notice and hand over all your website files, so you can host them anywhere."],
  ["Fair use", "One static business website with normal business traffic. Very large files or unusual traffic are discussed with you first."],
  ["Your domain stays yours", "You buy and renew your domain in your own name. You can move it any time."],
];

const why: [string, string][] = [
  ["10+ years of delivery", "Our team has built websites, apps and business software for companies, clinics, schools and institutions for more than ten years."],
  ["Hand-coded, not plugins", "Fast, secure websites with nothing that breaks when a plugin updates. That is why they are cheap to host."],
  ["India, Germany and the USA", "Offices in three countries, one team. A real person replies, usually within a day."],
  ["Live work you can open", "See websites and apps we have built and that are live and in use today."],
];

const steps: [string, string][] = [
  ["Book now", "Book on WhatsApp or the form. The offer is for the first 100 bookings."],
  ["Pay once", `Pay ${price} one time by UPI or bank transfer and get a receipt.`],
  ["We host it", "We put your website on our hosting and connect your domain. Done for life."],
];

const faqs: [string, string][] = [
  ["What is lifetime website hosting?", `You pay ${price} one time and we host your website for as long as it stays on ArqoraTech hosting. No monthly or yearly hosting bills.`],
  ["Is it really one time? Any hidden charges?", "Yes, one time. No hidden charges. Only your domain renewal is paid by you, because the domain is in your own name."],
  ["What does lifetime mean exactly?", "For as long as your website is on ArqoraTech hosting. If we ever stop the service, we give you 90 days' notice and hand over all your website files."],
  ["Why is the offer only for 100 bookings?", "It is an early offer to welcome our first customers. After the first 100 bookings it closes."],
  ["Where is my website hosted?", "On Cloudflare's global network, with free https. It is fast, secure and reliable for business websites."],
  ["Is the domain name included?", "No. You buy and renew your domain in your own name, so it always stays yours. We help you connect it."],
  ["Are changes to my website included?", "Hosting is included for life. Changes, new pages or features are extra, at reasonable prices, and you always know the price first."],
  ["Can I get this with the free website?", "Yes. Get your website built free, then pay once for lifetime hosting. Your website and hosting, with no monthly bills."],
  ["Which websites can use lifetime hosting?", "Static business websites, such as the ones we build for shops, clinics, restaurants, salons, schools and hotels. Online shops and websites with logins need a different plan."],
];

/* ============================== view ============================== */

const Ld = ({ data }: { data: object[] }) => <>{data.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}</>;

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

export function LifetimeHostingView() {
  const url = new URL(path, siteUrl).toString();
  const wa = whatsappLink(`Hello ArqoraTech, I want to book lifetime hosting for ${price}.`);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Lifetime website hosting",
      serviceType: "Website hosting",
      description,
      url,
      provider: orgRef,
      areaServed: { "@type": "Country", name: "India" },
      offers: {
        "@type": "Offer",
        name: "Lifetime website hosting, one-time payment (early offer, first 100 bookings)",
        description: "One-time payment for hosting a static business website for as long as it stays on ArqoraTech hosting. Domain renewal paid by the customer.",
        price: "6999",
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
        { "@type": "ListItem", position: 3, name: "Lifetime hosting", item: url },
      ],
    },
    webPageLd("en", url, "Lifetime Website Hosting in India"),
  ];

  return (
    <>
      <Ld data={ld} />
      <ScrollProgress />

      <section id="top" data-theme="dark" className="ap-dark ap-hero" aria-labelledby="lh-title" style={{ minHeight: "auto" }}>
        <div className="ap-wrap gd-wrap" style={{ paddingTop: "9rem", paddingBottom: "3.5rem" }}>
          <nav aria-label="Breadcrumb">
            <ol className="ap-crumbs"><li><Link href="/">Home</Link></li><li><Link href="/pricing">Pricing</Link></li><li aria-current="page">Lifetime hosting</li></ol>
          </nav>
          <p className="fw-badge"><span aria-hidden="true" />Early offer · First 100 bookings</p>
          <h1 id="lh-title" className="ap-h1"><span>Lifetime hosting.</span> <em className="ap-gold">Pay once.</em></h1>
          <p className="lh-price"><strong>{price}</strong><span>one time · no monthly bills</span></p>
          <p className="fw-sub">Turn your recurring hosting cost into one small payment.</p>
          <p className="fw-terms">Domain renewal paid by you · <a href="#lh-promise">What lifetime means</a></p>

          <ul className="fw-hooks">
            {hooks.map((h) => <li key={h.t}>{h.icon}<span><strong>{h.t}</strong><small>{h.d}</small></span></li>)}
          </ul>

          <div className="ap-ctas" style={{ marginTop: "2rem" }}>
            <a href="#enquiry" className="ap-btn ap-btn-gold">Book now <ArrowUpRight size={16} aria-hidden="true" /></a>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="ap-btn ap-btn-ghost"><MessageCircle size={16} aria-hidden="true" /> Book on WhatsApp</a>}
          </div>
        </div>
      </section>

      <Sec id="lh-compare" eyebrow="No hidden charges" h={["Monthly bills,", "or pay once."]}>
        <ul className="fw-cost lh-two">
          {compare.map((c) => <li key={c.k} className={c.us ? "lh-us" : undefined}><span>{c.k}</span><strong>{c.v}</strong><small>{c.d}</small></li>)}
        </ul>
      </Sec>

      <Sec id="lh-included" eyebrow="What you get" h={["Hosting for life,", "done for you."]} alt>
        <div className="lh-cols">
          <div>
            <h3 className="lh-h3">Included</h3>
            <ul className="gd-list">{included.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
          </div>
          <div>
            <h3 className="lh-h3">Not included</h3>
            <ul className="gd-list lh-no">{notIncluded.map((x) => <li key={x}><X size={16} aria-hidden="true" />{x}</li>)}</ul>
          </div>
        </div>
      </Sec>

      <Sec id="lh-promise" eyebrow="Our promise, in writing" h={["What lifetime", "means."]}>
        <dl className="gd-grid">{promise.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Sec>

      <Sec id="lh-why" eyebrow="Why ArqoraTech" h={["Good people", "to host with."]} alt>
        <dl className="gd-grid">{why.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <Link href="/work" className="ap-link" style={{ marginTop: "1.6rem" }}>See our live work <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </Sec>

      <Sec id="lh-how" eyebrow="Book now" h={["Done in", "three steps."]}>
        <ol className="pc-steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        <div className="gd-cta">
          <div>
            <h3>No website yet? Get it built free.</h3>
            <p>Our free website offer plus lifetime hosting: your own website, with no monthly bills.</p>
          </div>
          <div className="ap-ctas">
            <Link href="/free-website" className="ap-btn ap-btn-ghost">Free website offer <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </Sec>

      <section data-theme="dark" className="ap-dark ap-faq" aria-labelledby="lh-faq">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap gd-wrap">
          <p className="ap-eyebrow">Questions, answered</p>
          <h2 id="lh-faq" className="ap-h2"><span>Lifetime hosting</span> <em className="ap-gold">FAQ.</em></h2>
          <div className="ap-qs">
            {faqs.map(([q, a], i) => <details key={q} className="ap-q" open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
          </div>
          <p className="gd-note">Early offer for the first 100 bookings, for static business websites in India. Lifetime means for as long as the website stays on ArqoraTech hosting; if the service ever ends, 90 days&apos; notice and a full file handover. Domain renewal paid by the customer. <time dateTime={siteUpdated}>{siteUpdatedLabel.en}</time>.</p>
        </div>
      </section>

      <Together lang="en" eyebrow="Early offer · First 100 bookings" hideOffers title={["Book your", "lifetime hosting."]} message={`I want to book lifetime hosting for ${price}.`} />
    </>
  );
}
