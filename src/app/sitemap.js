import { absoluteUrl } from "@/lib/seo";
import { services } from "@/data/services";
import { projects } from "@/data/portfolio";
import { getPosts } from "@/lib/content";

/** Generated automatically from the data files: new services and posts appear here on the next build. */
export default async function sitemap() {
  const posts = await getPosts();
  const now = new Date();
  const pages = [
    ["/", 1],
    ["/about", 0.8],
    ["/services", 0.9],
    ["/industries", 0.7],
    ["/pricing", 0.8],
    ["/blog", 0.8],
    ["/contact", 0.9],
  ].concat(projects.length ? [["/portfolio", 0.7]] : []).map(([path, priority]) => ({ url: absoluteUrl(path), lastModified: now, changeFrequency: "monthly", priority }));

  const servicePages = services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), lastModified: now, changeFrequency: "monthly", priority: 0.9 }));
  const postPages = posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: new Date(p.date), changeFrequency: "yearly", priority: 0.6 }));
  const legal = ["/privacy-policy", "/terms-and-conditions", "/refund-policy"].map((path) => ({ url: absoluteUrl(path), lastModified: new Date("2026-12-08"), changeFrequency: "yearly", priority: 0.3 }));

  return [...pages, ...servicePages, ...postPages, ...legal];
}
