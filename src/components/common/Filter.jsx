"use client";

// Category chips + search box that filter a grid (used on /blog and /portfolio).
// <FilterProvider> wraps the page, <FilterBar> sits in the hero, the grid calls useFilter().
import { createContext, useContext, useState } from "react";
import Icon from "./Icon";
import { cn } from "@/lib/utils";

const FilterContext = createContext({ cat: "All", setCat: () => {}, q: "", setQ: () => {} });

/**
 * Shares the active category / search text between a filter bar (rendered inside the page hero)
 * and the grid below it. Wrap the whole page body with it; children can stay server components.
 */
export function FilterProvider({ children }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  return <FilterContext.Provider value={{ cat, setCat, q, setQ }}>{children}</FilterContext.Provider>;
}

export const useFilter = () => useContext(FilterContext);

/** Category chips (+ optional search box). Lives in the page hero. */
export function FilterBar({ categories, search = false, searchId = "filter-search", searchLabel = "Search" }) {
  const { cat, setCat, q, setQ } = useFilter();
  return (
    <div className="fbar">
      <div className="fchips" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button type="button" key={c} className={cn(cat === c && "on")} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      {search && (
        <label className="srch" htmlFor={searchId}>
          <Icon name="search" size={16} />
          <input id={searchId} type="search" placeholder={searchLabel} aria-label={searchLabel} value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      )}
    </div>
  );
}
