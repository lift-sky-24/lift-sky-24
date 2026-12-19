import { redirect } from "next/navigation";
import BlogAdmin from "@/components/admin/BlogAdmin";
import { isAdmin } from "@/lib/auth";
import { getPosts } from "@/lib/content";
import { storeReady } from "@/lib/store";
import { blogCategoryOptions } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Admin: Blog", description: "Manage blog posts", path: "/admin/blog", noIndex: true });
export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  if (!(await isAdmin())) redirect("/admin");
  const posts = await getPosts({ fresh: true });
  return <BlogAdmin initialPosts={posts} storeReady={storeReady} categories={blogCategoryOptions} />;
}
