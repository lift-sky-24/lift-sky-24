"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/common/Logo";
import ButtonLink from "@/components/common/ButtonLink";
import Icon, { ArrowRight, Chevron } from "@/components/common/Icon";
import { useTheme } from "next-themes";
import { mainNav } from "@/data/site";
import { cn } from "@/lib/utils";

/** Light / dark switch. next-themes remembers the choice, so it stays the same on every page. */
function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const next = resolvedTheme === "dark" ? "light" : "dark";
  return (
    <button className="icon-btn" type="button" aria-label={`Switch to ${next} theme`} onClick={() => setTheme(next)} suppressHydrationWarning>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}

const isActive = (pathname, href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export default function Header() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const svcRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menus whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const onClick = (e) => { if (svcRef.current && !svcRef.current.contains(e.target)) setSvcOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") { setSvcOpen(false); setMenuOpen(false); } };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <header className={cn("hdr", stuck && "stuck")} id="hdr">
      <div className="wrap">
        <Logo />
        <ul className={cn("nav", menuOpen && "on")} id="nav">
          {mainNav.map((item) =>
            item.children ? (
              <li key={item.href} ref={svcRef} className={cn(svcOpen && "open")}>
                <button type="button" aria-expanded={svcOpen} aria-haspopup="true" aria-current={isActive(pathname, item.href) ? "page" : undefined} onClick={() => setSvcOpen((o) => !o)}>
                  {item.label} <Chevron />
                </button>
                <div className="mega">
                  <div className="mega-in">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href}>
                        <span className="ic"><Icon name={c.icon} /></span>
                        <div>
                          <strong>{c.label}</strong>
                          <span className="d">{c.text}</span>
                        </div>
                      </Link>
                    ))}
                    <Link className="all" href={item.href}>
                      View all services <ArrowRight />
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
        <div className="hdr-r">
          <ThemeToggle />
          <ButtonLink href="/contact" arrow>
            Get a free quote
          </ButtonLink>
          <button className="icon-btn burger" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
