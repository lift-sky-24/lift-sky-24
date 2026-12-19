import ButtonLink from "@/components/common/ButtonLink";
import PostCard from "@/components/blog/PostCard";
import { getPosts } from "@/lib/content";

/** Home page: the 3 newest articles (managed from /admin/blog). */
export default async function BlogPreview() {
  const latest = (await getPosts()).slice(0, 3);
  if (!latest.length) return null;
  return (
    <section className="sec pt-0" id="blog">
      <div className="wrap">
        <div className="svc-head mb-0">
          <div>
            <span className="eyebrow rv">Blog</span>
            <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>Ideas to help you climb.</h2>
          </div>
          <ButtonLink href="/blog" variant="ghost" className="rv">Read the blog</ButtonLink>
        </div>
        <div className="blog-grid">
          {latest.map((p, i) => (
            <PostCard post={p} variant="compact" delay={i * 0.1} key={p.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
