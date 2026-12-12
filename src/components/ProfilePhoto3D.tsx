"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { profile } from "@/data/portfolio";

export default function ProfilePhoto3D() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [src, setSrc] = useState(profile.photo);

  useEffect(() => {
    const img = imgRef.current;

    if (img?.complete && img.naturalWidth === 0) {
      setSrc(profile.photoFallback);
    }
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), {
    stiffness: 80,
    damping: 22,
  });

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 80,
    damping: 22,
  });

  const imageY = useSpring(0, { stiffness: 80, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
    imageY.set(y * -8);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    imageY.set(0);
  }

  return (
    <div className="relative mx-auto w-full max-w-[460px] px-6">
      {/* Ambient Light */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

      {/* Background Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute -right-4 top-16 h-[370px] w-[370px] rounded-full border border-white/[0.055]"
      >
        <div className="absolute left-[18%] top-[8%] h-2 w-2 rounded-full bg-accent/70 shadow-[0_0_20px_#ff5b00]" />
      </motion.div>

      {/* Secondary Ring */}
      <div className="pointer-events-none absolute -right-1 top-24 h-[320px] w-[320px] rounded-full border border-dashed border-accent/[0.12]" />

      {/* Top Metadata */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="relative z-20 mb-7 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-8 bg-accent" />
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/45">
            The Human Behind The Code
          </span>
        </div>

        <span className="font-mono text-[9px] tracking-widest text-white/25">
          01 / 04
        </span>
      </motion.div>

      {/* Main Visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 1.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1400,
        }}
        className="relative z-10 mx-auto w-full max-w-[350px]"
      >
        {/* Outer Geometric Frame */}
        <div
          className="absolute -inset-[1px] bg-gradient-to-br from-accent/70 via-white/10 to-transparent"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 91%, 91% 100%, 0 100%)",
          }}
        />

        {/* Offset Background Layer */}
        <div
          className="absolute -inset-3 translate-x-3 translate-y-3 border border-accent/25"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 91%, 91% 100%, 0 100%)",
          }}
        />

        {/* Image */}
        <div
          className="group relative aspect-[4/5] overflow-hidden bg-[#171717]"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 91%, 91% 100%, 0 100%)",
          }}
        >
          <motion.div style={{ y: imageY }} className="absolute -inset-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              src={src}
              alt="Portrait of Abdullah Gamal"
              onError={() => setSrc(profile.photoFallback)}
              draggable={false}
              className="h-full w-full object-cover object-[50%_18%] transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
            />
          </motion.div>

          {/* Cinematic Image Treatment */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-transparent" />

          {/* Subtle Orange Light */}
          <div className="absolute -right-16 top-1/4 h-64 w-32 rotate-12 bg-accent/10 blur-[65px]" />

          {/* Top Status */}
          <div className="absolute right-5 top-5 flex items-center gap-2.5 border border-white/15 bg-black/40 px-3.5 py-2.5 backdrop-blur-xl">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                profile.available ? "bg-accent" : "bg-white/40"
              }`}
            />

            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/85">
              {profile.available ? "Available" : "Busy"}
            </span>
          </div>

          {/* Minimal Top Index */}
          <div className="absolute left-6 top-6">
            <span className="font-mono text-[9px] tracking-[0.25em] text-white/60">
              A / 001
            </span>
          </div>

          {/* Bottom Caption */}
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-accent" />
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/65">
                Based in
              </span>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-semibold tracking-tight text-white">
                  {profile.location}
                </p>

                <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                  Egypt · Available Worldwide
                </p>
              </div>

              <span className="text-2xl font-light text-accent">↗</span>
            </div>
          </div>

          {/* Edge Detail */}
          <div className="absolute bottom-0 right-0 h-20 w-[2px] bg-accent shadow-[0_0_18px_#ff5b00]" />
        </div>

        {/* Floating Technical Detail */}
        <motion.div
          animate={{ y: [0, -9, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-12 top-[34%] hidden items-center gap-3 border border-white/10 bg-[#111]/90 px-3 py-3 backdrop-blur-xl sm:flex"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/30">
            <span className="text-sm text-accent">✳</span>
          </div>

          <div>
            <p className="font-mono text-[8px] uppercase tracking-widest text-white/35">
              Creative
            </p>
            <p className="mt-1 font-mono text-[9px] text-white/80">Mindset</p>
          </div>
        </motion.div>

        {/* Floating Coordinates */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-10 bottom-[25%] hidden border border-white/10 bg-[#111]/90 px-3 py-3 backdrop-blur-xl sm:block"
        >
          <p className="font-mono text-[8px] uppercase tracking-widest text-white/35">
            Status
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[9px] text-white/80">Online</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Information */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="relative z-10 mx-auto mt-9 flex max-w-[350px] items-center justify-between border-t border-white/10 pt-5"
      >
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
            Digital Identity
          </p>
          <p className="mt-1 text-xs text-white/70">Designed to create.</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-px w-7 bg-accent" />
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/45">
            Explore
          </span>
        </div>
      </motion.div>
    </div>
  );
}
