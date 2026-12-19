"use client";

import { useState } from "react";

/** Accordion. All answers stay in the HTML (good for SEO); only the visual open state is client-side. */
export default function Faq({ items, firstOpen = true }) {
  const [open, setOpen] = useState(() => (firstOpen ? new Set([0]) : new Set()));
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <div className="acc">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div className="ai rv" data-open={isOpen ? "true" : "false"} style={{ "--d": `${(i * 0.06).toFixed(2)}s` }} key={item.q}>
            <button className="aq" type="button" aria-expanded={isOpen} onClick={() => toggle(i)}>
              {item.q}
              <i />
            </button>
            <div className="ap">
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
