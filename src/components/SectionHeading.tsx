"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

/** Rule that draws itself in with "(01)" and the section name, then a giant headline */
export default function SectionHeading({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <motion.div
        aria-hidden
        className="rule-draw"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <Reveal>
        <div className="flex items-center justify-between pt-4 font-mono text-xs uppercase tracking-[0.2em]">
          <span className="text-accent">({index})</span>
          <span className="text-white/50">{label}</span>
        </div>
        <h2 className="display mt-8 max-w-5xl text-[clamp(2.75rem,7vw,5.5rem)]">{children}</h2>
      </Reveal>
    </div>
  );
}
