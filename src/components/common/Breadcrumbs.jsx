import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/**
 * items: [{ label, href }] - every item needs an href (used for structured data);
 * the last item is shown as the current page. Emits BreadcrumbList JSON-LD.
 */
export default function Breadcrumbs({ items }) {
  const last = items.length - 1;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        {items.map((it, i) => (
          <span key={it.href} style={{ display: "contents" }}>
            {i > 0 && <i>/</i>}
            {i === last ? <span aria-current="page">{it.label}</span> : <Link href={it.href}>{it.label}</Link>}
          </span>
        ))}
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}
