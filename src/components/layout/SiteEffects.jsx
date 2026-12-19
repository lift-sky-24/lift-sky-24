"use client";

// Site-wide effects, all in one file. They are rendered once from app/layout.js:
//   ScrollProgress  - top progress bar + the altitude gauge (0 to 24,000 ft)
//   PageTransition  - orange curtain between pages
//   PageEffects     - reveal on scroll, spotlight, magnetic buttons, 3D tilt
//   Toaster         - small message popup, trigger with: import { toast } from "@/lib/toast"
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { TOAST_EVENT } from "@/lib/toast";
import { cn } from "@/lib/utils";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Top progress bar + the fixed "altitude gauge" that climbs from 0 to 24,000 ft as you scroll. */
function ScrollProgress() {
  const bar = useRef(null);
  const gauge = useRef(null);
  const marker = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    let tick = false;
    const update = () => {
      tick = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = clamp(window.scrollY / max, 0, 1);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (gauge.current && marker.current) marker.current.style.transform = `translateY(${-p * gauge.current.offsetHeight}px)`;
      if (label.current) label.current.textContent = `${Math.round(p * 24000).toLocaleString("en-US")} ft`;
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <aside className="gauge" ref={gauge} aria-hidden="true">
        <span className="top">24,000 ft</span>
        <span className="bot">0 ft</span>
        <div className="rail" />
        <div className="mk" ref={marker}>
          <i />
          <b ref={label}>0 ft</b>
        </div>
      </aside>
    </>
  );
}

/**
 * The orange "lift" curtain between pages.
 * - Clicking an internal link slides the curtain up, then navigates with the Next router.
 * - When the new page is ready the curtain lifts away.
 * Skipped for reduced-motion users, modified clicks, new tabs and same-page hash links.
 */
function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const ref = useRef(null);
  const first = useRef(true);

  // play the "lift away" animation after every route change (not on the first load, CSS already does that)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (first.current) { first.current = false; return; }
    el.classList.remove("go");
    el.classList.remove("ld");
    void el.offsetWidth;
    el.classList.add("ld");
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers = [];
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      let url;
      try { url = new URL(a.href, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return; // same page / hash link
      e.preventDefault();
      el.classList.remove("ld");
      void el.offsetWidth;
      el.classList.add("go");
      timers.push(setTimeout(() => router.push(url.pathname + url.search + url.hash), 520));
      timers.push(setTimeout(() => el.classList.remove("go"), 3000)); // failsafe
    };
    // capture phase so we run before next/link's own handler
    document.addEventListener("click", onClick, true);
    return () => { document.removeEventListener("click", onClick, true); timers.forEach(clearTimeout); };
  }, [router]);

  return (
    <div className="curtain ld" ref={ref} aria-hidden="true">
      <span>LiftSky24</span>
    </div>
  );
}

/**
 * Global scroll + pointer effects for plain markup:
 *  - .rv       reveal on scroll        - [data-in]  start in-view animations
 *  - .spot     cursor spotlight        - .mag       magnetic buttons
 *  - .work     3D tilt cards
 * Re-runs on every route change. Content is visible without JS and for reduced-motion users.
 */
function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rvs = [...document.querySelectorAll(".rv")];
    const ins = [...document.querySelectorAll("[data-in]")];

    if (reduce || !("IntersectionObserver" in window)) {
      rvs.concat(ins).forEach((el) => el.classList.add("in"));
      return;
    }

    // anything already on screen is shown straight away (no flash), the rest reveals on scroll
    const vh = window.innerHeight;
    rvs.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0) el.classList.add("in");
    });
    root.classList.add("anim");

    const show = (threshold, rootMargin) =>
      new IntersectionObserver(
        (es, obs) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } }),
        { threshold, rootMargin }
      );
    const io = show(0.12, "0px 0px -6% 0px");
    const io2 = show(0.5, "0px");
    rvs.filter((el) => !el.classList.contains("in")).forEach((el) => io.observe(el));
    ins.forEach((el) => io2.observe(el));

    // pointer effects through delegation (also works for content rendered later by client components)
    const canHover = window.matchMedia("(hover: hover)").matches;
    let magEl = null;
    let tiltEl = null;
    const onMove = (e) => {
      const spot = e.target.closest?.(".spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (!canHover) return;
      const mag = e.target.closest?.(".mag");
      if (mag !== magEl) { if (magEl) magEl.style.transform = ""; magEl = mag; }
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      }
      const work = e.target.closest?.(".work");
      if (work !== tiltEl) { if (tiltEl) tiltEl.querySelector(".tilt")?.style.setProperty("transform", ""); tiltEl = work; }
      if (work) {
        const t = work.querySelector(".tilt");
        if (t) {
          const r = work.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          t.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
        }
      }
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      io2.disconnect();
      document.removeEventListener("pointermove", onMove);
    };
  }, [pathname]);

  return null;
}

/** Global toast. Trigger from anywhere with: import { toast } from "@/lib/toast"; toast("Message") */
function Toaster() {
  const [message, setMessage] = useState("");
  const [on, setOn] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      setMessage(e.detail);
      setOn(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setOn(false), 2600);
    };
    window.addEventListener(TOAST_EVENT, handler);
    return () => { window.removeEventListener(TOAST_EVENT, handler); clearTimeout(timer.current); };
  }, []);

  return (
    <div className={cn("toast", on && "on")} role="status" aria-live="polite">
      {message}
    </div>
  );
}

export default function SiteEffects() {
  return (
    <>
      <ScrollProgress />
      <PageTransition />
      <PageEffects />
      <Toaster />
    </>
  );
}
