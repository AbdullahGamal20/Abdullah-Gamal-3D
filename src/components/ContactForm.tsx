"use client";

import { useState } from "react";

const field =
  "w-full border-b-2 border-line bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-white/25 focus:border-accent";
const label = "font-mono text-[11px] uppercase tracking-[0.2em] text-white/50";

/** Sends the message to /api/contact, which delivers it to the site owner's inbox */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, must stay empty
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: from, message, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      setName("");
      setFrom("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {/* honeypot field for bots, hidden from people */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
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
        <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"}{" "}
          <span className="arrow" aria-hidden>
            →
          </span>
        </button>
        <p
          className={`text-sm ${status === "error" ? "text-red-400" : status === "sent" ? "text-accent" : "text-white/45"}`}
          aria-live="polite"
        >
          {status === "sent"
            ? "Message saved successfully! Thank you — I'll get back to you soon."
            : status === "error"
              ? error
              : "Your message is saved straight to my inbox sheet."}
        </p>
      </div>
    </form>
  );
}
