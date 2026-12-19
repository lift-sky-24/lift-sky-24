"use client";

import { useId, useState } from "react";
import { ArrowUpRight } from "@/components/common/Icon";
import { toast } from "@/lib/toast";

// Options shown in the form. Edit freely.
const serviceOptions = ["Website", "Software", "Mobile app", "AI chatbot", "SEO", "Social media", "Ads"];
const budgetOptions = ["Not sure yet", "Under ₹50,000", "₹50,000 to ₹2,00,000", "₹2,00,000 to ₹5,00,000", "Above ₹5,00,000"];

/** Enquiry form. Posts to /api/contact (see src/app/api/contact/route.js). */
export default function ContactForm() {
  const uid = useId();
  const [picked, setPicked] = useState(["Website"]);
  const [sending, setSending] = useState(false);

  const toggle = (name) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      toast("Please add your name and a valid email");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, services: picked, budget: data.get("budget"), message: data.get("message"), website: data.get("website") }),
      });
      if (!res.ok) throw new Error("failed");
      toast("Thanks! We will reply within 24 hours");
      form.reset();
      setPicked(["Website"]);
    } catch {
      toast("Something went wrong. Please email us directly");
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="f rv" style={{ "--d": "0.1s" }} onSubmit={onSubmit} noValidate>
      <div className="row2">
        <div className="fld">
          <label htmlFor={`${uid}-name`}>Your name</label>
          <input id={`${uid}-name`} name="name" type="text" placeholder="Full name" autoComplete="name" required />
        </div>
        <div className="fld">
          <label htmlFor={`${uid}-email`}>Email</label>
          <input id={`${uid}-email`} name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
        </div>
      </div>
      <div className="fld">
        <span style={{ fontSize: ".8rem", fontWeight: 700, color: "var(--muted)", letterSpacing: ".04em" }} id={`${uid}-help`}>I need help with</span>
        <div className="chips" role="group" aria-labelledby={`${uid}-help`}>
          {serviceOptions.map((o, i) => (
            <span key={o} style={{ display: "contents" }}>
              <input type="checkbox" id={`${uid}-s${i}`} checked={picked.includes(o)} onChange={() => toggle(o)} />
              <label htmlFor={`${uid}-s${i}`}>{o}</label>
            </span>
          ))}
        </div>
      </div>
      <div className="fld">
        <label htmlFor={`${uid}-budget`}>Budget</label>
        <select id={`${uid}-budget`} name="budget">
          {budgetOptions.map((b) => (<option key={b}>{b}</option>))}
        </select>
      </div>
      <div className="fld">
        <label htmlFor={`${uid}-message`}>Project details</label>
        <textarea id={`${uid}-message`} name="message" placeholder="What are you building, and what should it achieve?" />
      </div>
      {/* honeypot field: hidden from people, bots fill it in */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <button className="btn btn-p mag" type="submit" disabled={sending} style={{ justifyContent: "center" }}>
        {sending ? "Sending..." : "Send my enquiry"} <ArrowUpRight />
      </button>
    </form>
  );
}
