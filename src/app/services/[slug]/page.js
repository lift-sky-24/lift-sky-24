import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/common/PageHero";
import SectionHead from "@/components/common/SectionHead";
import ButtonLink from "@/components/common/ButtonLink";
import Faq from "@/components/common/Faq";
import CtaBand from "@/components/common/CtaBand";
import JsonLd from "@/components/common/JsonLd";
import ServicePlans from "@/components/services/ServicePlans";
import ServiceStage from "@/components/services/ServiceStage";
import ProcessSteps from "@/components/common/ProcessSteps";
import Icon, { ArrowUpRight, CheckMark } from "@/components/common/Icon";
import { getService, serviceSlugs } from "@/data/services";
import Reviews from "@/components/reviews/Reviews";
import ServiceWork from "@/components/portfolio/ServiceWork";
import { buildMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

// Icons used on the feature cards, in order
const featureIcons = ["bolt", "chart", "users", "search", "pen", "web"];

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.seoTitle || `${s.name} Services`, description: s.seoDescription || s.lead, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const words = s.name.split(" ");
  const lines = s.heroTitle
    ? [s.heroTitle[0], <em key="e">{s.heroTitle[1]}</em>]
    : words.length > 1 ? [words.slice(0, -1).join(" "), <em key="e">{words[words.length - 1]}</em>] : [<em key="e">{s.name}</em>];
  const ext = (c) => (c.external || c.href.startsWith("tel:") ? { target: c.external ? "_blank" : undefined, rel: c.external ? "noopener noreferrer" : undefined } : {});
  const heroCtas = s.heroCtas || [{ label: "Get a quote", href: "/contact" }, { label: "See pricing", href: "/pricing" }];
  const featureCols = s.features.length % 3 === 0 ? "" : s.features.length % 2 === 0 ? " fg-2" : "";

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.name, href: `/services/${s.slug}` }]}
        lines={lines}
        lead={s.heroLead || s.lead}
        extra={
          <div className="cta">
            <ButtonLink href={heroCtas[0].href} arrow {...ext(heroCtas[0])}>{heroCtas[0].label}</ButtonLink>
            <ButtonLink href={heroCtas[1].href} variant="ghost" {...ext(heroCtas[1])}>{heroCtas[1].label}</ButtonLink>
          </div>
        }
        stage={<ServiceStage variant={s.visual} />}
      />
      <section className="sec" style={{ paddingBlock: "0 clamp(48px,6vw,96px)" }}>
        <div className="wrap">
          <div className="facts rv">
            <div className="fact"><small>Starting from</small><b>{s.startingPrice}</b></div>
            <div className="fact"><small>Typical timeline</small><b>{s.timeline}</b></div>
            <div className="fact"><small>Best for</small><b>{s.bestFor}</b></div>
          </div>
        </div>
      </section>
      <section className="sec pt-0">
        <div className="wrap">
          <SectionHead eyebrow="What you get" title="Built to do the job properly." />
          <div className={`fg${featureCols}`}>
            {s.features.map((f, i) => (
              <div className="card sm spot rv" style={{ "--d": `${(i % 3) * 0.08}s` }} key={f.title}>
                <span className="ic"><Icon name={featureIcons[i % featureIcons.length]} size={24} strokeWidth={1.7} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {s.benefits && (
        <section className="sec proc" id="benefits">
          <div className="wrap proc-grid">
            <div className="proc-l">
              <span className="eyebrow rv">Benefits</span>
              <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>Why work with us.</h2>
              <p className="lead rv mt-[22px]" style={{ "--d": "0.16s" }}>What you gain when LiftSky24 takes this on.</p>
            </div>
            <ul className="bnl">
              {s.benefits.map((b, i) => (
                <li className="rv" style={{ "--d": `${(i % 3) * 0.06}s` }} key={b.title}>
                  <span className="ck"><CheckMark /></span>
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section className="sec pt-0" id="pricing">
        <div className="wrap">
          <SectionHead eyebrow="Pricing" title={`${s.name} plans.`} lead="Pick the plan that fits, or choose Custom and we will quote your exact scope. Prices exclude GST and third-party costs." />
          <ServicePlans slug={s.slug} />
          <p className="pnote">
            <Icon name="bolt" size={18} />
            <span>What changes the price: {s.priceFactors.join(", ").toLowerCase()}.</span>
          </p>
        </div>
      </section>
      <section className="sec proc">
        <div className="wrap proc-grid">
          <div className="proc-l">
            <span className="eyebrow rv">How it works</span>
            <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>From first call to launch.</h2>
            <p className="lead rv mt-[22px]" style={{ "--d": "0.16s" }}>A clear, short process. You always know what happens next.</p>
          </div>
          {/* T-minus labels count down to launch */}
          <ProcessSteps steps={s.steps.map((step, i) => ({ ...step, dot: `T-${s.steps.length - 1 - i}` }))} />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Tools we use" title={s.toolsTitle || "The right stack for the job."} />
          <div className="chiprow rv">
            {s.tools.map((t) => (<span key={t}>{t}</span>))}
          </div>
        </div>
      </section>
      <ServiceWork slug={s.slug} serviceName={s.name} />
      <Reviews serviceSlug={s.slug} title={`What clients say about our ${s.name.toLowerCase()}.`} />
      <section className="sec pt-0">
        <div className="wrap">
          <SectionHead eyebrow="FAQ" title="Common questions." />
          <Faq items={s.faqs} />
        </div>
      </section>
      <section className="sec pt-0">
        <div className="wrap">
          <SectionHead eyebrow="Related" title="Pairs well with." />
          <div className="fg mt-10">
            {s.related.map((slug, i) => {
              const r = getService(slug);
              if (!r) return null;
              return (
                <Link className="card sm spot rv" style={{ "--d": `${i * 0.08}s` }} href={`/services/${r.slug}`} key={r.slug}>
                  <span className="ic"><Icon name={r.icon} size={24} strokeWidth={1.7} /></span>
                  <h3>{r.name}</h3>
                  <p>{r.short}</p>
                  <span className="more">Explore <ArrowUpRight /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand
        {...(s.cta ? { title: <>{s.cta.title[0]} <em>{s.cta.title[1]}</em></>, text: s.cta.text, primary: s.cta.primary, secondary: s.cta.secondary } : {})}
      />
      <JsonLd data={[serviceJsonLd(s), faqJsonLd(s.faqs)]} />
    </>
  );
}
