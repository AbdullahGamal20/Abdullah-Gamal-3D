"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { about, profile, skillGroups } from "@/data/portfolio";
import ProfilePhoto3D from "./ProfilePhoto3D";
import Marquee from "./Marquee";

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  // On the first visit of a session the loader is covering the page, so hold the intro animation until the curtain opens
  const loaderPlaying =
    typeof document !== "undefined" && !document.documentElement.dataset.loaded;
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: loaderPlaying ? 2.5 : 0.1,
      },
    },
  };
  const [first, ...rest] = profile.name.split(" ");
  const tech = skillGroups.flatMap((g) => g.items);

  return (
    <section id="top" className="relative z-10 pt-22 ">
      <motion.div
        className="container-x px-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div
          variants={item}
          className="flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50"
        >
          <span>Portfolio — {new Date().getFullYear()}</span>
          <span className="flex items-center gap-2 text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.available ? "Available for work" : "Currently booked"}
          </span>
        </motion.div>

        <div className="grid items-center gap-14 py-10 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-8">
            <motion.p
              variants={item}
              className="font-mono text-sm uppercase tracking-[0.2em] text-white/50"
            >
              Hi, I&apos;m
            </motion.p>
            <motion.h1
              variants={item}
              className="display mt-4 text-[clamp(3.2rem,10.5vw,9.5rem)]"
            >
              {first}
              <br />
              <span className="text-stroke">
                {rest.join(" ") || profile.role}
              </span>
              <span className="text-accent">.</span>
            </motion.h1>

            <motion.div
              variants={item}
              className="mt-10 grid gap-6 md:grid-cols-[auto_1fr] md:items-start md:gap-12"
            >
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
                ↳ {profile.role}
              </p>
              <p className="max-w-lg text-lg leading-relaxed text-white/60">
                {profile.tagline}
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Link href="/work" className="btn btn-primary">
                View my work{" "}
                <span className="arrow" aria-hidden>
                  →
                </span>
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Get in touch
              </Link>
            </motion.div>
          </div>

          <motion.div
            variants={item}
            className="px-2 pb-6 sm:px-0 lg:col-span-4"
          >
            <ProfilePhoto3D />
          </motion.div>
        </div>

        <motion.dl
          variants={item}
          className="grid grid-cols-3 border-y border-line"
        >
          {about.stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-3 py-6 sm:px-6 sm:py-8 ${i > 0 ? "border-l border-line" : ""}`}
            >
              <dd className="display text-4xl sm:text-6xl lg:text-7xl">
                {s.value}
              </dd>
              <dt className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 sm:text-[11px]">
                {s.label}
              </dt>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <div className="mt-14 overflow-hidden py-8">
        <div className="-rotate-1 scale-[1.04]">
          <Marquee items={tech} />
        </div>
      </div>
    </section>
  );
}
