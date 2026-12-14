"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], [data-cursor]";

const TRAIL_COUNT = 5;

export default function Cursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (
      !fine ||
      reduced ||
      !cursor.current ||
      !core.current ||
      !orbit.current ||
      !label.current
    )
      return;

    document.documentElement.classList.add("has-cursor");

    const el = cursor.current;
    const center = core.current;
    const ring = orbit.current;
    const text = label.current;

    let tx = -100;
    let ty = -100;
    let x = -100;
    let y = -100;

    let visible = false;
    let hovering = false;
    let pressed = false;
    let velocity = 0;
    let rotation = 0;

    let hoverTarget: Element | null = null;
    let cursorText = "";

    const particles = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -100,
      y: -100,
    }));

    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;

      if (!visible) {
        x = tx;
        y = ty;

        particles.forEach((p) => {
          p.x = tx;
          p.y = ty;
        });

        visible = true;
      }

      const target = e.target as Element | null;

      hoverTarget = target?.closest(INTERACTIVE) ?? null;
      hovering = !!hoverTarget;

      cursorText =
        hoverTarget?.closest("[data-cursor]")?.getAttribute("data-cursor") ||
        "";
    };

    const onDown = () => {
      pressed = true;
    };

    const onUp = () => {
      pressed = false;
    };

    const onLeave = () => {
      visible = false;
    };

    const onEnter = () => {
      visible = true;
    };

    const animate = () => {
      const oldX = x;
      const oldY = y;

      let gx = tx;
      let gy = ty;

      // Magnetic movement
      if (hoverTarget) {
        const rect = hoverTarget.getBoundingClientRect();

        if (rect.width < 350 && rect.height < 150) {
          gx += (rect.left + rect.width / 2 - tx) * 0.18;
          gy += (rect.top + rect.height / 2 - ty) * 0.18;
        }
      }

      x += (gx - x) * 0.2;
      y += (gy - y) * 0.2;

      const dx = x - oldX;
      const dy = y - oldY;

      const speed = Math.min(Math.hypot(dx, dy), 30);

      velocity += (speed - velocity) * 0.12;
      rotation += velocity * 0.8;

      const opacity = visible ? 1 : 0;

      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

      el.style.opacity = String(opacity);

      // Orbital rings
      const scale = pressed ? 0.75 : hovering ? 1.3 : 1;

      ring.style.transform = `rotate(${rotation}deg) scale(${scale})`;

      ring.style.borderColor = hovering
        ? "rgba(255,106,26,.9)"
        : "rgba(255,255,255,.5)";

      // Core energy
      center.style.transform = `scale(${pressed ? 0.65 : hovering ? 1.5 : 1})`;

      center.style.opacity = String(opacity);

      // Label
      const showText = hovering && !!cursorText;

      text.textContent = cursorText;
      text.style.opacity = showText && visible ? "1" : "0";

      text.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

      // Particle trail
      let leaderX = x;
      let leaderY = y;

      particles.forEach((p, i) => {
        p.x += (leaderX - p.x) * 0.32;
        p.y += (leaderY - p.y) * 0.32;

        const dot = dots.current[i];

        if (dot) {
          const scale = 1 - i / TRAIL_COUNT;

          dot.style.transform =
            `translate3d(${p.x}px, ${p.y}px, 0) ` +
            `translate(-50%, -50%) scale(${scale})`;

          dot.style.opacity =
            visible && !hovering ? String(0.6 - i * 0.1) : "0";
        }

        leaderX = p.x;
        leaderY = p.y;
      });

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);

    window.addEventListener("pointermove", onMove, {
      passive: true,
    });

    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("blur", onLeave);

    document.documentElement.addEventListener("mouseleave", onLeave);

    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);

      document.documentElement.classList.remove("has-cursor");

      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onLeave);

      document.documentElement.removeEventListener("mouseleave", onLeave);

      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  const base = "pointer-events-none fixed left-0 top-0";

  return (
    <>
      {/* Particle trail */}
      {Array.from({ length: TRAIL_COUNT }, (_, i) => (
        <div
          key={i}
          ref={(node) => {
            dots.current[i] = node;
          }}
          className={`${base} z-[99996] h-1.5 w-1.5 rounded-full bg-[#ff6a1a]`}
          style={{
            opacity: 0,
            boxShadow: "0 0 12px #ff6a1a",
            willChange: "transform, opacity",
          }}
        />
      ))}

      {/* Main orbital system */}
      <div
        ref={cursor}
        aria-hidden="true"
        className={`${base} z-[99997] h-16 w-16`}
        style={{
          opacity: 0,
          willChange: "transform, opacity",
        }}
      >
        {/* Outer orbit */}
        <div
          ref={orbit}
          className="absolute inset-0 rounded-full"
          style={{
            border: "1px solid rgba(255,255,255,.5)",
            borderRightColor: "#ff6a1a",
            borderLeftColor: "#ff6a1a",
            boxShadow: "0 0 20px rgba(255,106,26,.12)",
            transition: "border-color .3s",
          }}
        >
          {/* Orbital particles */}
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#ff6a1a] shadow-[0_0_12px_#ff6a1a]" />

          <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white" />
        </div>

        {/* Inner orbit */}
        <div
          className="absolute inset-[10px] rounded-full"
          style={{
            border: "1px dashed rgba(255,106,26,.5)",
          }}
        />

        {/* Energy core */}
        <div
          ref={core}
          className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, white 0%, #ff6a1a 45%, transparent 100%)",
            boxShadow: "0 0 12px #ff6a1a, 0 0 30px rgba(255,106,26,.5)",
            transition: "transform .25s",
          }}
        />
      </div>

      {/* Hover label */}
      <div
        ref={label}
        aria-hidden="true"
        className={`${base} z-[99998] whitespace-nowrap rounded-full border border-[#ff6a1a]/40 bg-[#111]/90 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[.2em] text-white backdrop-blur-xl`}
        style={{
          opacity: 0,
          color: "#ff8b48",
          boxShadow: "0 0 25px rgba(255,106,26,.12)",
          willChange: "transform, opacity",
        }}
      />
    </>
  );
}
