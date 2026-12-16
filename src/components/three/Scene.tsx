"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { Theme } from "../ThemeProvider";
import { palettes } from "./palettes";
import CloudField from "./CloudField";

function CameraRig() {
  useFrame((state, delta) => {
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.35, 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.25, 2, delta);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene({ theme }: { theme: Theme }) {
  const p = palettes[theme];
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <CloudField light={theme === "light"} />
      <Sparkles count={90} scale={[16, 10, 8]} size={2.2} speed={0.25} opacity={p.sparkleOpacity} color={p.sparkle} />
      <CameraRig />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
