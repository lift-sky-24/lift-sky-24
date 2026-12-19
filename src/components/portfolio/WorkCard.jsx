import SiteImage from "@/components/common/SiteImage";
import { ArrowRight } from "@/components/common/Icon";

/** Project card. Shows the screenshot and links to the live site when project.url is set. */
export default function WorkCard({ project, delay = 0, reveal = true }) {
  const inner = (
    <>
      <div className="tilt">
        <div className="shot relative p-0">
          {project.image ? (
            <SiteImage src={project.image} alt={project.imageAlt || project.title} fill className="rounded-[20px] object-cover" />
          ) : (
            <div className="shot-ph" aria-hidden="true">{project.title}</div>
          )}
        </div>
      </div>
      <div className="meta">
        <div>
          <div className="k">{project.label}</div>
          <h3>{project.title}</h3>
          {project.summary && <p className="ws">{project.summary}</p>}
        </div>
        <span className="go"><ArrowRight /></span>
      </div>
    </>
  );
  const cls = reveal ? "work rv" : "work";
  const style = { "--d": `${delay}s` };
  return project.url ? (
    <a className={cls} style={style} href={project.url} target="_blank" rel="noopener">{inner}</a>
  ) : (
    <div className={cls} style={style}>{inner}</div>
  );
}
