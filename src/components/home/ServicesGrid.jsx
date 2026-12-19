import Link from "next/link";
import Icon, { ArrowUpRight } from "@/components/common/Icon";
import { services } from "@/data/services";

export default function ServicesGrid() {
  return (
    <section className="sec pt-0" id="services">
      <div className="wrap">
        <div className="svc-head">
          <div>
            <span className="eyebrow rv">What we do</span>
            <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>
              Everything your business<br />needs to take off.
            </h2>
          </div>
          <p className="lead rv" style={{ "--d": "0.16s" }}>
            Pick one service or combine them. Our web, software and marketing teams work together, so nothing gets lost between design, code and campaigns.
          </p>
        </div>
        <div className="svc-grid">
          {services.map((s, i) => (
            <Link className="card spot rv" style={{ "--d": `${(i % 3) * 0.08}s` }} href={`/services/${s.slug}`} key={s.slug}>
              <span className="ic"><Icon name={s.icon} size={26} strokeWidth={1.7} /></span>
              <h3>{s.name}</h3>
              <p>{s.cardText}</p>
              <div className="tags">
                {s.tags.map((t) => (<span key={t}>{t}</span>))}
              </div>
              <span className="more">Explore <ArrowUpRight /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
