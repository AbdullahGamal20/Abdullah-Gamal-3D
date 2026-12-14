"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { Theme } from "../ThemeProvider";
import { palettes } from "./palettes";
import { Character } from "./Character";

function CameraRig() {
  useFrame((state, delta) => {
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.35, 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.25, 2, delta);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene({ theme, home }: { theme: Theme; home: boolean }) {
  const p = palettes[theme];
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={p.ambient} />
      {/* warm key light from the front-right, coral rim from the back-left */}
      <directionalLight position={[3, 4, 6]} intensity={2.2} color="#fff1dc" />
      <pointLight position={[-5, 2, -2]} intensity={60} color={p.light2} />
      <pointLight position={[5, -2, 3]} intensity={35} color={p.light1} />

      {/* Procedural studio lighting: no external HDR download needed */}
      <Environment key={theme} resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2.5} position={[-5, 1, 2]} scale={4} color={p.former1} />
        <Lightformer form="ring" intensity={2.5} position={[5, -1, 2]} scale={4} color={p.former2} />
        <Lightformer form="rect" intensity={2} position={[0, -4, 4]} scale={[10, 2, 1]} color={p.former3} />
      </Environment>

      <Character p={p} home={home} />
      <Sparkles count={90} scale={[16, 10, 8]} size={2.2} speed={0.25} opacity={p.sparkleOpacity} color={p.sparkle} />
      <CameraRig />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
