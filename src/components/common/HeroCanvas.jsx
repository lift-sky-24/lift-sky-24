"use client";

import { useEffect, useRef } from "react";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Rising shards (taken from the logo mark) drawn on a canvas behind the hero. Pauses off-screen, respects reduced motion. */
export default function HeroCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const host = cv.parentElement;
    const cx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let W = 0, H = 0, shards = [], mx = 0, my = 0, running = true, raf = 0;
    const cols = {};

    const readCols = () => {
      const s = getComputedStyle(root);
      cols.a = s.getPropertyValue("--accent").trim();
      cols.m = s.getPropertyValue("--mark2").trim();
    };
    const newShard = (init) => {
      const s = 14 + Math.random() * 58;
      return { x: Math.random() * W, y: init ? Math.random() * H : H + s * 2, s, v: 0.12 + Math.random() * 0.4, z: 0.3 + Math.random() * 1.1, o: Math.random() < 0.34, a: 0.05 + Math.random() * 0.16 };
    };
    const size = () => {
      const r = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(clamp(W / 46, 14, 34));
      shards = Array.from({ length: n }, () => newShard(true));
    };
    const draw = () => {
      cx.clearRect(0, 0, W, H);
      for (const s of shards) {
        const px = s.x + mx * s.z * 26;
        const py = s.y + my * s.z * 14;
        cx.save();
        cx.translate(px, py);
        cx.globalAlpha = s.o ? s.a * 1.7 : s.a * 2.4;
        cx.fillStyle = s.o ? cols.a : cols.m;
        cx.beginPath();
        cx.moveTo(0, 0);
        cx.lineTo(s.s * 0.9, -s.s * 0.34);
        cx.lineTo(s.s * 0.75, s.s * 0.46);
        cx.lineTo(-s.s * 0.15, s.s * 0.4);
        cx.closePath();
        cx.fill();
        cx.restore();
        if (!reduce) {
          s.y -= s.v * s.z;
          if (s.y < -s.s * 2) Object.assign(s, newShard(false));
        }
      }
      cx.globalAlpha = 1;
    };
    const loop = () => {
      if (running) draw();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      const r = cv.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
    };
    const onResize = () => { size(); draw(); };

    readCols(); size(); draw();
    if (!reduce) raf = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    host.addEventListener("pointermove", onMove);

    const io = new IntersectionObserver((es) => { running = es[0].isIntersecting; });
    io.observe(host);
    // Repaint when the theme changes (next-themes flips data-theme / class on <html>)
    const mo = new MutationObserver(() => { readCols(); draw(); });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme", "class"] });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      host.removeEventListener("pointermove", onMove);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return <canvas id="cv" ref={ref} aria-hidden="true" />;
}
