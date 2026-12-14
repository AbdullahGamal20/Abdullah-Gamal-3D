"use client";

import type { CSSProperties, MouseEvent } from "react";
import Reveal from "./Reveal";

type Props = {
  index: number;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  accent?: string;
};

export default function ProjectRow({
  index,
  title,
  description,
  tags,
  href,
  repo,
  accent,
}: Props) {
  // Track the pointer so the CSS spotlight (.spot) follows it
  const onMove = (e: MouseEvent<HTMLLIElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const [name, ...subtitle] = title.split(" — ");

  return (
    <li
      onMouseMove={onMove}
      style={accent ? ({ "--spot": accent } as CSSProperties) : undefined}
      className="spot group border-b border-line"
    >
      <Reveal delay={0.05 * index}>
        <div className="grid gap-6 px-2 py-10 sm:px-6 md:grid-cols-[4rem_1.6fr_1fr] md:gap-8 lg:grid-cols-[4rem_1.6fr_1fr_auto]">
          <span className="font-mono text-xs text-white/40 transition-colors duration-300 group-hover:text-[var(--spot)]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div>
            <h3 className="display text-4xl transition-transform duration-500 ease-out group-hover:translate-x-2 sm:text-6xl">
              {name}
            </h3>
            {subtitle.length > 0 && (
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--spot)]">
                {subtitle.join(" — ")}
              </p>
            )}
            <p className="mt-4 max-w-xl leading-relaxed text-white/60 transition-colors duration-300 group-hover:text-white/80">
              {description}
            </p>
          </div>

          <ul className="flex flex-wrap content-start gap-2">
            {tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/70 transition-colors duration-300 group-hover:border-[var(--spot)]/50"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="flex items-start gap-3 md:col-start-2 lg:col-start-auto">
            {href && (
              <a
                href={href}
                data-cursor="Open"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary !px-6 !py-3.5"
              >
                Live demo
                <span className="arrow" aria-hidden>
                  ↗
                </span>
              </a>
            )}

            {repo && (
              <a
                href={repo}
                data-cursor="Code"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost !px-6 !py-3.5"
              >
                Source
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </li>
  );
}
