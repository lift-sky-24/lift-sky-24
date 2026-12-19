"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminShell from "./AdminShell";
import { toast } from "@/lib/toast";

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
const today = () => new Date().toISOString().slice(0, 10);
const toBody = (sections) => sections.map((s) => `## ${s.heading}\n\n${s.paragraphs.join("\n\n")}`).join("\n\n");

const empty = (categories) => ({ originalSlug: "", title: "", slug: "", category: categories[0], date: today(), author: "LiftSky24 Team", excerpt: "", intro: "", image: "", imageAlt: "", body: "" });

export default function BlogAdmin({ initialPosts, storeReady, categories }) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [form, setForm] = useState(null); // null = list view
  const [slugTouched, setSlugTouched] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const startNew = () => { setSlugTouched(false); setForm(empty(categories)); };
  const startEdit = (p) => {
    setSlugTouched(true);
    setForm({ originalSlug: p.slug, title: p.title, slug: p.slug, category: p.category, date: p.date, author: p.author, excerpt: p.excerpt, intro: p.intro, image: p.image || "", imageAlt: p.imageAlt || "", body: toBody(p.sections) });
  };

  const reload = async () => {
    const res = await fetch("/api/admin/posts");
    const data = await res.json();
    if (data.ok) setPosts(data.posts);
    router.refresh();
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/posts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      toast("Article saved. It is live on the site in about a minute");
      setForm(null);
      await reload();
    } catch (err) {
      toast(err.message || "Could not save");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/posts?slug=${encodeURIComponent(p.slug)}`, { method: "DELETE" });
    const data = await res.json();
    if (!data.ok) { toast(data.error || "Could not delete"); return; }
    toast("Article deleted");
    await reload();
  };

  return (
    <AdminShell active="blog" storeReady={storeReady}>
      {!form ? (
        <>
          <div className="adm-head">
            <h1>Blog posts <small>({posts.length})</small></h1>
            <button type="button" className="btn btn-p" onClick={startNew} disabled={!storeReady}>+ New article</button>
          </div>
          <ul className="adm-list">
            {posts.map((p) => (
              <li key={p.slug}>
                <div>
                  <b>{p.title}</b>
                  <small>{p.category} · {p.date} · <a href={`/blog/${p.slug}`} target="_blank" rel="noopener">/blog/{p.slug}</a></small>
                </div>
                <div className="adm-act">
                  <button type="button" className="btn btn-g" onClick={() => startEdit(p)} disabled={!storeReady}>Edit</button>
                  <button type="button" className="btn btn-g danger" onClick={() => remove(p)} disabled={!storeReady}>Delete</button>
                </div>
              </li>
            ))}
            {posts.length === 0 && <li className="adm-empty">No articles yet. Click “New article”.</li>}
          </ul>
        </>
      ) : (
        <form className="f adm-form" onSubmit={save}>
          <div className="adm-head">
            <h1>{form.originalSlug ? "Edit article" : "New article"}</h1>
            <button type="button" className="btn btn-g" onClick={() => setForm(null)}>Cancel</button>
          </div>
          <div className="fld">
            <label htmlFor="b-title">Title</label>
            <input id="b-title" value={form.title} onChange={(e) => { set("title", e.target.value); if (!slugTouched) set("slug", slugify(e.target.value)); }} required />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="b-slug">Link (slug): /blog/…</label>
              <input id="b-slug" value={form.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} required />
            </div>
            <div className="fld">
              <label htmlFor="b-cat">Service (category)</label>
              <select id="b-cat" value={form.category} onChange={(e) => set("category", e.target.value)}>
                {[...new Set([...categories, form.category])].map((c) => (<option key={c}>{c}</option>))}
              </select>
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="b-date">Date</label>
              <input id="b-date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} required />
            </div>
            <div className="fld">
              <label htmlFor="b-author">Author</label>
              <input id="b-author" value={form.author} onChange={(e) => set("author", e.target.value)} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="b-ex">Short summary (also used as the Google description, keep it under 160 characters)</label>
            <textarea id="b-ex" value={form.excerpt} maxLength={300} onChange={(e) => set("excerpt", e.target.value)} required />
            <small className="adm-hint">{form.excerpt.length} characters</small>
          </div>
          <div className="fld">
            <label htmlFor="b-intro">Introduction (first paragraph)</label>
            <textarea id="b-intro" value={form.intro} onChange={(e) => set("intro", e.target.value)} />
          </div>
          <div className="fld">
            <label htmlFor="b-body">Article text</label>
            <textarea id="b-body" className="adm-body" value={form.body} onChange={(e) => set("body", e.target.value)} required placeholder={"## First heading\n\nWrite a paragraph here.\n\nLeave a blank line for the next paragraph.\n\n## Second heading\n\nMore text…"} />
            <small className="adm-hint">Start a heading with <code>## </code>. Leave a blank line between paragraphs. Each heading becomes a section in the article.</small>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="b-img">Cover image (optional)</label>
              <input id="b-img" value={form.image} onChange={(e) => set("image", e.target.value)} placeholder="/images/blog/my-cover.jpg" />
            </div>
            <div className="fld">
              <label htmlFor="b-alt">Cover image description</label>
              <input id="b-alt" value={form.imageAlt} onChange={(e) => set("imageAlt", e.target.value)} />
            </div>
          </div>
          <button className="btn btn-p" type="submit" disabled={busy}>{busy ? "Saving..." : "Save article"}</button>
        </form>
      )}
    </AdminShell>
  );
}
