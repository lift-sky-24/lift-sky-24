import PageHero from "@/components/common/PageHero";
import SectionHead from "@/components/common/SectionHead";
import Faq from "@/components/common/Faq";
import CtaBand from "@/components/common/CtaBand";
import JsonLd from "@/components/common/JsonLd";
import PricingPlans from "@/components/pricing/PricingPlans";
import { services } from "@/data/services";
import { servicePlans } from "@/data/plans";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

const description = "Plans and starting prices for websites, software, mobile apps, AI chatbots, SEO, social media and digital marketing from LiftSky24. Fixed quotes after a free discovery call.";
export const metadata = buildMetadata({ title: "Pricing", description, path: "/pricing" });

// =====================  PRICING CONTENT  =====================
// All plans live in data/plans.js (the same file feeds every service page). Change a price there, not here.
const pricingTabs = services.map((x) => ({ key: x.slug, label: x.name }));
const plans = servicePlans;

const included = [
  { title: "Free discovery call", text: "Before any commitment" },
  { title: "You own everything", text: "Code, domain and accounts" },
  { title: "Tracking set up", text: "Analytics from day one" },
  { title: "Support after launch", text: "A clear support period" },
];

const pricingFaqs = [
  {
    q: "Are these prices final?",
    a: "They are starting points for typical projects. After a free discovery call we send a fixed quote based on your exact scope."
  },
  {
    q: "Is ad spend included in marketing plans?",
    a: "No. Ad spend is paid directly to Google or Meta. Our fee covers strategy, setup and management."
  },
  {
    q: "Do you offer payment in stages?",
    a: "Yes. Projects are usually split into milestones, for example at the start, after design approval and at launch."
  },
  {
    q: "What happens after launch?",
    a: "Every project includes a support period. After that you can move to a monthly maintenance plan or call us when needed."
  },
  {
    q: "Can I combine services?",
    a: "Yes. Many clients pair a website with SEO or social media. Ask us for a bundle quote."
  }
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing", href: "/pricing" }]}
        lines={["Simple pricing,", <><em>clear</em> scope.</>]}
        lead="Honest starting prices for common projects. Every quote is fixed after a free call, so there are no surprises later."
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <div className="wrap"><PricingPlans tabs={pricingTabs} plans={plans} included={included} /></div>
      </section>
      <section className="sec pt-0">
        <div className="wrap">
          <SectionHead eyebrow="Pricing FAQ" title="Before you ask." />
          <Faq items={pricingFaqs} />
        </div>
      </section>
      <CtaBand title={<>Need something <em>custom?</em></>} text="Describe your project and we will send a fixed quote within two working days." />
      <JsonLd data={faqJsonLd(pricingFaqs)} />
    </>
  );
}
