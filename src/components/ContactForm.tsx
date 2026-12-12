"use client";

import { useState } from "react";
import { profile } from "@/data/portfolio";

const field =
  "w-full border-b-2 border-line bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-white/25 focus:border-accent";
const label = "font-mono text-[11px] uppercase tracking-[0.2em] text-white/50";

/** There's no server behind the site, so sending opens the visitor's email app with the message filled in */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `Project inquiry from ${name}`;
    const body = `${message}\n\n— ${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className={label}>01 — Your name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            placeholder="Your Name"
            className={field}
          />
        </label>
        <label className="block">
          <span className={label}>02 — Your email</span>
          <input
            required
            type="email"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="Your Email"
            autoComplete="email"
            className={field}
          />
        </label>
      </div>

      <label className="block">
        <span className={label}>03 — Tell me about your project</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What are you building, and how can I help?"
          className={`${field} resize-none`}
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary">
          Send message{" "}
          <span className="arrow" aria-hidden>
            →
          </span>
        </button>
        <p className="text-sm text-white/45" aria-live="polite">
          {sent
            ? "Your email app should open with the message ready to send."
            : "Opens your email app with the message filled in."}
        </p>
      </div>
    </form>
  );
}
