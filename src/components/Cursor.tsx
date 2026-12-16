"use client";

import { useEffect, useRef } from "react";

const SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor]';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!finePointer || reducedMotion) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const root = document.documentElement;
    root.classList.add("nexus-cursor-enabled");

    let mouseX = -100;
    let mouseY = -100;
    let x = mouseX;
    let y = mouseY;
    let previousX = x;
    let previousY = y;
    let target: HTMLElement | null = null;
    let raf = 0;

    const move = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      const element = (event.target as HTMLElement).closest(
        SELECTOR,
      ) as HTMLElement | null;

      if (element !== target) {
        target = element;

        const label =
          element?.getAttribute("data-cursor") || (element ? "EXPLORE" : "");

        cursor.dataset.label = label;
        cursor.classList.toggle("is-hovering", !!element);
      }
    };

    const down = () => cursor.classList.add("is-pressed");
    const up = () => cursor.classList.remove("is-pressed");

    const animate = () => {
      x += (mouseX - x) * 0.2;
      y += (mouseY - y) * 0.2;

      const dx = x - previousX;
      const dy = y - previousY;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      cursor.style.setProperty("--direction", `${angle}deg`);

      previousX = x;
      previousY = y;

      raf = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);

    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      root.classList.remove("nexus-cursor-enabled");
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        @media (hover: hover) and (pointer: fine) {
          html.nexus-cursor-enabled,
          html.nexus-cursor-enabled body,
          html.nexus-cursor-enabled body * {
            cursor: none !important;
          }
        }

        .nexus-cursor {
          --accent: #ff6a1a;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 999999;
          pointer-events: none;
          width: 0;
          height: 0;
          will-change: transform;
        }

        .nexus-pointer {
          position: absolute;
          width: 34px;
          height: 34px;
          top: -17px;
          left: -17px;
          transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .nexus-pointer svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .nexus-arrow {
          fill: var(--accent);
          filter: drop-shadow(0 0 5px #ff6a1a99);
        }

        .nexus-outline {
          fill: none;
          stroke: var(--accent);
          stroke-width: 1;
          stroke-linejoin: bevel;
        }

        .nexus-bracket {
          position: absolute;
          width: 7px;
          height: 7px;
          border-color: var(--accent);
          border-style: solid;
          opacity: 0.8;
          transition: all 0.3s ease;
        }

        .nexus-tl {
          top: -8px;
          left: -8px;
          border-width: 1px 0 0 1px;
        }

        .nexus-tr {
          top: -8px;
          right: -8px;
          border-width: 1px 1px 0 0;
        }

        .nexus-bl {
          bottom: -8px;
          left: -8px;
          border-width: 0 0 1px 1px;
        }

        .nexus-br {
          bottom: -8px;
          right: -8px;
          border-width: 0 1px 1px 0;
        }

        .nexus-core {
          position: absolute;
          width: 4px;
          height: 4px;
          top: 50%;
          left: 50%;
          background: #fff;
          transform: translate(-50%, -50%);
          box-shadow:
            0 0 8px var(--accent),
            0 0 15px var(--accent);
        }

        .nexus-label {
          position: absolute;
          left: 25px;
          top: 20px;
          padding: 7px 9px;
          border: 1px solid #ff6a1a55;
          background: rgba(12, 12, 12, 0.88);
          color: var(--accent);
          font: 600 9px/1 monospace;
          letter-spacing: 1.8px;
          white-space: nowrap;
          opacity: 0;
          transform: translateY(6px);
          transition: 0.25s ease;
        }

        .nexus-label::before {
          content: "";
          display: inline-block;
          width: 4px;
          height: 4px;
          margin-right: 7px;
          background: var(--accent);
          vertical-align: 1px;
        }

        .nexus-cursor.is-hovering .nexus-pointer {
          transform: scale(1.3) rotate(45deg);
        }

        .nexus-cursor.is-hovering .nexus-bracket {
          width: 10px;
          height: 10px;
          opacity: 1;
        }

        .nexus-cursor.is-hovering .nexus-label {
          opacity: 1;
          transform: translateY(0);
        }

        .nexus-cursor.is-pressed .nexus-pointer {
          transform: scale(0.75) rotate(45deg);
        }

        .nexus-cursor.is-pressed .nexus-arrow {
          fill: #fff;
        }

        @media (hover: none),
          (pointer: coarse),
          (prefers-reduced-motion: reduce) {
          .nexus-cursor {
            display: none;
          }
        }
      `}</style>

      <div ref={cursorRef} className="nexus-cursor">
        <div className="nexus-pointer">
          <svg viewBox="0 0 34 34">
            <path className="nexus-outline" d="M17 1 L33 17 L17 33 L1 17 Z" />
            <path className="nexus-arrow" d="M17 10 L24 17 L17 24 L10 17 Z" />
          </svg>

          <span className="nexus-core" />
        </div>

        <span className="nexus-bracket nexus-tl" />
        <span className="nexus-bracket nexus-tr" />
        <span className="nexus-bracket nexus-bl" />
        <span className="nexus-bracket nexus-br" />

        <span className="nexus-label">
          <span className="nexus-label-text">EXPLORE</span>
        </span>
      </div>
    </>
  );
}
