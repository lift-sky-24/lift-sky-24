import SectionHead from "@/components/common/SectionHead";
import WorkCard from "./WorkCard";
import { getProjectsForService } from "@/data/portfolio";

/** "Our work" block on a service page. Renders nothing until that service has a real project. */
export default function ServiceWork({ slug, serviceName }) {
  const list = getProjectsForService(slug);
  if (!list.length) return null;
  return (
    <section className="sec pt-0">
      <div className="wrap">
        <SectionHead eyebrow="Our work" title={`${serviceName} projects.`} />
        <div className="work-grid">
          {list.map((p, i) => (<WorkCard project={p} delay={i * 0.1} key={p.title} />))}
        </div>
      </div>
    </section>
  );
}
