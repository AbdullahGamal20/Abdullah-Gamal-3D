"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";

const EASE = [0.76, 0, 0.24, 1] as const;

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  x: (i * 43 + 7) % 100,
  y: (i * 59 + 13) % 100,
  delay: (i % 7) * 0.4,
}));

function statusFor(p: number) {
  if (p < 25) return "Initializing digital space";
  if (p < 50) return "Constructing the environment";
  if (p < 80) return "Rendering visual elements";
  if (p < 100) return "Finalizing experience";
  return "Ready to explore";
}

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const reduceMotion = useReducedMotion();
  const still = Boolean(reduceMotion);

  useEffect(() => {
    delete document.documentElement.dataset.loaded;
    document.body.style.overflow = "hidden";

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const duration = reduced ? 500 : 2300;
    const start = performance.now();

    let ready = document.readyState === "complete";
    let raf = 0;
    let timer = 0;
    let active = true;

    const onLoad = () => {
      ready = true;
    };

    if (!ready) {
      window.addEventListener("load", onLoad, { once: true });
    }

    const tick = (now: number) => {
      if (!active) return;

      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);

      const value = ready ? eased * 100 : Math.min(eased * 100, 94);

      setProgress(Math.round(value));

      if (t >= 1 && ready) {
        setProgress(100);

        timer = window.setTimeout(
          () => {
            if (active) setDone(true);
          },
          reduced ? 100 : 550,
        );

        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      active = false;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      document.body.style.overflow = "";
    };
  }, []);

  const onExitComplete = () => {
    document.body.style.overflow = "";
    document.documentElement.dataset.loaded = "1";
  };

  const [first, ...rest] = profile.name.split(" ");

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {!done && (
        <motion.div
          key="orbital-loader"
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] isolate overflow-hidden bg-[#08090b] text-white"
          exit={{
            clipPath: "inset(0 0 100% 0)",
            opacity: 0,
            transition: {
              duration: still ? 0.2 : 0.95,
              ease: EASE,
            },
          }}
        >
          {/* Background */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,106,26,0.13),transparent_55%)]" />

            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.15) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.15) 1px,transparent 1px)",
                backgroundSize: "75px 75px",
                maskImage:
                  "radial-gradient(ellipse at center,black,transparent 80%)",
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
          </div>

          {/* Particles */}
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-accent"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: 2,
                height: 2,
                boxShadow: "0 0 10px rgba(255,106,26,.8)",
              }}
              animate={
                still
                  ? { opacity: 0.4 }
                  : {
                      y: [0, -22, 0],
                      opacity: [0.1, 0.8, 0.1],
                    }
              }
              transition={{
                duration: 3 + p.delay,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Header */}
          <header className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between p-6 sm:p-10">
            <div className="font-mono text-[10px] uppercase tracking-[.25em] text-white/40 sm:text-xs">
              <span className="text-white">
                {first}
                <span className="text-accent">.</span>
                {rest.join(" ")}
              </span>
              <span className="mx-2 text-white/20">/</span>
              Digital Portfolio
            </div>

            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.2em] text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_#ff6a1a]" />
              Online
            </div>
          </header>

          {/* Main scene */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="relative flex aspect-square w-[min(78vw,480px)] items-center justify-center"
              style={{ perspective: "1200px" }}
            >
              {/* Ground glow */}
              <motion.div
                className="absolute bottom-[12%] left-[15%] h-[20%] w-[70%] rounded-full bg-accent/20 blur-[75px]"
                animate={
                  still
                    ? { opacity: 0.5 }
                    : {
                        scaleX: [0.8, 1.2, 0.8],
                        opacity: [0.25, 0.65, 0.25],
                      }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Outer architectural frame */}
              <motion.div
                className="absolute inset-[10%] border border-white/10"
                style={{
                  transform: "rotateX(65deg) rotateZ(45deg)",
                }}
                animate={still ? {} : { rotateZ: [45, 405] }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Secondary frame */}
              <motion.div
                className="absolute inset-[19%] rounded-full border border-accent/20"
                style={{
                  transform: "rotateX(65deg)",
                }}
                animate={still ? {} : { rotateZ: [0, -360] }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Monolith */}
              <motion.div
                className="relative z-10 h-[62%] w-[39%]"
                style={{
                  transformStyle: "preserve-3d",
                }}
                initial={
                  still
                    ? false
                    : {
                        opacity: 0,
                        y: 60,
                        rotateX: 15,
                        scale: 0.8,
                      }
                }
                animate={{
                  opacity: 1,
                  y: still ? 0 : [0, -10, 0],
                  rotateX: still ? 0 : [0, 4, 0, -4, 0],
                  rotateY: still ? 0 : [0, 8, 0, -8, 0],
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 1 },
                  scale: { duration: 1.2 },
                  y: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotateX: {
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotateY: {
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                {/* Back shadow */}
                <div
                  className="absolute inset-0 rounded-sm bg-black shadow-[25px_30px_60px_rgba(0,0,0,.8)]"
                  style={{
                    transform: "translateZ(-18px) translateX(15px)",
                  }}
                />

                {/* Main front surface */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-sm border border-white/20 bg-gradient-to-br from-[#333438] via-[#151619] to-[#08090b]"
                  style={{
                    transform: "translateZ(16px)",
                    boxShadow:
                      "inset 12px 0 25px rgba(255,255,255,.08), inset -15px 0 25px rgba(0,0,0,.6), 0 0 50px rgba(255,106,26,.08)",
                  }}
                >
                  {/* Metallic reflection */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/70" />

                  {/* Architectural lines */}
                  <div className="absolute left-[14%] top-0 h-full w-px bg-white/10" />
                  <div className="absolute right-[14%] top-0 h-full w-px bg-white/10" />

                  {/* Logo section */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div
                      className="relative grid h-20 w-20 place-items-center rounded-2xl border border-accent/40 bg-black/30 shadow-[0_0_35px_rgba(255,106,26,.12)] backdrop-blur-xl sm:h-24 sm:w-24"
                      animate={still ? {} : { y: [0, -5, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <div className="absolute inset-2 rounded-xl border border-white/10" />

                      <img
                        src={profile.logo}
                        alt=""
                        width={80}
                        height={80}
                        className="relative z-10 h-12 w-12 rounded-xl object-contain sm:h-14 sm:w-14"
                      />

                      <span className="absolute -bottom-2 h-1 w-7 rounded-full bg-accent shadow-[0_0_12px_3px_rgba(255,106,26,.5)]" />
                    </motion.div>

                    <div className="mt-8 text-center">
                      <p className="font-mono text-[8px] uppercase tracking-[.35em] text-white/40">
                        Designed by
                      </p>
                      <p className="mt-2 text-[10px] font-medium uppercase tracking-[.2em] text-white/80">
                        {first} {rest[0] ?? ""}
                      </p>
                    </div>
                  </div>

                  {/* Scanning light */}
                  <motion.div
                    className="absolute left-0 h-[2px] w-full bg-accent shadow-[0_0_15px_4px_rgba(255,106,26,.35)]"
                    animate={
                      still ? { top: "50%" } : { top: ["0%", "100%", "0%"] }
                    }
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  {/* Top highlight */}
                  <div className="absolute inset-x-0 top-0 h-px bg-white/60" />

                  {/* Orange edge */}
                  <div className="absolute bottom-0 right-0 top-0 w-[2px] bg-accent shadow-[0_0_15px_3px_rgba(255,106,26,.4)]" />
                </div>

                {/* Left metallic side */}
                <div
                  className="absolute inset-y-0 left-0 w-[32px] origin-left border border-white/10 bg-gradient-to-r from-[#090909] via-[#4a4a4a] to-[#151515]"
                  style={{
                    transform: "rotateY(-90deg) translateX(-16px)",
                  }}
                />

                {/* Right metallic side */}
                <div
                  className="absolute inset-y-0 right-0 w-[32px] origin-right border border-white/10 bg-gradient-to-l from-[#080808] via-[#343434] to-[#151515]"
                  style={{
                    transform: "rotateY(90deg) translateX(16px)",
                  }}
                />

                {/* Top metallic edge */}
                <div
                  className="absolute inset-x-0 top-0 h-[32px] origin-top border border-white/10 bg-gradient-to-b from-[#777] to-[#161616]"
                  style={{
                    transform: "rotateX(90deg) translateY(-16px)",
                  }}
                />

                {/* Bottom metallic edge */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[32px] origin-bottom border border-white/10 bg-gradient-to-t from-[#080808] to-[#383838]"
                  style={{
                    transform: "rotateX(-90deg) translateY(16px)",
                  }}
                />
              </motion.div>

              {/* Floating side panels */}
              <motion.div
                className="absolute left-[7%] top-[25%] h-[28%] w-[12%] border border-white/20 bg-white/[0.04] backdrop-blur-md"
                style={{
                  transform: "rotateY(-30deg) rotateX(15deg)",
                }}
                animate={still ? {} : { y: [0, -12, 0], x: [0, -5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.div
                className="absolute bottom-[22%] right-[7%] h-[23%] w-[12%] border border-accent/30 bg-accent/[0.06] backdrop-blur-md"
                style={{
                  transform: "rotateY(30deg) rotateX(-15deg)",
                }}
                animate={still ? {} : { y: [0, 12, 0], x: [0, 5, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Orange light beam */}
              <motion.div
                className="absolute left-[-15%] top-1/2 h-px w-[130%] bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_15px_3px_rgba(255,106,26,.4)]"
                animate={still ? { opacity: 0.5 } : { opacity: [0.1, 1, 0.1] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>

          {/* Left technical details */}
          <div className="absolute left-8 top-1/2 hidden -translate-y-1/2 flex-col gap-3 font-mono text-[9px] uppercase tracking-[.2em] text-white/25 lg:flex">
            <span>Object / 001</span>
            <span className="text-accent">Monolith</span>
            <span>Material / Metal</span>
            <span>Depth / Active</span>
          </div>

          {/* Right technical details */}
          <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-3 font-mono text-[9px] uppercase tracking-[.2em] text-white/25 lg:flex">
            <span>Visual Engine</span>
            <span className="text-accent">Rendering</span>
            <span>3D Composition</span>
            <span>Web / 2026</span>
          </div>

          {/* Footer */}
          <footer className="absolute bottom-0 left-0 right-0 z-30 p-6 sm:p-10">
            <div className="mx-auto max-w-5xl">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="mb-2 font-mono text-[9px] uppercase tracking-[.3em] text-white/30">
                    A new perspective
                  </p>

                  <AnimatePresence mode="wait">
                    <motion.p
                      key={statusFor(progress)}
                      initial={still ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="text-sm text-white/80 sm:text-base"
                    >
                      {statusFor(progress)}
                      <span className="text-accent">.</span>
                    </motion.p>
                  </AnimatePresence>
                </div>

                <p className="font-mono text-5xl font-light tracking-tighter tabular-nums sm:text-7xl">
                  {String(progress).padStart(2, "0")}
                  <span className="text-accent">%</span>
                </p>
              </div>

              <div className="relative h-[2px] overflow-hidden bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-accent shadow-[0_0_15px_rgba(255,106,26,.8)]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25 }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[8px] uppercase tracking-[.2em] text-white/25 sm:text-[9px]">
                <span>{profile.name} / Portfolio</span>
                <span>Less, but better.</span>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
