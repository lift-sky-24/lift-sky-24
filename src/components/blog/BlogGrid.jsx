"use client";

import PostCard from "./PostCard";
import { useFilter } from "@/components/common/Filter";

/** Grid of posts filtered by the FilterBar in the hero. */
export default function BlogGrid({ posts }) {
  const { cat, q } = useFilter();
  const term = q.trim().toLowerCase();
  const visible = posts.filter((p) => (cat === "All" || p.category === cat) && (!term || p.title.toLowerCase().includes(term)));
  return (
    <>
      <div className="bgrid" id="bgrid">
        {visible.map((p) => (<PostCard post={p} key={p.slug} />))}
      </div>
      {visible.length === 0 && <p className="empty">No articles match that search yet.</p>}
    </>
  );
}
