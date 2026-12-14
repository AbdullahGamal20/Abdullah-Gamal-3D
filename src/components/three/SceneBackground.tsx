"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useTheme } from "../ThemeProvider";

// WebGL only exists in the browser, so the scene is loaded client-side only.
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => null,
});

export default function SceneBackground() {
  const { theme } = useTheme();
  // On the home page the hero room already shows the character, so the background one waits until you scroll past it
  const home = usePathname() === "/";
  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${theme === "light" ? "opacity-70" : "opacity-90"}`}>
      <Scene theme={theme} home={home} />
      {/* soft vignette keeps text readable over the 3D object */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--vignette)_115%)]" />
    </div>
  );
}
