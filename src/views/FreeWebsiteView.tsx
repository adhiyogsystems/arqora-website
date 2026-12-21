import "@/components/aspect/aspect.css";
import "@/components/company/company.css";
import "@/components/guide/guide.css";
import { ArrowUpRight, Check, Gift, Infinity as Forever, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Together } from "@/components/home/Together";
import { ScrollProgress } from "@/components/motion";
import { niches } from "@/demo/niches";
import { pageMetadata } from "@/i18n/config";
import { orgRef, siteUpdated, siteUpdatedLabel, siteUrl, webPageLd, whatsappLink } from "@/lib/site";

const path = "/free-website";
const title = "Free Website for Small Business in India | ArqoraTech";
const description = "Limited-time offer: a free website for your business in India. Free design and build, fast delivery, no hidden charges. Only a small hosting charge applies.";

export const freeWebsiteMeta = (): Metadata => {
  const m = pageMetadata("en", path, { absolute: title }, description);
  return { ...m, alternates: { canonical: path } };
};

/* ============================== data ============================== */

const hostingNote = "Hosting is the basic infrastructure every website needs to stay online, so a small hosting charge applies. We tell you the amount before we start. Nothing else to pay.";

const hooks: { icon: React.ReactNode; t: string; d: string }[] = [
  { icon: <Gift size={20} aria-hidden="true" />, t: "Limited-time offer", d: "Can end any day" },
  { icon: <Zap size={20} aria-hidden="true" />, t: "Fast delivery", d: "Live within days" },
  { icon: <ShieldCheck size={20} aria-hidden="true" />, t: "No hidden charges", d: "No surprises later" },
  { icon: <Forever size={20} aria-hidden="true" />, t: "Free for life", d: "The website stays free" },
];

const cost: [string, string, string][] = [
  ["Your website", "₹0", "Design and build free, for life"],
  ["Domain name", "Yours", "Bought by you, in your name"],
  ["Hosting", "Small charge", "Or pay once ₹6,999 for life"],
];

const included = [
  "Your own website, designed in your logo and colours",
  "Your services, menu or products, photos and timings",
  "WhatsApp and call buttons",
  "Google Maps location",
  "Set up for Google search",
  "Fast on every mobile, with free https",
];

const steps: [string, string][] = [
  ["Send your details", "Business name, services, photos and logo, on WhatsApp or the form."],
  ["We build it free", "Our team designs and builds your website and shows you a preview."],
  ["Go live", "Connect your domain and your website is live, ready for customers."],
];

const order = ["clinic", "restaurant", "salon", "gym", "hotel", "school", "coaching", "bakery", "supermarket", "bookshop"];

const faqs: [string, string][] = [
  ["Is the website really free?", "Yes. The whole website is free to build. Only a small hosting charge applies, which is the basic infrastructure every website needs to stay online."],
  ["What do I have to pay?", "Nothing for the website. Hosting is necessary for any website, so a small hosting charge applies. Nothing more. Or pay once ₹6,999 for lifetime hosting and never pay hosting again."],
  ["Is the domain name included?", "No. A domain name is normally bought by the business owner, and you can use it with anyone you like. We can suggest cheaper options, but buying it yourself, in your own name, is best."],
  ["What is included in the free website?", "Building a website takes a team, design and code. You get all of it free: your own digital place for your brand, with your logo, services, photos, WhatsApp, call button, Google Maps and Google search setup."],
  ["Is there a catch?", "No catch. Plain and simple: we want Digital India to grow, and every business deserves a website."],
  ["Why is it free?", "It is our marketing offer to reach more businesses. It is a limited-time offer and can end any day. Once your website is built, it stays free for life. Your domain and the small hosting charge are your only costs."],
  ["Can people find my website on Google?", "Yes. We set it up for Google, so people can search your website by your business name. For wider reach, we can help you grow on Google."],
  ["Can I add more pages or features later?", "Yes. Contact us any day to add pages or features, at reasonable prices. You always know the price before we start."],
  ["How fast will my website be ready?", "Fast. Usually live within a week, once we have your details, photos and domain name."],
  ["Which businesses can get a free website?", "Every business needs a website, and we can give it: shops, clinics, doctors, restaurants, cafes, salons, gyms, hotels, schools, coaching classes, bakeries and supermarkets."],
];

/* ============================== view ============================== */

const Ld = ({ data }: { data: object[] }) => <>{data.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}</>;

/** Visible "Hosting charges apply" note with an (i) button that opens the detail. Works without JavaScript. */
const HostingInfo = () => (
  <div className="fw-terms">
    <span>Website free · Small hosting charge applies</span>
    <details className="fw-info">
      <summary aria-label="About the hosting charge">i</summary>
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
  const wa = whatsappLink("Hello ArqoraTech, I want to claim the free website offer for my business.");
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Free website for small business",
      serviceType: "Website design and development",
      description,
      url,
      provider: orgRef,
      areaServed: { "@type": "Country", name: "India" },
      offers: {
        "@type": "Offer",
        name: "Free website design and build (limited-time offer)",
        description: "Website design and build at no charge. Domain name bought by the customer; a small hosting charge applies.",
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

      <section id="top" data-theme="dark" className="ap-dark ap-hero fw-hero" aria-labelledby="fw-title" style={{ minHeight: "auto" }}>
        <div className="ap-wrap gd-wrap" style={{ paddingTop: "9rem", paddingBottom: "3.5rem" }}>
          <nav aria-label="Breadcrumb">
            <ol className="ap-crumbs"><li><Link href="/">Home</Link></li><li><Link href="/pricing">Pricing</Link></li><li aria-current="page">Free website</li></ol>
          </nav>
          <p className="fw-badge"><span aria-hidden="true" />Limited-time offer</p>
          <h1 id="fw-title" className="ap-h1"><span>Free website</span> <em className="ap-gold">for your business.</em></h1>
          <p className="fw-sub">Built free by our team. Yours for life.</p>
          <div className="fw-vs" role="group" aria-label="Price comparison">
            <div className="fw-vsThem"><span>A one-page website usually costs</span><s>₹5,000 – ₹15,000</s></div>
            <div className="fw-vsUs"><span>With ArqoraTech</span><strong>₹0</strong></div>
          </div>
          <p className="fw-vsNote">Typical market price in India, December 2026. <Link href="/website-cost-india">See the website cost guide</Link></p>
          <HostingInfo />

          <ul className="fw-hooks">
            {hooks.map((h) => <li key={h.t}>{h.icon}<span><strong>{h.t}</strong><small>{h.d}</small></span></li>)}
          </ul>

          <div className="ap-ctas" style={{ marginTop: "2rem" }}>
            <a href="#enquiry" className="ap-btn ap-btn-gold">Claim my free website <ArrowUpRight size={16} aria-hidden="true" /></a>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="ap-btn ap-btn-ghost"><MessageCircle size={16} aria-hidden="true" /> Claim on WhatsApp</a>}
          </div>
        </div>
      </section>

      <Sec id="fw-why" eyebrow="The simple truth" h={["No website?", "Customers go elsewhere."]} alt>
        <p className="ap-lead">Before they visit, call or buy, most customers search online first. If they cannot find a proper website, they trust the business that has one.</p>
        <ul className="gd-list gd-warn">
          <li>A Facebook or Instagram page alone is not enough. Customers want your services, prices, timings and location in one trusted place.</li>
          <li>A website works for you 24 hours a day, even when your shop is closed.</li>
          <li>Your Google listing gets a website link, so customers see your services and can call or WhatsApp you in one tap.</li>
        </ul>
        <div className="ap-ctas" style={{ marginTop: "1.8rem" }}>
          <a href="#enquiry" className="ap-btn ap-btn-gold">Apply for your free website <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </Sec>

      <Sec id="fw-cost" eyebrow="No hidden charges" h={["What you pay.", "Plain and simple."]}>
        <ul className="fw-cost">
          {cost.map(([k, v, d]) => <li key={k}><span>{k}</span><strong>{v}</strong><small>{d}</small></li>)}
        </ul>
      </Sec>

      <Sec id="fw-lifetime" eyebrow="Early offer · First 100 bookings" h={["Skip the hosting bills.", "Pay once ₹6,999."]} alt>
        <p className="ap-lead">Free website, plus lifetime hosting for one small payment. Your recurring hosting cost becomes a one-time cost, with no monthly bills again.</p>
        <div className="ap-ctas" style={{ marginTop: "1.6rem" }}>
          <Link href="/lifetime-hosting" className="ap-btn ap-btn-gold">See lifetime hosting <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </Sec>

      <Sec id="fw-included" eyebrow="What you get" h={["Your own digital place", "for your brand."]}>
        <p className="ap-lead">Building a website takes a team, design and code. You get all of it, free.</p>
        <ul className="gd-list fw-two">{included.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
      </Sec>

      <Sec id="fw-how" eyebrow="Fast delivery" h={["Live in", "three steps."]} alt>
        <ol className="pc-steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </Sec>

      <Sec id="fw-industry" eyebrow="Every business needs a website" h={["Free website for", "every local business."]}>
        <ul className="gd-inds">
          {order.map((slug) => {
            const n = niches.find((x) => x.slug === slug);
            if (!n) return null;
            return (
              <li key={slug}>
                <Link href={`/website-builder/${slug}`}>
                  <strong>Free {n.label.toLowerCase()} website</strong>
                  <span className="gd-from">₹0 to build</span>
                  <em>See a preview <ArrowUpRight size={14} aria-hidden="true" /></em>
                </Link>
              </li>
            );
          })}
        </ul>
      </Sec>

      <section data-theme="dark" className="ap-dark ap-faq" aria-labelledby="fw-faq">
        <span className="ap-line" aria-hidden="true" />
        <div className="ap-wrap gd-wrap">
          <p className="ap-eyebrow">Questions, answered</p>
          <h2 id="fw-faq" className="ap-h2"><span>Free website</span> <em className="ap-gold">FAQ.</em></h2>
          <div className="ap-qs">
            {faqs.map(([q, a], i) => <details key={q} className="ap-q" open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
          </div>
          <div className="gd-cta">
            <div>
              <h3>Want more than the free website?</h3>
              <p>Add pages, bookings or payments any day at reasonable prices, or choose a Starter (₹4,999) or Motion (₹15,000) website.</p>
            </div>
            <div className="ap-ctas">
              <a href="#enquiry" className="ap-btn ap-btn-gold">Claim the offer <ArrowUpRight size={16} aria-hidden="true" /></a>
              <Link href="/pricing" className="ap-btn ap-btn-ghost">All prices</Link>
            </div>
          </div>
          <p className="gd-note">Limited-time offer for businesses in India; it may end at any time. Website design and build free; domain bought by the customer; a small hosting charge applies. <time dateTime={siteUpdated}>{siteUpdatedLabel.en}</time>.</p>
        </div>
      </section>

      <Together lang="en" eyebrow="Limited-time offer" hideOffers title={["Claim your", "free website."]} message="I want to claim the free website offer for my business." />
    </>
  );
}
