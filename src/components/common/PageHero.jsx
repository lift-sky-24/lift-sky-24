import Breadcrumbs from "./Breadcrumbs";
import HeroCanvas from "./HeroCanvas";
import { cn } from "@/lib/utils";

/**
 * Hero used by every inner page.
 * lines: array of strings or JSX (each line animates in). stage: optional visual shown on the right.
 * The <h1> is rendered here, so pages must not add another one.
 */
export default function PageHero({ crumbs, lines, lead, extra, stage }) {
  return (
    <section className={cn("phero", stage && "split")}>
      <HeroCanvas />
      <div className="wrap">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1>
            {lines.map((line, i) => (
              <span className="ln" key={i}>
                <span style={{ "--d": `${(0.05 + i * 0.13).toFixed(2)}s` }}>{line}</span>
              </span>
            ))}
          </h1>
          <p className="lead">{lead}</p>
          {extra}
        </div>
        {stage && <div className="stage">{stage}</div>}
      </div>
    </section>
  );
}
