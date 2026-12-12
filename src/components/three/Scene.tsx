"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  AdaptiveDpr,
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import type { Theme } from "../ThemeProvider";
import { palettes, type Palette } from "./palettes";

/** 0 → 1 progress of the page scroll */
function getScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? THREE.MathUtils.clamp(window.scrollY / max, 0, 1) : 0;
}

/** Deterministic pseudo random so SSR/CSR and re-renders stay stable */
function seeded(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function Orbiters({ p, count = 16 }: { p: Palette; count?: number }) {
  const group = useRef<THREE.Group>(null);

  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = 2.6 + seeded(i + 1) * 1.6;
        const theta = seeded(i + 11) * Math.PI * 2;
        const phi = Math.acos(2 * seeded(i + 23) - 1);
        return {
          position: new THREE.Vector3(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi),
          ),
          scale: 0.08 + seeded(i + 37) * 0.16,
          kind: i % 3,
          color: [p.a1, p.a2, p.a3][i % 3],
        };
      }),
    [count, p],
  );

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x += delta * 0.04;
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <Float key={i} speed={1.5} rotationIntensity={1.2} floatIntensity={1.2}>
          <mesh position={it.position} scale={it.scale}>
            {it.kind === 0 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : it.kind === 1 ? (
              <icosahedronGeometry args={[1, 0]} />
            ) : (
              <tetrahedronGeometry args={[1.2, 0]} />
            )}
            <meshStandardMaterial
              color={it.color}
              metalness={0.9}
              roughness={0.2}
              emissive={it.color}
              emissiveIntensity={0.35}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Hero({ p }: { p: Palette }) {
  const root = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.Mesh>(null);
  const viewport = useThree((s) => s.viewport);

  // Stays smaller on phones so it never swallows the text
  const base = Math.min(1, viewport.width / 7);

  useFrame((state, delta) => {
    if (!root.current) return;
    const p = getScrollProgress();
    const t = state.clock.elapsedTime;
    const wide = viewport.width > 6;

    // The object drifts left/right as you move through the sections
    const targetX = wide ? Math.sin(p * Math.PI * 4 + 0.4) * viewport.width * 0.26 + viewport.width * 0.16 : 0;
    const targetY = wide ? Math.cos(p * Math.PI * 3) * 0.7 : 1.4 - p * 1.2;
    const targetScale = base * (1.15 - p * 0.35);

    root.current.position.x = THREE.MathUtils.damp(root.current.position.x, targetX, 3, delta);
    root.current.position.y = THREE.MathUtils.damp(root.current.position.y, targetY, 3, delta);
    const s = THREE.MathUtils.damp(root.current.scale.x, targetScale, 3, delta);
    root.current.scale.setScalar(s);

    // scroll adds spin, mouse adds a gentle tilt
    root.current.rotation.y = THREE.MathUtils.damp(
      root.current.rotation.y,
      p * Math.PI * 4 + state.pointer.x * 0.5,
      2.5,
      delta,
    );
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -state.pointer.y * 0.35, 2.5, delta);

    if (knot.current) {
      knot.current.rotation.z = t * 0.15;
    }
    if (cage.current) {
      cage.current.rotation.x = -t * 0.1;
      cage.current.rotation.y = t * 0.14;
    }
  });

  return (
    <group ref={root}>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1, 0.34, 256, 40, 2, 3]} />
          <MeshDistortMaterial
            color={p.knot}
            distort={0.24}
            speed={1.6}
            metalness={p.knotMetal}
            roughness={p.knotRough}
            envMapIntensity={p.knotEnv}
          />
        </mesh>
      </Float>

      {/* wireframe cage */}
      <mesh ref={cage} scale={1.9}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color={p.wire} wireframe transparent opacity={p.wireOpacity} />
      </mesh>

      <Orbiters p={p} />
    </group>
  );
}

function CameraRig() {
  useFrame((state, delta) => {
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.5, 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.35, 2, delta);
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
      <fog attach="fog" args={[p.bg, 9, 22]} />

      <ambientLight intensity={p.ambient} />
      <pointLight position={[6, 4, 4]} intensity={60} color={p.light1} />
      <pointLight position={[-6, -3, 3]} intensity={45} color={p.light2} />

      {/* Procedural studio lighting: no external HDR download needed */}
      <Environment key={theme} resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={3} position={[-5, 1, 2]} scale={4} color={p.former1} />
        <Lightformer form="ring" intensity={3} position={[5, -1, 2]} scale={4} color={p.former2} />
        <Lightformer form="rect" intensity={2} position={[0, -4, 4]} scale={[10, 2, 1]} color={p.former3} />
      </Environment>

      <Hero p={p} />
      <Sparkles count={110} scale={[16, 10, 8]} size={2.2} speed={0.25} opacity={p.sparkleOpacity} color={p.sparkle} />
      <CameraRig />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
