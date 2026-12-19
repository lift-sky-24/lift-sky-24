"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin({ configured }) {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Login failed");
      router.push("/admin/blog");
      router.refresh();
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm wrap">
      <form className="f adm-login" onSubmit={submit}>
        <h2>Admin login</h2>
        {!configured && (
          <p className="adm-warn" role="alert">
            Set <code>ADMIN_PASSWORD</code> in your Vercel environment variables (or <code>.env.local</code>) and redeploy, then log in.
          </p>
        )}
        <div className="fld">
          <label htmlFor="adm-pw">Password</label>
          <input id="adm-pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" required />
        </div>
        {err && <p className="adm-err" role="alert">{err}</p>}
        <button className="btn btn-p" type="submit" disabled={busy || !configured}>{busy ? "Checking..." : "Log in"}</button>
      </form>
    </div>
  );
}
