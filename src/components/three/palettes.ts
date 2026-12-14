import type { Theme } from "../ThemeProvider";

/** Colors and material settings for the WebGL scenes, one set per theme */
export const palettes = {
  dark: {
    bg: "#0a0a0a",
    a1: "#ff6a1a",
    a2: "#ff9a3d",
    a3: "#ffc08f",
    wire: "#ff6a1a",
    wireOpacity: 0.18,
    ambient: 0.55,
    light1: "#ff6a1a",
    light2: "#ffb27a",
    former1: "#ff6a1a",
    former2: "#fff1e0",
    former3: "#ff9a3d",
    sparkle: "#ff9a4d",
    sparkleOpacity: 0.6,
    footerAmbient: 0.4,
    footerEmissive: 0.5,
    footerMetal: 0.8,
    footerPointOpacity: 1,
    footerFogNear: 6,
  },
  light: {
    bg: "#f6f1e8",
    a1: "#e8590c",
    a2: "#ff8a3d",
    a3: "#0a0a0a",
    wire: "#0a0a0a",
    wireOpacity: 0.22,
    ambient: 1,
    light1: "#ff7a1f",
    light2: "#ffd0a8",
    former1: "#ff7a1f",
    former2: "#ffffff",
    former3: "#ffb27a",
    sparkle: "#0a0a0a",
    sparkleOpacity: 0.5,
    footerAmbient: 1,
    footerEmissive: 0.15,
    footerMetal: 0.4,
    footerPointOpacity: 0.95,
    footerFogNear: 6,
  },
} as const;

export type Palette = (typeof palettes)[Theme];
