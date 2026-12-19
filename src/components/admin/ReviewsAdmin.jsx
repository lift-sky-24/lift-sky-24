"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminShell from "./AdminShell";
import { toast } from "@/lib/toast";

const blank = { id: "", name: "", role: "", text: "", rating: 5, service: "" };

export default function ReviewsAdmin({ initialReviews, storeReady, services }) {
  const router = useRouter();
  const [reviews, setReviews] = useState(initialReviews);
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const reload = async () => {
    const res = await fetch("/api/admin/reviews");
    const data = await res.json();
    if (data.ok) setReviews(data.reviews);
    router.refresh();
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      toast("Review saved");
      setForm(null);
      await reload();
    } catch (err) {
      toast(err.message || "Could not save");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`Delete the review from ${r.name}?`)) return;
    const res = await fetch(`/api/admin/reviews?id=${encodeURIComponent(r.id)}`, { method: "DELETE" });
    const data = await res.json();
    if (!data.ok) { toast(data.error || "Could not delete"); return; }
    toast("Review deleted");
    await reload();
  };

  return (
    <AdminShell active="reviews" storeReady={storeReady}>
      {!form ? (
        <>
          <div className="adm-head">
            <h1>Client reviews <small>({reviews.length})</small></h1>
            <button type="button" className="btn btn-p" onClick={() => setForm({ ...blank })} disabled={!storeReady}>+ Add review</button>
          </div>
          <p className="adm-hint">Reviews appear on the home page and, if you pick a service, on that service page too. Add only real reviews from real clients.</p>
          <ul className="adm-list">
            {reviews.map((r) => (
              <li key={r.id}>
                <div>
                  <b>{r.name}{r.role ? `, ${r.role}` : ""} · {"★".repeat(r.rating)}</b>
                  <small>{r.service ? services.find((s) => s.slug === r.service)?.name : "Shown on home page only"}</small>
                  <p>{r.text}</p>
                </div>
                <div className="adm-act">
                  <button type="button" className="btn btn-g" onClick={() => setForm({ ...r })} disabled={!storeReady}>Edit</button>
                  <button type="button" className="btn btn-g danger" onClick={() => remove(r)} disabled={!storeReady}>Delete</button>
                </div>
              </li>
            ))}
            {reviews.length === 0 && <li className="adm-empty">No reviews yet. The review sections stay hidden on the site until you add one.</li>}
          </ul>
        </>
      ) : (
        <form className="f adm-form" onSubmit={save}>
          <div className="adm-head">
            <h1>{form.id ? "Edit review" : "Add review"}</h1>
            <button type="button" className="btn btn-g" onClick={() => setForm(null)}>Cancel</button>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="r-name">Client name</label>
              <input id="r-name" value={form.name} onChange={(e) => set("name", e.target.value)} required />
            </div>
            <div className="fld">
              <label htmlFor="r-role">Role and company (optional)</label>
              <input id="r-role" value={form.role} onChange={(e) => set("role", e.target.value)} placeholder="Owner, Thakur Marble and Granite" />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="r-text">Review</label>
            <textarea id="r-text" value={form.text} maxLength={700} onChange={(e) => set("text", e.target.value)} required />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="r-rate">Rating</label>
              <select id="r-rate" value={form.rating} onChange={(e) => set("rating", Number(e.target.value))}>
                {[5, 4, 3, 2, 1].map((n) => (<option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>))}
              </select>
            </div>
            <div className="fld">
              <label htmlFor="r-svc">Also show on this service page</label>
              <select id="r-svc" value={form.service} onChange={(e) => set("service", e.target.value)}>
                <option value="">Home page only</option>
                {services.map((s) => (<option key={s.slug} value={s.slug}>{s.name}</option>))}
              </select>
            </div>
          </div>
          <button className="btn btn-p" type="submit" disabled={busy}>{busy ? "Saving..." : "Save review"}</button>
        </form>
      )}
    </AdminShell>
  );
}
