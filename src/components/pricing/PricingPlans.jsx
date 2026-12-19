"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckMark } from "@/components/common/Icon";
import ButtonLink from "@/components/common/ButtonLink";
import Icon from "@/components/common/Icon";
import { inr, cn } from "@/lib/utils";

/** Counts a price up from 0 (only when `animate` is on, so the first render matches the server HTML). */
function Amount({ value, animate }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(value); return; }
    let raf = 0;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 900);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, animate]);
  return <span className="amt">{inr(shown)}</span>;
}

function PlanCard({ plan, animate }) {
  const suffix = plan.unit === "one-time" ? "one-time" : plan.unit === "per month" ? "per month" : "";
  const showFrom = plan.unit === "from";
  return (
    <div className={cn("plan", plan.featured && "feat")}>
      {plan.featured && <span className="bdg">Recommended</span>}
      <h3 className="nm" style={{ fontFamily: "var(--font-mono)", fontWeight: 400, letterSpacing: ".14em" }}>{plan.name}</h3>
      {plan.unit === "custom" ? (
        <div className="pr2">Custom</div>
      ) : (
        <div className="pr2">
          {showFrom && <small style={{ margin: "0 6px 0 0" }}>from</small>}₹<Amount value={plan.price} animate={animate} />
          {suffix && <small>{suffix}</small>}
        </div>
      )}
      <p className="t">{plan.tagline}</p>
      <ul>
        {plan.items.map((x) => (
          <li key={x}>
            <CheckMark />
            {x}
          </li>
        ))}
      </ul>
      <ButtonLink href="/contact" variant={plan.featured ? "primary" : "ghost"} arrow>
        Choose {plan.name}
      </ButtonLink>
    </div>
  );
}

export default function PricingPlans({ tabs, plans, included }) {
  const [tab, setTab] = useState(tabs[0].key);
  const [animate, setAnimate] = useState(false);
  return (
    <>
      <div className="ptabs rv" role="tablist" aria-label="Pricing category">
        {tabs.map((t) => (
          <button type="button" role="tab" key={t.key} aria-selected={tab === t.key} className={cn(tab === t.key && "on")} onClick={() => { setTab(t.key); setAnimate(true); }}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="pgroup" role="tabpanel" key={tab}>
        <div className="pgrid">
          {plans[tab].map((p) => (<PlanCard plan={p} animate={animate} key={p.name} />))}
        </div>
      </div>
      <p className="pnote">
        <Icon name="bolt" size={18} />
        <span>Prices are indicative starting points in Indian rupees and exclude GST and third-party costs such as domains, hosting and ad spend. Your final quote depends on scope.</span>
      </p>
      <div className="incl rv">
        {included.map((x) => (
          <div key={x.title}>
            {x.title}
            <small>{x.text}</small>
          </div>
        ))}
      </div>
    </>
  );
}
