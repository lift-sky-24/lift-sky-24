import { redirect } from "next/navigation";
import AdminLogin from "@/components/admin/AdminLogin";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Admin", description: "Admin login", path: "/admin", noIndex: true });
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (await isAdmin()) redirect("/admin/blog");
  return <AdminLogin configured={adminConfigured()} />;
}
