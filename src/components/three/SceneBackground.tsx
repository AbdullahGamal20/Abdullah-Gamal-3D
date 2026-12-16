"use client";

import dynamic from "next/dynamic";
import { useTheme } from "../ThemeProvider";

// WebGL only exists in the browser, so the scene is loaded client-side only.
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => null,
});

export default function SceneBackground() {
  const { theme } = useTheme();
  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${theme === "light" ? "opacity-70" : "opacity-80"}`}>
      {/* warm horizon glow behind the clouds */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_60%_at_50%_105%,color-mix(in_srgb,var(--color-accent)_16%,transparent),transparent_70%)]" />
      <Scene theme={theme} />
      {/* soft vignette keeps text readable over the clouds */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--vignette)_115%)]" />
      {/* keep the top of the viewport calm so headings stay crisp */}
      <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-ink via-ink/60 to-transparent" />
    </div>
  );
}
