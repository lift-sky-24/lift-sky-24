import ButtonLink from "@/components/common/ButtonLink";
import WorkCard from "@/components/portfolio/WorkCard";
import { projects } from "@/data/portfolio";

/** Home page "Our work". Hidden until real projects are added in data/portfolio.js. */
export default function WorkPreview() {
  if (!projects.length) return null;
  const featured = projects.slice(0, 3);
  return (
    <section className="sec pt-0" id="work">
      <div className="wrap">
        <div className="svc-head mb-0">
          <div>
            <span className="eyebrow rv">Our work</span>
            <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>Websites we have built.</h2>
          </div>
          <ButtonLink href="/portfolio" variant="ghost" className="rv">View all projects</ButtonLink>
        </div>
        <div className="work-grid">
          {featured.map((p, i) => (
            <WorkCard project={p} delay={i * 0.1} key={p.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
