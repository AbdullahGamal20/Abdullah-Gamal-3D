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
    <div aria-hidden className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${theme === "light" ? "opacity-30" : "opacity-55"}`}>
      <Scene theme={theme} />
      {/* soft vignette keeps text readable over the 3D object */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--vignette)_100%)]" />
    </div>
  );
}
