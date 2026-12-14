"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { navLinks, profile } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

// WebGL only exists in the browser
const FooterScene = dynamic(() => import("./three/FooterScene"), {
  ssr: false,
  loading: () => null,
});

export default function Footer() {
  const { theme } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);

  // Only animate the 3D scene while the footer is on screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [first, ...rest] = profile.name.split(" ");

  return (
    <footer
      ref={ref}
      className="relative z-10 overflow-hidden border-t border-line bg-ink/40 backdrop-blur-[2px]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {seen && <FooterScene active={visible} theme={theme} />}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-transparent" />
      </div>

      <div className="container-x relative px-6 pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.logo}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 drop-shadow-[0_2px_8px_rgba(255,106,26,0.35)]"
              />
              <span className="font-semibold tracking-tight">
                {first}
                <span className="text-accent">.</span>
                <span className="text-white/60">{rest.join(" ")}</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
              {profile.tagline}
            </p>
            <Link
              target="_blank"
              href="https://www.linkedin.com/in/abdullah-gamal-mohamed/"
              className="btn btn-primary mt-6"
            >
              Start a project
              <span className="arrow" aria-hidden>
                →
              </span>
            </Link>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow">Pages</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-white/60 transition hover:text-accent"
                >
                  Home
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/60 transition hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-5 space-y-3 text-sm">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/60 transition hover:text-accent"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-white/60 transition hover:text-accent"
                >
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* giant name sitting on the 3D wave */}
        <p
          aria-hidden
          className="display mt-20 select-none whitespace-nowrap text-center text-[17vw] leading-none footer-name md:text-[13vw]"
        >
          {first.toUpperCase()}
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 font-mono text-xs text-white/35 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with Next.js, React Three Fiber &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
