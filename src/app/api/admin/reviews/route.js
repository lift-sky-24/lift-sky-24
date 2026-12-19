import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import crypto from "node:crypto";
import { isAdmin } from "@/lib/auth";
import { getReviews, saveReviews } from "@/lib/content";
import { storeReady } from "@/lib/store";
import { serviceSlugs } from "@/data/services";

const text = (v, max) => String(v ?? "").trim().slice(0, max);

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });
  return NextResponse.json({ ok: true, storeReady, reviews: await getReviews({ fresh: true }) });
}

export async function POST(request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });
  if (!storeReady) return NextResponse.json({ ok: false, error: "Database is not connected yet. See the setup steps on the admin page." }, { status: 503 });
  let b;
  try { b = await request.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 }); }

  const name = text(b.name, 80);
  const body = text(b.text, 700);
  if (!name || !body) return NextResponse.json({ ok: false, error: "Name and review text are required" }, { status: 400 });
  const rating = Math.min(5, Math.max(1, Math.round(Number(b.rating) || 5)));
  const service = serviceSlugs.includes(b.service) ? b.service : "";
  const id = text(b.id, 40) || crypto.randomUUID().slice(0, 8);
  const review = { id, name, role: text(b.role, 100), text: body, rating, service };

  const list = await getReviews({ fresh: true });
  const exists = list.some((r) => r.id === id);
  await saveReviews(exists ? list.map((r) => (r.id === id ? review : r)) : [review, ...list]);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, review });
}

export async function DELETE(request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });
  if (!storeReady) return NextResponse.json({ ok: false, error: "Database is not connected yet" }, { status: 503 });
  const id = new URL(request.url).searchParams.get("id") || "";
  const list = await getReviews({ fresh: true });
  await saveReviews(list.filter((r) => r.id !== id));
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
