"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

/** Top bar of the admin area: links + logout + a setup banner when the database is not connected. */
export default function AdminShell({ active, storeReady, children }) {
  const router = useRouter();
  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  };
  return (
    <div className="adm wrap">
      <div className="adm-top">
        <nav aria-label="Admin">
          <Link href="/admin/blog" className={active === "blog" ? "on" : ""}>Blog posts</Link>
          <Link href="/admin/reviews" className={active === "reviews" ? "on" : ""}>Client reviews</Link>
        </nav>
        <button type="button" className="btn btn-g" onClick={logout}>Log out</button>
      </div>
      {!storeReady && (
        <div className="adm-warn" role="alert">
          <b>Database is not connected yet, so saving is switched off.</b>
          <ol>
            <li>In Vercel open your project, go to <b>Storage</b>, and add <b>Upstash Redis</b> (free plan is enough).</li>
            <li>Make sure it is connected to this project. It adds the variables <code>KV_REST_API_URL</code> and <code>KV_REST_API_TOKEN</code> automatically.</li>
            <li>Redeploy the project once. Then come back here.</li>
          </ol>
        </div>
      )}
      {children}
    </div>
  );
}
