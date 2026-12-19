import { redirect } from "next/navigation";
import ReviewsAdmin from "@/components/admin/ReviewsAdmin";
import { isAdmin } from "@/lib/auth";
import { getReviews } from "@/lib/content";
import { storeReady } from "@/lib/store";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Admin: Reviews", description: "Manage client reviews", path: "/admin/reviews", noIndex: true });
export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  if (!(await isAdmin())) redirect("/admin");
  const reviews = await getReviews({ fresh: true });
  return <ReviewsAdmin initialReviews={reviews} storeReady={storeReady} services={services.map((s) => ({ slug: s.slug, name: s.name }))} />;
}
