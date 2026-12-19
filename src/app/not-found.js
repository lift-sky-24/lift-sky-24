import ButtonLink from "@/components/common/ButtonLink";
import HeroCanvas from "@/components/common/HeroCanvas";

export const metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="phero">
      <HeroCanvas />
      <div className="wrap">
        <div>
          <p className="crumbs"><span>Error 404</span></p>
          <h1>
            <span className="ln"><span>This page</span></span>
            <span className="ln"><span style={{ "--d": "0.13s" }}>is <em>off the radar.</em></span></span>
          </h1>
          <p className="lead">The link may be old or mistyped. Head back home or tell us what you were looking for.</p>
          <div className="cta">
            <ButtonLink href="/" arrow>Back to home</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Contact us</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
