import HeroCanvas from "@/components/common/HeroCanvas";
import ButtonLink from "@/components/common/ButtonLink";

/** Home hero: headline, growth chart panel, floating chips. The only <h1> on the home page. */
export default function Hero() {
  return (
    <section className="hero" id="hero">
      <HeroCanvas />
      <div className="wrap">
        {/* ---------- Left: text ---------- */}
        <div>
          <span className="pill">
            <b>NEW</b> Websites, apps and growth under one roof
          </span>

          <h1>
            <span className="ln"><span style={{ "--d": "0.05s" }}>Take your</span></span>
            <span className="ln">
              <span style={{ "--d": "0.18s" }}>
                brand{" "}
                <em>
                  higher
                  <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 8 Q50 2 100 6 T198 4" />
                  </svg>
                </em>
              </span>
            </span>
            <span className="ln"><span style={{ "--d": "0.31s" }}>on every screen.</span></span>
          </h1>

          <p className="lead">
            LiftSky24 designs and builds websites, software and mobile apps, then brings in the traffic and customers with SEO, social media and performance marketing. One team, from first sketch to monthly growth.
          </p>

          <div className="cta">
            <ButtonLink href="/contact" arrow>Start your project</ButtonLink>
            <ButtonLink href="/services" variant="ghost">Explore services</ButtonLink>
          </div>

          <div className="svcs">
            <span>Web</span>
            <span>Software</span>
            <span>Apps</span>
            <span>SEO</span>
            <span>SMM</span>
            <span>Ads</span>
          </div>
        </div>

        {/* ---------- Right: growth chart + floating chips ---------- */}
        <div className="ascent" id="ascent">
          <div className="panel">
            <div className="panel-h">
              <strong>Organic traffic</strong>
              <span className="dots"><i /><i /><i /></span>
            </div>
            <svg className="chart" viewBox="0 0 360 220" role="img" aria-label="Illustrative line chart climbing steadily over twelve months">
              <g>
                <line className="gl" x1="0" x2="360" y1="40" y2="40" />
                <line className="gl" x1="0" x2="360" y1="100" y2="100" />
                <line className="gl" x1="0" x2="360" y1="160" y2="160" />
                <line className="gl" x1="0" x2="360" y1="210" y2="210" />
              </g>
              <path className="ar" d="M6 196 C50 190 70 170 110 160 S170 150 205 112 S290 60 346 22 L346 210 L6 210 Z" />
              <path className="ln" d="M6 196 C50 190 70 170 110 160 S170 150 205 112 S290 60 346 22" />
              <circle className="pt" cx="346" cy="22" r="7" />
              <text x="6" y="218">JAN</text>
              <text x="168" y="218">JUL</text>
              <text x="322" y="218">DEC</text>
            </svg>
            <div className="panel-f">
              <span>Illustrative growth curve</span>
              <span>Month 1 to 12</span>
            </div>
          </div>

          <div className="chip c1"><i>SEO</i><div>Page one<small>target keywords</small></div></div>
          <div className="chip c2"><i>APP</i><div>iOS + Android<small>one codebase</small></div></div>
          <div className="chip c3"><i>ADS</i><div>Qualified leads<small>tracked end to end</small></div></div>
        </div>
      </div>

      <div className="cue" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </section>
  );
}
