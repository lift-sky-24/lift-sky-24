import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Stats from "@/components/common/Stats";
import AboutIntro from "@/components/home/AboutIntro";
import ServicesGrid from "@/components/home/ServicesGrid";
import Process from "@/components/home/Process";
import WhyUs from "@/components/home/WhyUs";
import IndustriesGrid from "@/components/home/IndustriesGrid";
import WorkPreview from "@/components/home/WorkPreview";
import BlogPreview from "@/components/home/BlogPreview";
import Contact from "@/components/home/Contact";
import Reviews from "@/components/reviews/Reviews";
import Faq from "@/components/common/Faq";
import SectionHead from "@/components/common/SectionHead";
import JsonLd from "@/components/common/JsonLd";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({ description: siteConfig.description, path: "/" });

// Home page FAQ (also sent to Google as FAQ structured data). Edit the text here.
const faqs = [
  { q: "What services does LiftSky24 offer?", a: "Website development, software development, mobile app development, AI chatbots, SEO, social media marketing and digital marketing, all from one team." },
  { q: "How much does a website cost?", a: "Websites start from ₹4,999. The final price depends on pages, features and design, and we send a fixed quote after a free discovery call." },
  { q: "How long does a project take?", a: "A business website usually takes 2 to 6 weeks, an AI chatbot 1 to 3 weeks and an app 8 to 16 weeks. We share a clear timeline before we start." },
  { q: "Will I own my website and code?", a: "Yes. You own your domain, code and accounts once the project is paid for." },
  { q: "Do you work with clients outside India?", a: "Yes. We work with clients worldwide and schedule calls to suit your time zone." },
  { q: "Do you provide support after launch?", a: "Yes. Every project includes a support period, and monthly maintenance plans are available after that." },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <section className="sec pb-0 pt-[clamp(56px,7vw,96px)]" id="numbers" aria-label="LiftSky24 in numbers">
        <div className="wrap">
          <Stats />
        </div>
      </section>
      <AboutIntro />
      <ServicesGrid />
      <Process />
      <WhyUs />
      <IndustriesGrid />
      <WorkPreview />
      <Reviews showEmpty />
      <BlogPreview />
      <section className="sec pt-0" id="faq">
        <div className="wrap">
          <SectionHead eyebrow="FAQ" title="Questions we hear often." />
          <Faq items={faqs} />
        </div>
      </section>
      <Contact />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
