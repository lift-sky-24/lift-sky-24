import Link from "next/link";
import { siteConfig } from "@/data/site";

/** Brand mark (inline SVG so it follows the light/dark theme) + wordmark. */
export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 92 92" role="img" aria-label={`${siteConfig.name} logo mark`} className={className}>
      <path d="M30 6 Q36 2 42 5 L80 26 Q85 29 84 35 L80 52 L38 30 Z" fill="#FF7300" />
      <path d="M26 30 Q31 22 40 22 L38 34 L30 38 Z" fill="#B84700" />
      <path d="M6 30 L24 19 L14 78 Q12 82 7 79 L3 74 Z" fill="var(--mark)" />
      <path d="M38 36 L80 58 Q84 60 83 65 L81 78 L46 58 Z" fill="var(--mark)" />
      <path d="M14 66 L38 58 L50 66 L18 80 Z" fill="var(--mark2)" />
      <path d="M44 74 L64 64 L80 72 L76 84 L64 90 L40 90 Z" fill="var(--mark2)" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link className="logo" href="/" aria-label={`${siteConfig.name} home`}>
      <LogoMark />
      <span className="wm">
        LiftSky<em>24</em>
      </span>
    </Link>
  );
}
