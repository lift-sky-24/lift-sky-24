"use client";

import WorkCard from "./WorkCard";
import { useFilter } from "@/components/common/Filter";

export default function PortfolioGrid({ projects }) {
  const { cat } = useFilter();
  const visible = projects.filter((p) => cat === "All" || p.service === cat);
  return (
    <>
      <div className="pgrid2" id="pgrid">
        {visible.map((p) => (<WorkCard project={p} reveal={false} key={p.title} />))}
      </div>
      {visible.length === 0 && <p className="empty">No projects in this category yet.</p>}
    </>
  );
}
