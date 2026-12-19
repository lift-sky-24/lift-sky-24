import PageHero from "@/components/common/PageHero";
import CtaBand from "@/components/common/CtaBand";
import BlogGrid from "@/components/blog/BlogGrid";
import { FilterProvider, FilterBar } from "@/components/common/Filter";
import { getPosts } from "@/lib/content";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const description = "Practical advice on web development, mobile apps, SEO and digital marketing, written for business owners.";
export const metadata = buildMetadata({ title: "Blog", description, path: "/blog" });

export default async function BlogPage() {
  const posts = await getPosts();
  const used = new Set(posts.map((p) => p.category));
  const blogCategories = ["All", ...services.map((s) => s.name).filter((n) => used.has(n)), ...[...used].filter((c) => !services.some((s) => s.name === c))];
  return (
    <FilterProvider>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]}
        lines={["Ideas to help", <>you <em>climb.</em></>]}
        lead="Practical advice on websites, apps, SEO and marketing, written for business owners and not for engineers."
        extra={<FilterBar categories={blogCategories} search searchId="blog-search" searchLabel="Search articles" />}
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <div className="wrap">
          <BlogGrid posts={posts} />
        </div>
      </section>
      <CtaBand title={<>Want help <em>applying this?</em></>} text="Our team turns good ideas into live websites, apps and campaigns." />
    </FilterProvider>
  );
}
