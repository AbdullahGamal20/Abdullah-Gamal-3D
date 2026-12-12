"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import type { Theme } from "../ThemeProvider";
import { palettes, type Palette } from "./palettes";

const COLS = 140;
const ROWS = 60;
const WIDTH = 34;
const DEPTH = 16;

/** A field of points that rolls like a wave and swells under the cursor */
function WaveField({ p }: { p: Palette }) {
  const points = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(COLS * ROWS * 3);
    const colors = new Float32Array(COLS * ROWS * 3);
    const lime = new THREE.Color(p.a1);
    const aqua = new THREE.Color(p.a2);
    const c = new THREE.Color();
    for (let r = 0; r < ROWS; r++) {
      for (let col = 0; col < COLS; col++) {
        const i = (r * COLS + col) * 3;
        positions[i] = (col / (COLS - 1) - 0.5) * WIDTH;
        positions[i + 1] = 0;
        positions[i + 2] = (r / (ROWS - 1) - 0.5) * DEPTH;
        c.copy(lime).lerp(aqua, col / (COLS - 1));
        colors[i] = c.r;
        colors[i + 1] = c.g;
        colors[i + 2] = c.b;
      }
    }
    return { positions, colors };
  }, [p]);

  useFrame((state) => {
    const geo = points.current?.geometry;
    if (!geo) return;
    const t = state.clock.elapsedTime;
    const px = state.pointer.x * WIDTH * 0.5;
    const arr = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      const x = arr[i];
      const z = arr[i + 2];
      const d = Math.abs(x - px);
      arr[i + 1] =
        Math.sin(x * 0.35 + t * 0.9) * 0.45 +
        Math.cos(z * 0.55 + t * 0.7) * 0.35 +
        Math.exp(-d * d * 0.05) * 0.9 * (Math.sin(z * 0.8 - t * 2) * 0.5 + 0.5);
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points} position={[0, -1.6, -3]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} vertexColors transparent opacity={p.footerPointOpacity} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Small chrome shapes drifting above the wave */
function Floaters({ p }: { p: Palette }) {
  const items = [
    { pos: [-6.5, 1.2, -2] as const, color: p.a1, kind: 0 },
    { pos: [6.8, 0.8, -1.5] as const, color: p.a2, kind: 1 },
    { pos: [2.8, 2.2, -4] as const, color: p.a3, kind: 2 },
  ];
  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={1.5}>
          <mesh position={[...it.pos]} scale={0.45}>
            {it.kind === 0 ? (
              <torusGeometry args={[1, 0.35, 24, 64]} />
            ) : it.kind === 1 ? (
              <icosahedronGeometry args={[1, 0]} />
            ) : (
              <octahedronGeometry args={[1, 0]} />
            )}
            <meshStandardMaterial color={it.color} emissive={it.color} emissiveIntensity={p.footerEmissive} metalness={p.footerMetal} roughness={0.25} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function CameraRig() {
  useFrame((state, delta) => {
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.8, 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 1.6 + state.pointer.y * 0.4, 2, delta);
    state.camera.lookAt(0, -0.5, -3);
  });
  return null;
}

export default function FooterScene({ active, theme }: { active: boolean; theme: Theme }) {
  const p = palettes[theme];
  return (
    <Canvas
      camera={{ position: [0, 1.6, 6], fov: 50 }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
    >
      <fog attach="fog" args={[p.bg, p.footerFogNear, 22]} />
      <ambientLight intensity={p.footerAmbient} />
      <pointLight position={[4, 4, 3]} intensity={40} color={p.light1} />
      <pointLight position={[-4, 3, 2]} intensity={30} color={p.light2} />
      <WaveField p={p} />
      <Floaters p={p} />
      <CameraRig />
    </Canvas>
  );
}
