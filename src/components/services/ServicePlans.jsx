import ButtonLink from "@/components/common/ButtonLink";
import Icon, { CheckMark } from "@/components/common/Icon";
import { servicePlans } from "@/data/plans";
import { inr, cn } from "@/lib/utils";

/** 4 pricing plans for one service (data/plans.js). Server component, so every price is in the HTML for Google. */
export default function ServicePlans({ slug }) {
  const plans = servicePlans[slug];
  if (!plans) return null;
  return (
    <div className="pgrid">
      {plans.map((p, i) => (
        <div className={cn("plan rv", p.featured && "feat")} style={{ "--d": `${i * 0.07}s` }} key={p.name}>
          {p.featured && <span className="bdg">Recommended</span>}
          <h3 className="nm" style={{ fontFamily: "var(--font-mono)", fontWeight: 400, letterSpacing: ".14em" }}>{p.name}</h3>
          <div className="pr2">
            {p.unit === "custom" ? "Custom" : (<>₹{inr(p.price)}<small>{p.unit === "per month" ? "per month" : "one-time"}</small></>)}
          </div>
          <p className="t">{p.tagline}</p>
          <ul>
            {p.items.map((x) => (<li key={x}><CheckMark />{x}</li>))}
          </ul>
          <ButtonLink href="/contact" variant={p.featured ? "primary" : "ghost"} arrow>
            {p.unit === "custom" ? "Get a quote" : `Choose ${p.name}`}
          </ButtonLink>
        </div>
      ))}
    </div>
  );
}
