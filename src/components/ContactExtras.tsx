"use client";

import { useEffect, useState } from "react";

/** Email address that copies itself on click */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <a
        href={`mailto:${email}`}
        className="break-all text-xl font-extrabold tracking-tight transition-colors hover:text-accent sm:text-2xl"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        data-cursor={copied ? "Copied" : "Copy"}
        className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
          copied
            ? "border-accent bg-accent text-on-accent"
            : "border-line text-white/70 hover:border-accent hover:text-accent"
        }`}
        aria-live="polite"
      >
        {copied ? (
          <>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 7.5l3.2 3L12 3.5" />
            </svg>
            Copied
          </>
        ) : (
          <>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4.5" y="4.5" width="7.5" height="7.5" rx="1.6" />
              <path d="M9.5 4.5V3.1A1.6 1.6 0 0 0 7.9 1.5H3.1A1.6 1.6 0 0 0 1.5 3.1v4.8a1.6 1.6 0 0 0 1.6 1.6h1.4" />
            </svg>
            Copy
          </>
        )}
      </button>
    </div>
  );
}

/** Live clock in the visitor-friendly timezone of the site owner */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return <span className="tabular-nums opacity-0">00:00</span>;

  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone }).format(now);
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone }).format(now)) % 24;
  const awake = hour >= 9 && hour < 22;

  return (
    <span className="flex items-baseline gap-3">
      <span className="tabular-nums">{time}</span>
      <span className="font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-white/45">
        {awake ? "Likely online" : "Probably asleep"}
      </span>
    </span>
  );
}
