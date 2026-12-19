import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminConfigured, passwordMatches, sessionValue } from "@/lib/auth";

export async function POST(request) {
  if (!adminConfigured()) return NextResponse.json({ ok: false, error: "ADMIN_PASSWORD is not set on the server" }, { status: 500 });
  let body = {};
  try { body = await request.json(); } catch {}
  if (!passwordMatches(body.password)) {
    await new Promise((r) => setTimeout(r, 700)); // slows down password guessing
    return NextResponse.json({ ok: false, error: "Wrong password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, sessionValue(), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 14 });
  return res;
}
