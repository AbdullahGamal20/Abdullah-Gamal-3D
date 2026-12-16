"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";

type Group = { title: string; items: string[] };

// One accent per group, warm-leaning so they sit with the site's orange
const COLORS = ["#ff6a1a", "#f5b301", "#ff4d6d", "#a78bfa", "#2dd4bf", "#60a5fa"];
// Ring radius (% of the square), orbit time (s) and direction, innermost first
const RINGS = [
  { r: 17, dur: 46, dir: "normal" },
  { r: 27, dur: 60, dir: "reverse" },
  { r: 37, dur: 74, dir: "normal" },
  { r: 46, dur: 92, dir: "reverse" },
];

/** "JavaScript (ES2024)" -> "JavaScript": keeps the pills short enough to orbit */
const short = (s: string) => s.replace(/\s*\(.*\)/, "");

export default function SkillsOrbit({ groups }: { groups: Group[] }) {
  const [group, setGroup] = useState<number | null>(null); // highlighted group
  const [skill, setSkill] = useState<{ g: number; name: string } | null>(null);

  const paused = group !== null || skill !== null;
  const focusGroup = skill ? skill.g : group;
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="mt-16 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
      {/* ---------- orbit (desktop) ---------- */}
      <div className="hidden lg:col-span-7 lg:block">
        <div className="relative mx-auto aspect-square w-full max-w-[40rem]">
          {/* soft glow behind the system */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-[18%] rounded-full bg-accent/10 blur-3xl transition-colors duration-500"
            style={focusGroup !== null ? { backgroundColor: `${COLORS[focusGroup % COLORS.length]}26` } : undefined}
          />

          {/* rings + nodes */}
          {groups.slice(0, RINGS.length).map((g, gi) => {
            const ring = RINGS[gi];
            const color = COLORS[gi % COLORS.length];
            const dim = focusGroup !== null && focusGroup !== gi;
            return (
              <div
                key={g.title}
                className="orbit-spin absolute inset-0 transition-opacity duration-500"
                style={
                  {
                    "--dur": `${ring.dur}s`,
                    "--dir": ring.dir,
                    "--play": paused ? "paused" : "running",
                    opacity: dim ? 0.18 : 1,
                  } as CSSProperties
                }
              >
                {/* the ring itself */}
                <div
                  aria-hidden
                  className="absolute rounded-full border border-dashed transition-colors duration-500"
                  style={{
                    inset: `${50 - ring.r}%`,
                    borderColor: focusGroup === gi ? color : "var(--color-line)",
                  }}
                />
                {g.items.map((item, k) => {
                  const a = (k / g.items.length) * Math.PI * 2 + gi * 0.9;
                  const x = 50 + ring.r * Math.cos(a);
                  const y = 50 + ring.r * Math.sin(a);
                  const on = skill?.g === gi && skill.name === item;
                  return (
                    <div
                      key={item}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                      {/* counter-spin keeps the pill upright while its ring turns */}
                      <div
                        className="orbit-spin"
                        style={
                          {
                            "--dur": `${ring.dur}s`,
                            "--dir": ring.dir === "normal" ? "reverse" : "normal",
                            "--play": paused ? "paused" : "running",
                          } as CSSProperties
                        }
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setSkill({ g: gi, name: item })}
                          onMouseLeave={() => setSkill(null)}
                          onFocus={() => setSkill({ g: gi, name: item })}
                          onBlur={() => setSkill(null)}
                          className="flex items-center gap-2 whitespace-nowrap rounded-full border bg-ink/80 px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition-all duration-300"
                          style={{
                            borderColor: on ? color : `${color}55`,
                            color: on ? "var(--color-on-accent)" : "var(--color-white)",
                            backgroundColor: on ? color : undefined,
                            boxShadow: on ? `0 0 28px -4px ${color}` : undefined,
                            transform: on ? "scale(1.18)" : undefined,
                          }}
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: on ? "var(--color-on-accent)" : color, boxShadow: on ? undefined : `0 0 8px ${color}` }}
                          />
                          {short(item)}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}

          {/* centre hub */}
          <div className="absolute left-1/2 top-1/2 grid h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/80 text-center backdrop-blur-xl">
            <div className="px-3">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300"
                style={{ color: focusGroup !== null ? COLORS[focusGroup % COLORS.length] : "var(--color-accent)" }}
              >
                {focusGroup !== null ? groups[focusGroup].title : "My stack"}
              </p>
              <p className="display mt-1.5 break-words text-lg leading-tight sm:text-2xl">
                {skill ? short(skill.name) : focusGroup !== null ? `${groups[focusGroup].items.length} tools` : `${total}`}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                {skill || focusGroup !== null ? "in this orbit" : "hover to explore"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- group cards (all sizes: the only view on mobile) ---------- */}
      <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        {groups.map((g, gi) => {
          const color = COLORS[gi % COLORS.length];
          const on = focusGroup === gi;
          return (
            <motion.li
              key={g.title}
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.07 * gi, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setGroup(gi)}
              onMouseLeave={() => setGroup(null)}
              className="relative overflow-hidden rounded-3xl border bg-surface/80 p-5 backdrop-blur-xl transition-all duration-500 sm:p-6"
              style={{
                borderColor: on ? `${color}99` : "var(--color-line)",
                boxShadow: on ? `0 24px 60px -34px ${color}` : undefined,
                transform: on ? "translateX(6px)" : undefined,
              }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-opacity duration-500"
                style={{ backgroundColor: color, opacity: on ? 0.28 : 0.1 }}
              />
              <div className="relative flex items-center gap-3">
                <span
                  className="grid h-9 w-9 place-items-center rounded-xl font-mono text-xs font-bold"
                  style={{ backgroundColor: `${color}22`, color }}
                >
                  0{gi + 1}
                </span>
                <h3 className="display text-2xl sm:text-3xl">{g.title}</h3>
                <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                  {g.items.length} tools
                </span>
              </div>
              <ul className="relative mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    onMouseEnter={() => setSkill({ g: gi, name: it })}
                    onMouseLeave={() => setSkill(null)}
                    className="rounded-full border px-3 py-1 text-[13px] font-medium text-white/75 transition-colors duration-300 hover:text-white"
                    style={{ borderColor: `${color}44` }}
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
