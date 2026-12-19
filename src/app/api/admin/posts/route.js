import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getPosts, savePosts } from "@/lib/content";
import { storeReady } from "@/lib/store";

const text = (v, max) => String(v ?? "").trim().slice(0, max);
const slugOk = (s) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);

/** Turns the editor's plain body text into [{heading, paragraphs[]}]. "## Heading" starts a section, blank lines split paragraphs. */
function parseBody(body) {
  const sections = [];
  let cur = null;
  for (const block of String(body || "").replace(/\r/g, "").split(/\n{2,}/)) {
    const t = block.trim();
    if (!t) continue;
    if (t.startsWith("## ")) {
      const [first, ...rest] = t.split("\n");
      cur = { heading: first.slice(3).trim(), paragraphs: [] };
      sections.push(cur);
      if (rest.join(" ").trim()) cur.paragraphs.push(rest.join(" ").trim());
    } else {
      if (!cur) { cur = { heading: "Overview", paragraphs: [] }; sections.push(cur); }
      cur.paragraphs.push(t.replace(/\n/g, " "));
    }
  }
  return sections.filter((s) => s.heading && s.paragraphs.length);
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });
  return NextResponse.json({ ok: true, storeReady, posts: await getPosts({ fresh: true }) });
}

export async function POST(request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });
  if (!storeReady) return NextResponse.json({ ok: false, error: "Database is not connected yet. See the setup steps on the admin page." }, { status: 503 });
  let b;
  try { b = await request.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 }); }

  const slug = text(b.slug, 90).toLowerCase();
  const title = text(b.title, 160);
  const sections = parseBody(b.body);
  if (!slugOk(slug)) return NextResponse.json({ ok: false, error: "Link (slug) can use only lowercase letters, numbers and hyphens" }, { status: 400 });
  if (!title) return NextResponse.json({ ok: false, error: "Title is required" }, { status: 400 });
  if (!sections.length) return NextResponse.json({ ok: false, error: "Write some article text" }, { status: 400 });

  const words = sections.flatMap((s) => s.paragraphs).join(" ").split(/\s+/).length + text(b.intro, 800).split(/\s+/).length;
  const post = {
    slug,
    title,
    category: text(b.category, 40) || "Digital Marketing",
    icon: "pen",
    readTime: `${Math.max(1, Math.round(words / 200))} min read`,
    excerpt: text(b.excerpt, 300),
    intro: text(b.intro, 1200),
    date: /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : new Date().toISOString().slice(0, 10),
    author: text(b.author, 80) || "LiftSky24 Team",
    image: text(b.image, 300) || null,
    imageAlt: text(b.imageAlt, 160) || `${title} - LiftSky24 blog cover`,
    sections,
  };
  if (!post.excerpt) return NextResponse.json({ ok: false, error: "Short summary is required (it is also the Google description)" }, { status: 400 });

  const list = await getPosts({ fresh: true });
  const originalSlug = text(b.originalSlug, 90);
  if (slug !== originalSlug && list.some((p) => p.slug === slug)) return NextResponse.json({ ok: false, error: "Another article already uses this link" }, { status: 409 });
  const next = originalSlug ? list.map((p) => (p.slug === originalSlug ? post : p)) : [...list, post];
  if (originalSlug && !list.some((p) => p.slug === originalSlug)) next.push(post);
  await savePosts(next);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, post });
}

export async function DELETE(request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });
  if (!storeReady) return NextResponse.json({ ok: false, error: "Database is not connected yet" }, { status: 503 });
  const slug = new URL(request.url).searchParams.get("slug") || "";
  const list = await getPosts({ fresh: true });
  await savePosts(list.filter((p) => p.slug !== slug));
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
