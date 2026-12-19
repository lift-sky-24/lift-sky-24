"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Vertical timeline whose line fills and steps light up as you scroll. steps: [{dot, label, title, text}] */
export default function ProcessSteps({ steps }) {
  const wrapRef = useRef(null);
  const fillRef = useRef(null);
  const stepRefs = useRef([]);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    let tick = false;
    const update = () => {
      tick = false;
      const wrap = wrapRef.current;
      if (!wrap) return;
      const line = window.innerHeight * 0.55;
      const r = wrap.getBoundingClientRect();
      if (fillRef.current) fillRef.current.style.height = `${clamp(line - r.top - 24, 0, Math.max(0, r.height - 48))}px`;
      let n = 0;
      stepRefs.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top + 30 < line) n = i + 1; });
      setLit(n);
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <ol className="steps" ref={wrapRef} style={{ listStyle: "none", margin: 0, padding: 0 }}>
      <li className="fill" ref={fillRef} aria-hidden="true" />
      {steps.map((s, i) => (
        <li className={cn("step", i < lit && "on")} key={s.title} ref={(el) => (stepRefs.current[i] = el)}>
          <span className="dot">{s.dot}</span>
          <div>
            <div className="t">{s.label}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
