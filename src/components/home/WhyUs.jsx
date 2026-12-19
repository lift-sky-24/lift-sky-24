const Tick = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3.5" /></svg>
);

// "Why LiftSky24" bento grid. The checklist and bars animate when scrolled into view.
export default function WhyUs() {
  return (
    <section className="sec" id="why">
      <div className="wrap">
        <span className="eyebrow rv">Why LiftSky24</span>
        <h2 className="h2 rv mt-[18px] max-w-[18ch]" style={{ "--d": "0.08s" }}>Built differently, on purpose.</h2>
        <div className="bento">
          <div className="bt b1 rv zoom">
            <span className="big">24</span>
            <h3>Replies within 24 hours</h3>
            <p>Send an enquiry and a real person answers the same day or the next, with a clear next step.</p>
          </div>
          <div className="bt b2 rv zoom" style={{ "--d": "0.1s" }}>
            <h3>Search-ready from day one</h3>
            <p>Every site ships with the SEO basics done properly.</p>
            <ul className="checks" data-in>
              <li><i><Tick /></i>Mobile-first layouts</li>
              <li><i><Tick /></i>Core Web Vitals checked</li>
              <li><i><Tick /></i>Schema and sitemap set up</li>
              <li><i><Tick /></i>Analytics and tracking live</li>
            </ul>
          </div>
          <div className="bt b3 rv zoom">
            <h3>Code you own</h3>
            <p>You get the source, the accounts and the documentation. No lock-in.</p>
          </div>
          <div className="bt b4 rv zoom" style={{ "--d": "0.1s" }}>
            <h3>Reports that make sense</h3>
            <p>Monthly summaries in plain language, with next steps.</p>
            <div className="bars" data-in aria-hidden="true">
              {[30, 42, 38, 58, 74, 100].map((h) => (<i key={h} style={{ "--h": `${h}%` }} />))}
            </div>
            <div className="cap">Illustrative</div>
          </div>
          <div className="bt b5 rv zoom" style={{ "--d": "0.2s" }}>
            <h3>Support after launch</h3>
            <p>Fixes, updates and improvements continue long after go-live, on a plan that suits you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
