import PageHero from "@/components/common/PageHero";
import SectionHead from "@/components/common/SectionHead";
import ScrollWords from "@/components/common/ScrollWords";
import CtaBand from "@/components/common/CtaBand";
import Stats from "@/components/common/Stats";
import Values from "@/components/about/Values";
import ServicesGrid from "@/components/home/ServicesGrid";
import Reviews from "@/components/reviews/Reviews";
import { buildMetadata } from "@/lib/seo";

const description = "LiftSky24 is a digital studio for websites, software, mobile apps, SEO and digital marketing, built to help growing businesses rise higher.";
export const metadata = buildMetadata({ title: "About Us", description, path: "/about" });

// Comparison table rows and tool chips. Edit the text here.
const comparison = [
  { topic: "Design", typical: "Template with your logo", us: "Custom design built around your brand" },
  { topic: "Communication", typical: "Account managers and delays", us: "You talk to the people doing the work" },
  { topic: "Reporting", typical: "Dense dashboards, little meaning", us: "Plain-language monthly summaries" },
  { topic: "Code and accounts", typical: "Locked to the agency", us: "You own the source, domain and accounts" },
  { topic: "SEO", typical: "Added at the end", us: "Built in from the first wireframe" },
  { topic: "After launch", typical: "Invoice and silence", us: "Support period and clear next steps" },
];

// Company story paragraphs. Draft copy: edit freely so it matches your real story.
const story = [
  "LiftSky24 is a digital studio based in Jaipur, Rajasthan. We build websites, software, mobile apps and AI solutions, and we run SEO, social media and digital marketing for growing businesses.",
  "Many businesses end up with a website from one vendor, marketing from another and no one responsible for how it all works together. We started LiftSky24 to bring design, development and marketing under one team, so your online presence works as one connected system.",
  "Today we work with startups, local businesses and established companies across Rajasthan and beyond, with a simple promise: clear communication, honest advice and work you can measure.",
];

const tools = ["Next.js", "React", "Node.js", "Flutter", "React Native", "WordPress", "Shopify", "Laravel", "Python", "PostgreSQL", "Firebase", "Figma", "Google Ads", "Meta Ads", "Search Console", "Analytics"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]}
        lines={["A studio that builds", <>what lifts <em>your business.</em></>]}
        lead="LiftSky24 is a digital studio for websites, software, mobile apps and marketing. We exist to give growing businesses the same quality of digital work that large brands get."
      />
      <section className="sec proc" id="story">
        <div className="wrap proc-grid">
          <div className="proc-l">
            <span className="eyebrow rv">Our story</span>
            <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>Built in Jaipur, for businesses that want to grow.</h2>
          </div>
          <div className="grid gap-6">
            {story.map((t, i) => (<p className="lead rv" style={{ "--d": `${i * 0.08}s` }} key={i}>{t}</p>))}
          </div>
        </div>
      </section>
      <section className="sec pt-[clamp(56px,7vw,96px)]">
        <div className="wrap">
          <span className="eyebrow rv">Our mission</span>
          <ScrollWords
            text="We help ambitious businesses rise higher by pairing sharp design with solid code and marketing that is measurable. Every project should grow something real: traffic, leads, sales or trust."
            highlight="higher,grow,measurable" className="max-w-[26ch] text-[clamp(2rem,4.6vw,3.9rem)]"
          />
          <span className="eyebrow rv mt-[clamp(48px,6vw,88px)]">Our vision</span>
          <ScrollWords
            text="To be the digital partner that growing businesses in Rajasthan and across India trust for design, technology and marketing, all from one team."
            highlight="partner,trust,one team" className="max-w-[26ch] text-[clamp(2rem,4.6vw,3.9rem)]"
          />
        </div>
      </section>
      <section className="sec pt-0" aria-label="LiftSky24 in numbers">
        <div className="wrap"><Stats /></div>
      </section>
      <ServicesGrid />
      <section className="sec pt-0">
        <div className="wrap">
          <SectionHead eyebrow="What we believe" title="Four things we will not compromise on." lead="Hover or tap a panel to see what it means in practice." />
          <Values />
        </div>
      </section>
      <section className="sec proc" id="process">
        <div className="wrap">
          <SectionHead eyebrow="Why LiftSky24" title="Not your typical agency." lead="Here is how working with us differs from the agency experience many businesses have had." />
          <div className="cmp-w rv">
            <table className="cmp">
              <thead>
                <tr><th>Topic</th><th>A typical agency</th><th className="us">LiftSky24</th></tr>
              </thead>
              <tbody>
                {comparison.map((r) => (
                  <tr key={r.topic}>
                    <td>{r.topic}</td>
                    <td className="no">{r.typical}</td>
                    <td className="us">{r.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="What we work with" title="Tools we trust." lead="We pick the right tool for the job, not the one we happen to know." />
          <div className="chiprow rv">
            {tools.map((t) => (<span key={t}>{t}</span>))}
          </div>
        </div>
      </section>
      <Reviews />
      <CtaBand />
    </>
  );
}
