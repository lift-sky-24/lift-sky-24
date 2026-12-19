import Link from "next/link";
import Icon, { ArrowUpRight } from "@/components/common/Icon";
import { industries } from "@/data/industries";

export default function IndustriesGrid() {
  return (
    <section className="sec pt-0" id="industries">
      <div className="wrap">
        <div className="svc-head mb-0">
          <div>
            <span className="eyebrow rv">Industries</span>
            <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>We speak your market&apos;s language.</h2>
          </div>
          <p className="lead rv" style={{ "--d": "0.16s" }}>
            Every industry has its own customers and rules. We shape the website, app and campaigns around yours.
          </p>
        </div>
        <div className="ind-grid rv">
          {industries.map((i) => (
            <Link className="ind" href={`/industries#${i.id}`} key={i.id}>
              <ArrowUpRight className="ar" />
              <Icon name={i.icon} size={34} strokeWidth={1.6} className="g" />
              <h3>{i.name}</h3>
              <p>{i.short}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
