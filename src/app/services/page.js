import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import SectionHead from "@/components/common/SectionHead";
import Faq from "@/components/common/Faq";
import CtaBand from "@/components/common/CtaBand";
import Process from "@/components/home/Process";
import JsonLd from "@/components/common/JsonLd";
import Icon, { ArrowRight } from "@/components/common/Icon";
import ButtonLink from "@/components/common/ButtonLink";
import { services } from "@/data/services";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

const description = "Web development, software development, app development, AI chatbots, SEO, social media marketing and digital marketing from one team at LiftSky24.";
export const metadata = buildMetadata({ title: "Services", description, path: "/services" });

// Bundles and FAQs on this page. Edit the text here (the service list itself comes from data/services.js).
const bundles = [
  { kicker: "Launch bundle", title: "Website + SEO basics", text: "For businesses getting online properly for the first time.", items: ["Custom website", "On-page SEO setup", "Analytics and tracking", "30 days support"] },
  { kicker: "Growth bundle", title: "Website + SEO + Social", text: "For brands that want steady traffic and an active audience.", items: ["Everything in Launch", "Monthly SEO work", "Social content calendar", "Monthly strategy call"] },
  { kicker: "Full flight", title: "Build + all marketing", text: "For companies that want one team for the whole digital journey.", items: ["Website or app", "SEO, social and paid ads", "Conversion tracking", "Dedicated account manager"] },
];

const faqs = [
  { q: "Can I start with just one service?", a: "Yes. Many clients begin with a website or SEO and add services as they grow." },
  { q: "Do you work with small businesses?", a: "Yes. Most of our clients are growing local and regional businesses, as well as startups." },
  { q: "Can you take over an existing website or campaign?", a: "Yes. We review what exists first and tell you honestly what to keep, fix or rebuild." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]}
        lines={["Everything you need", <>to <em>take off.</em></>]}
        lead="Seven services, one team. Pick one, or combine them so design, code and marketing work together from day one."
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <div className="wrap">
          <div className="svx">
            {services.map((s, i) => (
              <Link className="svx-card rv" style={{ "--d": `${(i % 2) * 0.08}s` }} href={`/services/${s.slug}`} key={s.slug}>
                <div className="svx-top">
                  <span className="ic"><Icon name={s.icon} size={26} strokeWidth={1.7} /></span>
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{s.name}</h3>
                <p>{s.lead}</p>
                <div className="tg">
                  {s.tags.map((t) => (<span key={t}>{t}</span>))}
                </div>
                <div className="svx-foot">
                  <div><small>Starting from</small><b>{s.startingPrice}</b></div>
                  <div><small>Timeline</small><b>{s.timeline}</b></div>
                  <span className="go"><ArrowRight /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Process />
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Bundles" title="Better together." lead="Most clients get the best results by combining services. These are common starting points." />
          <div className="mt-12">
            <div className="bund">
              {bundles.map((b, i) => (
                <div className="bu rv" style={{ "--d": `${i * 0.1}s` }} key={b.title}>
                  <span className="k">{b.kicker}</span>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                  <ul>
                    {b.items.map((x) => (<li key={x}>{x}</li>))}
                  </ul>
                  <ButtonLink href="/contact" variant="ghost">Ask for a quote</ButtonLink>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="sec pt-0">
        <div className="wrap">
          <SectionHead eyebrow="Questions" title="Not sure where to start?" lead="Tell us your goal. We will suggest the shortest path to it." />
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
