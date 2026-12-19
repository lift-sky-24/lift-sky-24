import Link from "next/link";
import Icon from "@/components/common/Icon";
import SiteImage from "@/components/common/SiteImage";
import { cn } from "@/lib/utils";

/**
 * variant "compact": home page + related posts.
 * variant "cover": blog index grid (cover art / image, excerpt).
 */
export default function PostCard({ post, variant = "cover", delay = 0 }) {
  const href = `/blog/${post.slug}`;
  if (variant === "compact") {
    return (
      <Link className="post rv" style={{ "--d": `${delay}s` }} href={href}>
        <span className="cat">{post.category}</span>
        <h3>{post.title}</h3>
        <span className="rt">{post.readTime}</span>
      </Link>
    );
  }
  return (
    <Link className={cn("post")} href={href}>
      <div className="cover">
        {post.image ? (
          <SiteImage src={post.image} alt={post.imageAlt} fill className="object-cover" />
        ) : (
          <Icon name={post.icon} size={64} strokeWidth={1.4} />
        )}
      </div>
      <span className="cat">{post.category}</span>
      <h3>{post.title}</h3>
      <p className="ex">{post.excerpt}</p>
      <span className="rt">{post.readTime}</span>
    </Link>
  );
}
