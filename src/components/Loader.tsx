"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/portfolio";

const EASE = [0.76, 0, 0.24, 1] as const;

function statusFor(p: number) {
  if (p < 35) return "Loading assets";
  if (p < 75) return "Warming up the 3D scene";
  if (p < 100) return "Almost there";
  return "Ready";
}

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Reset loader state on every full page load
    delete document.documentElement.dataset.loaded;

    document.body.style.overflow = "hidden";

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const duration = reduceMotion ? 500 : 1900;
    const start = performance.now();

    let ready = document.readyState === "complete";

    const onLoad = () => {
      ready = true;
    };

    if (!ready) {
      window.addEventListener("load", onLoad, { once: true });
    }

    let raf = 0;
    let timer = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);

      const value = ready ? eased * 100 : Math.min(eased * 100, 92);

      setProgress(Math.round(value));

      if (t >= 1 && ready) {
        setProgress(100);

        timer = window.setTimeout(() => {
          setDone(true);
        }, 450);

        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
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
          key="loader"
          className="loader fixed inset-0 z-[100] overflow-hidden"
          role="status"
          aria-label="Loading"
          exit={{
            opacity: 0,
            transition: {
              delay: 1.1,
              duration: 0.05,
            },
          }}
        >
          {/* Top curtain */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 border-b-2 border-accent bg-ink"
            exit={{
              y: "-101%",
              transition: {
                duration: 0.95,
                ease: EASE,
                delay: 0.15,
              },
            }}
          />

          {/* Bottom curtain */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 border-t-2 border-accent bg-ink"
            exit={{
              y: "101%",
              transition: {
                duration: 0.95,
                ease: EASE,
                delay: 0.15,
              },
            }}
          />

          {/* Loader content */}
          <motion.div
            className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10"
            exit={{
              opacity: 0,
              y: -24,
              transition: {
                duration: 0.35,
              },
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
              <span>
                {first}
                <span className="text-accent">.</span>
                {rest.join(" ")} — Portfolio
              </span>

              <span>{new Date().getFullYear()}</span>
            </div>

            {/* Logo animation */}
            <div className="grid place-items-center">
              <motion.div
                initial={{
                  scale: 0.6,
                  opacity: 0,
                  rotate: -90,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  rotate: 0,
                }}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative grid h-28 w-28 place-items-center sm:h-36 sm:w-36"
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-0 rounded-full border-2 border-dashed border-accent/60"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <motion.span
                  aria-hidden
                  className="absolute inset-3 rounded-full border border-line"
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <img
                  src={profile.logo}
                  alt=""
                  width={68}
                  height={68}
                  className="h-15 w-15 rounded-xl sm:h-16 sm:w-16"
                />
              </motion.div>
            </div>

            {/* Progress */}
            <div>
              <div className="flex items-end justify-between gap-4">
                <p className="display text-[clamp(5.5rem,24vw,17rem)] leading-[0.8] tabular-nums">
                  {String(progress).padStart(2, "0")}
                  <span className="text-accent">%</span>
                </p>

                <p className="pb-2 text-right font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 sm:pb-4">
                  {statusFor(progress)}
                </p>
              </div>

              {/* Progress bar */}
              <div className="mt-6 h-[3px] w-full bg-line">
                <div
                  className="h-full origin-left bg-accent"
                  style={{
                    transform: `scaleX(${progress / 100})`,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
