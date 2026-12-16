"use client";

import type { PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

type Props = {
  src: string;
  name: string;
  role: string;
  location: string;
  available: boolean;
  chips: string[];
};

/** Portrait that tilts toward the pointer. Layers sit at different depths, so they slide apart as it turns. */
export default function PortraitCard3D({ src, name, role, location, available, chips }: Props) {
  const reduce = useReducedMotion();

  // pointer position inside the card, -0.5 .. 0.5
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 140, damping: 18, mass: 0.6 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [13, -13]);

  // parallax: the photo drifts the opposite way to the card
  const photoX = useTransform(sx, [-0.5, 0.5], [14, -14]);
  const photoY = useTransform(sy, [-0.5, 0.5], [10, -10]);

  // glare follows the pointer
  const gx = useTransform(sx, [-0.5, 0.5], [0, 100]);
  const gy = useTransform(sy, [-0.5, 0.5], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.38), rgba(255,154,61,0.14) 28%, transparent 55%)`;
  const sheen = useMotionTemplate`linear-gradient(${useTransform(sx, [-0.5, 0.5], [115, 65])}deg, transparent 30%, rgba(255,154,61,0.16) 48%, rgba(255,255,255,0.14) 52%, transparent 70%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const chipPos = [
    "-left-3 top-[22%] sm:-left-8",
    "-right-3 top-[44%] sm:-right-8",
    "-left-2 bottom-[38%] sm:-left-6",
  ];

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative h-full min-h-[28rem] [perspective:1300px]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full min-h-[28rem]"
      >
        {/* depth frames behind the card */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-[2rem] border border-accent/25"
          style={{ transform: "translateZ(-70px) translate(18px, 18px)" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 rounded-[2rem] border border-accent-2/15 bg-accent/[0.04]"
          style={{ transform: "translateZ(-35px) translate(9px, 9px)" }}
        />

        {/* the card */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/15 bg-surface shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9),0_0_60px_-20px_var(--glow)]"
          style={{ transform: "translateZ(0)" }}
        >
          <motion.div style={{ x: photoX, y: photoY, scale: 1.14 }} className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`Portrait of ${name}`}
              draggable={false}
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-transparent to-transparent mix-blend-soft-light" />
          {/* glare + holographic sheen */}
          <motion.div aria-hidden style={{ backgroundImage: glare }} className="absolute inset-0 mix-blend-overlay" />
          <motion.div aria-hidden style={{ backgroundImage: sheen }} className="absolute inset-0 mix-blend-screen" />
        </div>

        {/* status badge, lifted off the card */}
        <div
          className="absolute left-5 top-5 flex items-center gap-2.5 rounded-full border border-white/20 bg-black/55 px-3.5 py-2 backdrop-blur-xl"
          style={{ transform: "translateZ(70px)" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f4f1ea]">
            {available ? "Open to work" : "Booked"}
          </span>
        </div>

        {/* name block, floating above the photo */}
        <div
          className="absolute inset-x-0 bottom-0 p-6 text-[#f4f1ea] sm:p-8"
          style={{ transform: "translateZ(60px)" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent-2">{role}</p>
          <p className="display mt-2 text-4xl [text-shadow:0_6px_30px_rgba(0,0,0,0.6)] sm:text-5xl">
            {name}
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-[#f4f1ea]/75">
            <span aria-hidden className="text-accent">◎</span> {location}
          </p>
        </div>

        {/* floating tech chips, furthest from the card */}
        {chips.slice(0, 3).map((c, i) => (
          <motion.div
            key={c}
            aria-hidden
            animate={reduce ? undefined : { y: [0, i % 2 ? 9 : -9, 0] }}
            transition={{ duration: 4 + i * 0.8, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute ${chipPos[i]}`}
            style={{ transform: `translateZ(${110 + i * 15}px)` }}
          >
            <span className="flex items-center gap-2 rounded-2xl border border-white/20 bg-black/65 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4f1ea] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8),0_0_24px_-6px_var(--glow)] backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
              {c}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
