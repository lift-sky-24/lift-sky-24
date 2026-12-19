"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Paragraph whose words light up one by one while scrolling. highlight: comma separated words to tint orange. */
export default function ScrollWords({ text, highlight = "", className, style }) {
  const ref = useRef(null);
  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const hl = useMemo(() => highlight.split(",").filter(Boolean), [highlight]);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    let tick = false;
    const update = () => {
      tick = false;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.8 - r.top) / (r.height + vh * 0.35), 0, 1);
      setLit(Math.floor(p * words.length * 1.05));
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [words.length]);

  return (
    <p className={cn("reveal-text", className)} style={style} ref={ref}>
      {words.map((w, i) => {
        const key = w.replace(/[^a-z]/gi, "").toLowerCase();
        return (
          <span key={i}>
            <span className={cn("w", hl.includes(key) && "hl", i < lit && "on")}>{w}</span>
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
