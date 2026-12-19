import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/**
 * Contact form endpoint.
 * - Validates the payload and ignores bots (honeypot field "website").
 * - If RESEND_API_KEY is set, emails the enquiry to CONTACT_TO_EMAIL via Resend.
 * - Otherwise it logs the enquiry on the server so nothing breaks during development.
 * Swap the "deliver" function for any provider (SendGrid, Nodemailer, a CRM webhook...).
 */
async function deliver(lead) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log("[contact] new enquiry", lead);
    return;
  }
  const html = `
    <h2>New enquiry from ${esc(siteConfig.name)} website</h2>
    <p><b>Name:</b> ${esc(lead.name)}<br/><b>Email:</b> ${esc(lead.email)}<br/><b>Budget:</b> ${esc(lead.budget)}</p>
    <p><b>Services:</b> ${esc(lead.services.join(", "))}</p>
    <p><b>Details:</b><br/>${esc(lead.message).replace(/\n/g, "<br/>")}</p>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "LiftSky24 <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || siteConfig.email],
      reply_to: lead.email,
      subject: `New enquiry from ${lead.name}`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Email provider error ${res.status}`);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 160);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Name and a valid email are required" }, { status: 400 });
  }
  const lead = {
    name,
    email,
    services: Array.isArray(body.services) ? body.services.slice(0, 8).map((s) => String(s).slice(0, 40)) : [],
    budget: String(body.budget || "").slice(0, 60),
    message: String(body.message || "").slice(0, 4000),
  };
  try {
    await deliver(lead);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return NextResponse.json({ ok: false, error: "Could not send right now" }, { status: 502 });
  }
}
