import Link from "next/link";
import Logo from "@/components/common/Logo";
import { siteConfig, footerQuickLinks, footerServiceLinks, legalLinks } from "@/data/site";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Logo />
            <p className="about-t">{siteConfig.tagline}</p>
          </div>
          <nav aria-label="Quick links">
            <h4>Quick links</h4>
            <ul>
              {footerQuickLinks.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services">
            <h4>Services</h4>
            <ul>
              {footerServiceLinks.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h4>Contact</h4>
            <ul className="cd">
              <li><span>{siteConfig.email}</span></li>
              <li><span>{siteConfig.phone}</span></li>
              <li><span>{siteConfig.address}</span></li>
              <li>{siteConfig.hours}</li>
            </ul>
          </div>
        </div>
        <div className="giant" aria-hidden="true">
          LiftSky<b>24</b>
        </div>
      </div>
      <div className="fbot">
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", width: "100%" }}>
          <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <nav aria-label="Legal">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
