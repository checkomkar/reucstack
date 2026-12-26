"use client";

import { useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "failed";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) track("generate_lead");
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="form form-sent" role="status">
        <h2 className="h3">Message sent</h2>
        <p>We reply within 24 hours. If you have a job description ready, keep it handy: it is the first thing we will ask for.</p>
        <button type="button" className="btn btn-line" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2 className="h3">Tell us who you are hiring</h2>
      <label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Work email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
      <label>Company<input name="company" autoComplete="organization" maxLength={150} required /></label>
      <label>
        Role and number of candidates
        <textarea name="message" rows={5} maxLength={5000} placeholder="Two backend engineers, about eight candidates, starting next week" required />
      </label>
      <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "failed" && (
        <p className="form-error" role="alert">
          Your message was not sent. Try again, or email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
    </form>
  );
}
