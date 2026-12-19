"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky side menu that highlights the section currently in view. items: [{id, label}] */
export default function TocNav({ items, label }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let tick = false;
    const update = () => {
      tick = false;
      let cur = 0;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < 180) cur = i;
      });
      setCurrent(cur);
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <nav className="toc" aria-label={label}>
      {items.map((it, i) => (
        <a key={it.id} href={`#${it.id}`} className={cn(i === current && "on")}>
          {it.label}
        </a>
      ))}
    </nav>
  );
}
