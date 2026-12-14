"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";

/** Glass card with a soft orange spotlight that follows the pointer (see .spot in globals.css) */
export default function SpotCard({
  children,
  className = "",
  as: Tag = "div",
  accent,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  accent?: string;
}) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag
      onMouseMove={onMove}
      style={accent ? ({ "--spot": accent } as CSSProperties) : undefined}
      className={`spot glass overflow-hidden rounded-3xl bg-ink/70 backdrop-blur-xl ${className}`}
    >
      {children}
    </Tag>
  );
}
