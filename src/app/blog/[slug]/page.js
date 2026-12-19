import { Fragment } from "react";
import { notFound } from "next/navigation";
import PageHero from "@/components/common/PageHero";
import SectionHead from "@/components/common/SectionHead";
import CtaBand from "@/components/common/CtaBand";
import JsonLd from "@/components/common/JsonLd";
import ButtonLink from "@/components/common/ButtonLink";
import CopyButton from "@/components/common/CopyButton";
import TocNav from "@/components/common/TocNav";
import Icon from "@/components/common/Icon";
import PostCard from "@/components/blog/PostCard";
import { getPost, getPosts, getRelatedPosts } from "@/lib/content";
import { services } from "@/data/services";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

// New articles added from /admin work without a rebuild (dynamicParams stays on).
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  return buildMetadata({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}`, type: "article", publishedTime: p.date, image: p.image || undefined });
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const related = await getRelatedPosts(post.slug, 3);
  const svc = services.find((s) => s.name === post.category);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.category, href: svc ? `/services/${svc.slug}` : "/blog" }]}
        lines={[post.title]}
        lead={post.excerpt}
        extra={
          <div className="meta2">
            <span>By the {post.author}</span>
            <span><time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time></span>
            <span>{post.readTime}</span>
            <span>{post.category}</span>
          </div>
        }
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <div className="wrap doc">
          <TocNav items={post.sections.map((s, i) => ({ id: `s${i + 1}`, label: s.heading }))} label="In this article" />
          <article className="prose">
            <p>{post.intro}</p>
            {post.sections.map((s, i) => (
              <Fragment key={s.heading}>
                <h2 id={`s${i + 1}`}>{s.heading}</h2>
                {s.paragraphs.map((p) => (<p key={p}>{p}</p>))}
              </Fragment>
            ))}
            <div className="call">Want this done for your business? Tell us the goal and we will suggest the shortest route.</div>
            <ButtonLink href="/contact" arrow>Talk to our team</ButtonLink>
            {svc && <p className="mt-6">Learn more about our <a href={`/services/${svc.slug}`}>{svc.name} service</a>.</p>}
            <br />
            <CopyButton className="cp" text="url" label="Link copied">
              <Icon name="copy" size={16} /> Copy link
            </CopyButton>
          </article>
        </div>
      </section>
      <section className="sec pt-0">
        <div className="wrap">
          <SectionHead eyebrow="Keep reading" title="More from the blog." />
          <div className="blog-grid mt-10">
            {related.map((p, i) => (<PostCard post={p} variant="compact" delay={i * 0.08} key={p.slug} />))}
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={articleJsonLd(post)} />
    </>
  );
}
