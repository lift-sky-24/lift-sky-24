import PageHero from "@/components/common/PageHero";
import CtaBand from "@/components/common/CtaBand";
import TocNav from "@/components/common/TocNav";
import Icon from "@/components/common/Icon";
import ButtonLink from "@/components/common/ButtonLink";
import { industries } from "@/data/industries";
import { buildMetadata } from "@/lib/seo";

const description = "Websites, software and marketing for e-commerce, healthcare, education, real estate, manufacturing, hospitality, finance and logistics businesses.";
export const metadata = buildMetadata({ title: "Industries We Serve", description, path: "/industries" });

export default function IndustriesPage() {
  const toc = industries.map((i) => ({ id: i.id, label: i.name }));
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }]}
        lines={["We speak your", <><em>market&apos;s</em> language.</>]}
        lead="Every industry has its own customers, rules and rhythms. We shape websites, software and campaigns around yours."
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <div className="wrap il">
          <TocNav items={toc} label="Industries" />
          <div>
            {industries.map((i) => (
              // the id is the anchor used by the side menu and by the home page links
              <article className="ip" id={i.id} key={i.id}>
                <div className="ic rv"><Icon name={i.icon} size={30} strokeWidth={1.6} /></div>
                <h2 className="rv">{i.name}</h2>
                <p className="lead rv">{i.intro}</p>
                <div className="two">
                  <div className="bx rv">
                    <h3>Common challenges</h3>
                    <ul>{i.challenges.map((x) => (<li key={x}>{x}</li>))}</ul>
                  </div>
                  <div className="bx rv" style={{ "--d": "0.1s" }}>
                    <h3>What we build</h3>
                    <ul>{i.builds.map((x) => (<li key={x}>{x}</li>))}</ul>
                  </div>
                </div>
                <ButtonLink href="/contact" variant="ghost" arrow className="rv mt-7">
                  Talk about {i.name.toLowerCase()}
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={<>Your industry <em>not listed?</em></>} text="We work with many more. Tell us about your business and we will tell you honestly how we can help." />
    </>
  );
}
