"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { about, profile, skillGroups } from "@/data/portfolio";
import Marquee from "./Marquee";
import CountUp from "./CountUp";

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const HeroRoom = dynamic(() => import("./three/HeroRoom"), {
  ssr: false,
  loading: () => null,
});

const chips = [
  { label: "Tell me about your experience", href: "/about" },
  { label: "Show me your work", href: "/work" },
  { label: "What are your core skills?", href: "/skills" },
  { label: "Say hello", href: "/contact" },
];

function useTyped(text: string, delay: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => setN((v) => (v >= text.length ? v : v + 1)), 26);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [text, delay]);
  return text.slice(0, n);
}

export default function Hero() {
  // On the first visit of a session the loader is covering the page, so hold the intro until the curtain opens
  const loaderPlaying =
    typeof document !== "undefined" && !document.documentElement.dataset.loaded;
  const [first] = profile.name.split(" ");
  const tech = skillGroups.flatMap((g) => g.items);
  const typed = useTyped(
    `Hey, I'm ${first}. Ask me about my work, my skills, or how I build things for the web.`,
    loaderPlaying ? 2700 : 600,
  );

  return (
    <section id="top" className="relative z-10">
      {/* ---- the room ---- */}
      <div className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#0a0807] text-[#f4f1ea]">
        <div className="absolute inset-0">
          <HeroRoom />
        </div>
        {/* soft vignette so the room feels lit from within */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_35%,rgba(5,4,3,0.75)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

        <h1 className="sr-only">
          {profile.name} — {profile.role}
        </h1>

        <p className="absolute left-6 top-28 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f4f1ea]/60 sm:left-10">
          {profile.role} — {profile.location}
        </p>

        {/* neon sign */}
        <p
          aria-hidden
          className="neon-flicker pointer-events-none absolute left-[42%] top-[17%] hidden -rotate-3 select-none font-[cursive] text-5xl italic text-[#ffd9bd] sm:block"
          style={{
            textShadow:
              "0 0 6px #fff1e0, 0 0 16px #ff6a1a, 0 0 34px #ff6a1a, 0 0 60px #ff6a1a",
          }}
        >
          hello there
        </p>

        {/* speech bubble */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: loaderPlaying ? 2.6 : 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-5 right-5 top-40 rounded-2xl rounded-bl-sm border border-white/10 bg-[#141110]/90 px-5 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md sm:left-[54%] sm:right-auto sm:top-[33%] sm:w-[22rem]"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff6a1a]">
            {first}
          </p>
          <p className="mt-1.5 min-h-[3.6rem] text-[15px] leading-snug">
            {typed}
            <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#ff6a1a]" />
          </p>
        </motion.div>

        {/* suggestion chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: loaderPlaying ? 3.2 : 0.9, duration: 0.6 }}
          className="absolute inset-x-0 bottom-14 flex flex-wrap justify-center gap-2.5 px-4"
        >
          {chips.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group rounded-full border border-white/15 bg-[#141110]/80 px-4 py-2.5 text-[13px] text-[#f4f1ea]/90 backdrop-blur-md transition hover:border-[#ff6a1a] hover:bg-[#ff6a1a] hover:text-[#0a0a0a]"
            >
              <span className="mr-2 font-mono text-[#ff6a1a] group-hover:text-[#0a0a0a]">↳</span>
              {c.label}
            </Link>
          ))}
        </motion.div>

        {/* scroll cue */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: loaderPlaying ? 3.6 : 1.3, duration: 0.6 }}
          className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-1.5"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#f4f1ea]/50">
            Scroll
          </span>
          <span className="scroll-cue relative block h-6 w-px overflow-hidden bg-white/15" />
        </motion.div>
      </div>

      {/* ---- stats ---- */}
      <div className="container-x px-6 pt-10">
        <dl className="grid grid-cols-3 gap-3 sm:gap-5">
          {about.stats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-2xl px-4 py-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 sm:px-7 sm:py-7"
            >
              <dd className="grad-text text-4xl font-extrabold tabular-nums sm:text-6xl">
                <CountUp value={s.value} />
              </dd>
              <dt className="mt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/50 sm:text-xs">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-14 overflow-hidden py-8">
        <div className="-rotate-1 scale-[1.04]">
          <Marquee items={tech} />
        </div>
      </div>
    </section>
  );
}
