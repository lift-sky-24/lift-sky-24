// SEO helpers: metadata builder + JSON-LD (structured data) builders.
import { siteConfig } from "@/data/site";

export const absoluteUrl = (path = "/") => new URL(path, siteConfig.url).toString();

/**
 * Build a Next.js Metadata object for a page.
 * @param {{title?: string, description: string, path?: string, image?: string, type?: "website"|"article", publishedTime?: string, noIndex?: boolean}} opts
 */
export function buildMetadata({ title, description, path = "/", image, type = "website", publishedTime, noIndex = false }) {
  const url = absoluteUrl(path);
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const images = image ? [{ url: image, alt: title || siteConfig.name }] : undefined;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: fullTitle,
      description,
      ...(images ? { images } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, ...(images ? { images } : {}) },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/* ---------- JSON-LD builders ---------- */

export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: absoluteUrl("/icon.svg"),
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: siteConfig.country },
  ...(siteConfig.social.length ? { sameAs: siteConfig.social } : {}),
});

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: "en-IN",
});

export const breadcrumbJsonLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.label,
    item: absoluteUrl(it.href || "/"),
  })),
});

export const faqJsonLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const serviceJsonLd = (service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.lead,
  serviceType: service.name,
  url: absoluteUrl(`/services/${service.slug}`),
  provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  areaServed: "Worldwide",
});

export const articleJsonLd = (post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.excerpt,
  datePublished: post.date,
  dateModified: post.date,
  author: { "@type": "Organization", name: post.author },
  publisher: { "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") } },
  mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  ...(post.image ? { image: absoluteUrl(post.image) } : {}),
});
