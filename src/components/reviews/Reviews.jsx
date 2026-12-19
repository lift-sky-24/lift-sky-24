import SectionHead from "@/components/common/SectionHead";
import ButtonLink from "@/components/common/ButtonLink";
import { getReviews } from "@/lib/content";

/**
 * Client reviews. Managed from /admin/reviews.
 * serviceSlug: only reviews tagged for that service (service pages). Without it, all reviews (home, about).
 * Renders nothing when there are no reviews (unless showEmpty is set, which shows an honest placeholder).
 */
export default async function Reviews({ serviceSlug, limit = 6, title = "Words from our clients.", showEmpty = false }) {
  const all = await getReviews();
  const list = (serviceSlug ? all.filter((r) => r.service === serviceSlug) : all).slice(0, limit);
  if (!list.length && !showEmpty) return null;
  if (!list.length) {
    // Honest placeholder: no fake testimonials. Disappears as soon as a real review is added in /admin/reviews.
    return (
      <section className="sec pt-0" id="reviews">
        <div className="wrap">
          <SectionHead eyebrow="Client reviews" title={title} />
          <div className="rvw rv mt-12">
            <blockquote>Our first client reviews will appear here. We only publish genuine feedback from real clients, never made-up quotes.</blockquote>
            <div><ButtonLink href="/contact" variant="ghost" arrow>Start your project</ButtonLink></div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="sec pt-0" id="reviews">
      <div className="wrap">
        <SectionHead eyebrow="Client reviews" title={title} />
        <div className="rvw-grid">
          {list.map((r, i) => (
            <figure className="rvw rv" style={{ "--d": `${(i % 3) * 0.08}s` }} key={r.id}>
              <div className="stars" role="img" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
              <blockquote>“{r.text}”</blockquote>
              <figcaption><b>{r.name}</b>{r.role && <span>{r.role}</span>}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
