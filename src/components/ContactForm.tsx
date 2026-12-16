"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const TYPES = ["Web app", "Landing page", "3D / creative", "Something else"];

/** A blank in the sentence: an underlined input that grows as you type */
function Blank({
  value,
  onChange,
  placeholder,
  label,
  type = "text",
  autoComplete,
  minCh = 9,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
  type?: string;
  autoComplete?: string;
  minCh?: number;
}) {
  const ch = Math.max(minCh, Math.max(value.length, placeholder.length) * 1.02 + 1);
  return (
    <input
      required
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={label}
      autoComplete={autoComplete}
      style={{ width: `${ch}ch` }}
      className="mx-1 inline-block max-w-full border-0 border-b-2 border-dashed border-accent/40 bg-transparent px-1 pb-0.5 align-baseline font-bold text-accent outline-none transition-colors duration-300 placeholder:font-semibold placeholder:text-white/25 focus:border-solid focus:border-accent"
    />
  );
}

/** Sends the message to /api/contact, which delivers it to the site owner's inbox */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState(TYPES[0]);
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
        body: JSON.stringify({
          name,
          email: from,
          message: `[Project type: ${type}]\n\n${message}`,
          website,
        }),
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
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-[26rem] flex-col items-center justify-center overflow-hidden text-center"
          aria-live="polite"
        >
          {/* paper plane takes off while the check draws itself */}
          <motion.svg
            aria-hidden
            width="44"
            height="44"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute"
            initial={{ x: -140, y: 90, opacity: 0, rotate: 8 }}
            animate={{ x: [-140, 0, 220], y: [90, 0, -150], opacity: [0, 1, 0], rotate: [8, -12, -30] }}
            transition={{ duration: 1.6, ease: "easeInOut", times: [0, 0.45, 1] }}
          >
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </motion.svg>
          <svg width="84" height="84" viewBox="0 0 84 84" fill="none" aria-hidden>
            <motion.circle
              cx="42"
              cy="42"
              r="38"
              stroke="var(--color-accent)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            <motion.path
              d="M26 43l11 11 21-24"
              stroke="var(--color-accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
            />
          </svg>
          <h4 className="display mt-7 text-4xl">Message sent</h4>
          <p className="mt-4 max-w-xs text-white/60">Thank you! I&apos;ll read it and get back to you soon.</p>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-8">
            Send another
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-8"
        >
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

          {/* the message, written as a sentence you complete */}
          <div className="text-[1.45rem] font-semibold leading-[2.35] tracking-tight text-white/90 sm:text-[1.75rem]">
            <p>
              <span className="mr-2 font-mono text-xs font-normal uppercase tracking-[0.2em] text-accent">01</span>
              Hi Abdullah, my name is
              <Blank value={name} onChange={setName} placeholder="your name" label="Your name" autoComplete="name" />
              and I&apos;m looking for
            </p>

            <div className="my-1 flex flex-wrap items-center gap-2" role="group" aria-label="Project type">
              <span className="mr-1 font-mono text-xs font-normal uppercase tracking-[0.2em] text-accent">02</span>
              {TYPES.map((t) => {
                const on = t === type;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    aria-pressed={on}
                    className={`rounded-full border px-4 py-1.5 text-base font-semibold leading-normal transition-all duration-300 ${
                      on
                        ? "border-transparent bg-gradient-to-r from-accent-2 to-accent text-on-accent shadow-[0_8px_24px_-8px_var(--glow)]"
                        : "border-line text-white/60 hover:border-accent/60 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            <p>
              <span className="mr-2 font-mono text-xs font-normal uppercase tracking-[0.2em] text-accent">03</span>
              You can reach me at
              <Blank
                value={from}
                onChange={setFrom}
                placeholder="you@email.com"
                label="Your email"
                type="email"
                autoComplete="email"
                minCh={14}
              />
            </p>
          </div>

          {/* notebook-style message area */}
          <div>
            <label htmlFor="cf-message" className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <span className="mr-2">04</span>
              <span className="text-white/60">Here&apos;s what I have in mind</span>
            </label>
            <div className="relative mt-3 overflow-hidden rounded-2xl border border-line bg-white/[0.03] transition-[border-color,box-shadow] duration-300 focus-within:border-accent focus-within:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-accent)_16%,transparent)]">
              {/* margin rule, like a notebook page */}
              <span aria-hidden className="pointer-events-none absolute bottom-0 left-9 top-0 w-px bg-accent/30" />
              <textarea
                id="cf-message"
                required
                rows={5}
                maxLength={4000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Goals, timeline, links, anything helpful…"
                className="block w-full resize-none bg-transparent py-[10px] pl-14 pr-5 text-base leading-8 outline-none placeholder:text-white/25 [background-attachment:local] [background-image:repeating-linear-gradient(transparent,transparent_31px,rgba(255,255,255,0.07)_32px)] [background-position:0_10px]"
              />
              <span className="pointer-events-none absolute bottom-2.5 right-4 font-mono text-[10px] tabular-nums text-white/30">
                {message.length}/4000
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5">
            <p
              className={`max-w-[15rem] text-sm leading-snug ${status === "error" ? "text-red-400" : "text-white/45"}`}
              aria-live="polite"
            >
              {status === "error" ? error : "No spam, ever. I read every message myself."}
            </p>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group relative flex items-center gap-4 rounded-full bg-gradient-to-r from-accent-2 to-accent py-2 pl-7 pr-2 text-sm font-bold uppercase tracking-[0.1em] text-on-accent shadow-[0_14px_40px_-12px_var(--glow)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_-10px_var(--glow)] disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send it"}
              <span className="grid h-11 w-11 place-items-center rounded-full bg-black/85 text-[#f4f1ea] transition-transform duration-300 group-hover:rotate-12">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                >
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </span>
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
