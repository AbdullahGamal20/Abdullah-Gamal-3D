"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "framer-motion";

// One accent pair per role: a main colour and a companion glow, all warm-leaning so they sit with the site's orange
const PALETTE = [
  { c: "#ff6a1a", c2: "#ffb84d" }, // signal orange + amber
  { c: "#f5b301", c2: "#ff6a1a" }, // gold + orange
  { c: "#ff4d6d", c2: "#ff9a3d" }, // coral + amber
  { c: "#a78bfa", c2: "#ff6a1a" }, // violet + orange
];

type Item = { role: string; company: string; period: string; summary: string };

/** Sticky stacking cards: each role slides over the previous one, which shrinks and dims as it gets buried */
export default function ExperienceList({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = items.length;

  return (
    <ol ref={ref} className="relative">
      {items.map((e, i) => (
        <StackCard key={e.role + e.company + e.period} item={e} i={i} n={n} progress={scrollYProgress} />
      ))}
    </ol>
  );
}

function StackCard({
  item: e,
  i,
  n,
  progress,
}: {
  item: Item;
  i: number;
  n: number;
  progress: MotionValue<number>;
}) {
  // Cards further down the stack bury this one more: shrink + dim as later cards arrive
  const start = i / n;
  const scale = useTransform(progress, [start, 1], [1, 1 - (n - 1 - i) * 0.045]);
  const dim = useTransform(progress, [start, Math.min(start + 1 / n, 1)], [0, i === n - 1 ? 0 : 0.55]);

  const current = /present/i.test(e.period);
  const role = e.role.split("—")[0].trim();
  const badge = e.role.includes("—") ? e.role.split("—").slice(1).join("—").trim() : null;
  const num = String(i + 1).padStart(2, "0");

  const { c, c2 } = PALETTE[i % PALETTE.length];

  return (
    <li className="sticky mb-6 last:mb-0" style={{ top: `calc(6.5rem + ${i * 0.9}rem)` }}>
      <motion.article
        style={
          {
            scale,
            transformOrigin: "50% 0%",
            "--c": c,
            "--c2": c2,
            // two colour blooms (top-right and bottom-left) on the theme's surface colour
            backgroundImage: `radial-gradient(110% 85% at 100% 0%, color-mix(in srgb, var(--c) ${
              current ? 30 : 18
            }%, transparent), transparent 60%), radial-gradient(70% 70% at 0% 100%, color-mix(in srgb, var(--c2) ${
              current ? 16 : 9
            }%, transparent), transparent 65%)`,
          } as unknown as MotionStyle
        }
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative min-h-[22rem] overflow-hidden rounded-[2rem] border bg-surface p-7 sm:min-h-[24rem] sm:p-10 ${
          current
            ? "border-[var(--c)]/50 shadow-[0_30px_80px_-40px_var(--c)]"
            : "border-line transition-[border-color,box-shadow] duration-500 hover:border-[var(--c)]/50 hover:shadow-[0_30px_80px_-45px_var(--c)]"
        }`}
      >
        {/* coloured edge light along the top */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[var(--c)] to-transparent opacity-80"
        />

        {/* drifting orb */}
        <motion.div
          aria-hidden
          animate={{ x: [0, -40, 10, 0], y: [0, 24, -12, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-16 top-10 h-56 w-56 rounded-full bg-[var(--c)]/20 blur-3xl"
        />

        {/* faint editorial grid, fading out from the corner */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(var(--color-white)_1px,transparent_1px),linear-gradient(90deg,var(--color-white)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(circle_at_90%_0%,black,transparent_65%)]"
        />

        {/* giant outlined numeral */}
        <span
          aria-hidden
          className={`display pointer-events-none absolute -bottom-6 right-4 select-none text-[9rem] leading-none text-transparent ${
            current
              ? "[-webkit-text-stroke:1.5px_color-mix(in_srgb,var(--c)_65%,transparent)]"
              : "[-webkit-text-stroke:1.5px_color-mix(in_srgb,var(--c)_30%,transparent)]"
          } transition-transform duration-700 group-hover:-translate-y-2 sm:-bottom-10 sm:right-8 sm:text-[15rem]`}
        >
          {num}
        </span>

        <div className="relative flex h-full min-h-[inherit] flex-col justify-between gap-10">
          {/* top row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--c)] shadow-[0_0_10px_var(--c)]" />
              {e.period}
            </span>
            {current && (
              <span className="flex items-center gap-1.5 rounded-full border border-[var(--c)]/40 bg-[var(--c)]/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--c)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--c)] opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--c)]" />
                </span>
                Current
              </span>
            )}
            {badge && (
              <span className="rounded-full border border-[var(--c)]/40 bg-[var(--c)]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--c)]">
                ★ {badge}
              </span>
            )}
          </div>

          {/* title block */}
          <div>
            <h4
              className="display bg-clip-text text-[clamp(2.5rem,7vw,5rem)] text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(100deg, var(--color-white) 15%, color-mix(in srgb, var(--c) 55%, var(--color-white)) 55%, var(--c2))",
              }}
            >
              {e.company}
            </h4>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--c)] sm:text-sm">
              {role}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              {e.summary}
            </p>
          </div>
        </div>
      </motion.article>
      {/* dimming veil for buried cards */}
      <motion.div
        aria-hidden
        style={{ opacity: dim }}
        className="pointer-events-none absolute inset-0 rounded-[2rem] bg-ink"
      />
    </li>
  );
}
