"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** Cycles through words in an outlined style. All words share one grid cell, so the heading never changes width. */
export default function RotatingWord({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval, reduce]);

  return (
    <span aria-hidden className="relative inline-grid overflow-hidden align-bottom">
      {/* invisible copies reserve the width of the longest word */}
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1 pb-[0.06em]">
          {w}.
        </span>
      ))}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "105%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-105%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="col-start-1 row-start-1 whitespace-nowrap pb-[0.06em]"
        >
          <span className="text-stroke">{words[i]}</span>
          <span className="text-accent">.</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
