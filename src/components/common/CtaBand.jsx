import ButtonLink from "./ButtonLink";

const marquee = "LiftSky24 · Websites · Apps · SEO · Social · Ads ·";

/** Big orange call-to-action band used at the bottom of most pages. */
export default function CtaBand({
  title = (
    <>
      Ready for <em>lift-off?</em>
    </>
  ),
  text = "Tell us what you want to build or grow. We reply within 24 hours with ideas and a clear quote.",
  primary = { label: "Start your project", href: "/contact" },
  secondary = { label: "See pricing", href: "/pricing" },
}) {
  return (
    <section className="sec pt-0">
      <div className="wrap">
        <div className="cta-band rv zoom">
          <div className="mqw" aria-hidden="true">
            <span>{marquee}</span>
            <span>{marquee}</span>
          </div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="row">
            <ButtonLink href={primary.href} variant="dark" arrow {...(primary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {primary.label}
            </ButtonLink>
            <ButtonLink href={secondary.href} variant="outline" {...(secondary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {secondary.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
