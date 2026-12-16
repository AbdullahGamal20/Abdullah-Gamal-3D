"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Props = { light: boolean };

const WRAP = 90; // clouds loop over this width, well outside the visible area

/** Small deterministic RNG so the sky looks the same on every load */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A lumpy, soft-edged white puff drawn on a canvas: no image files needed */
function makePuffTexture() {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const r = rng(7);

  for (let i = 0; i < 10; i++) {
    const x = size / 2 + (r() - 0.5) * size * 0.46;
    const y = size / 2 + (r() - 0.5) * size * 0.26;
    const rad = size * (0.16 + r() * 0.16);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, "rgba(255,255,255,0.9)");
    g.addColorStop(0.5, "rgba(255,255,255,0.6)");
    g.addColorStop(0.85, "rgba(255,255,255,0.12)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // fade every edge to nothing so puffs never show a hard border
  ctx.globalCompositeOperation = "destination-in";
  const mask = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.1,
    size / 2,
    size / 2,
    size / 2,
  );
  mask.addColorStop(0, "rgba(0,0,0,1)");
  mask.addColorStop(0.75, "rgba(0,0,0,0.85)");
  mask.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

type Puff = {
  x: number;
  y: number;
  z: number;
  s: number;
  rot: number;
  spin: number;
  speed: number;
  phase: number;
};

// Three layers: far = hazy and high, mid = body of the sky, near = a big dark cloud bank along the bottom
const LAYERS = [
  {
    z: -14,
    y: [0, 7],
    size: [3.5, 6],
    clusters: 6,
    per: 13,
    speed: 0.12,
    tone: 0.55,
  },
  {
    z: -9,
    y: [-3, 3.5],
    size: [3, 5.5],
    clusters: 6,
    per: 13,
    speed: 0.22,
    tone: 0.4,
  },
  {
    z: -5,
    y: [-6, -3.2],
    size: [5, 8],
    clusters: 6,
    per: 11,
    speed: 0.38,
    tone: 0.15,
  },
];

export default function CloudField({ light }: Props) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const texture = useMemo(() => makePuffTexture(), []);
  useEffect(() => () => texture.dispose(), [texture]);

  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  const { puffs, tones } = useMemo(() => {
    const r = rng(42);
    const puffs: Puff[] = [];
    const tones: number[] = [];
    for (const L of LAYERS) {
      for (let k = 0; k < L.clusters; k++) {
        const cx = (k / L.clusters) * WRAP - WRAP / 2 + (r() - 0.5) * 3;
        const cy = L.y[0] + r() * (L.y[1] - L.y[0]);
        for (let j = 0; j < L.per; j++) {
          // puffs pile up in a dome: wide at the base, narrower toward the top
          const dy = r() * 2.2 - 0.4;
          const spread = 7.5 * (1 - dy / 3.4);
          const px = cx + (r() - 0.5) * spread;
          puffs.push({
            x: px,
            y: cy + dy,
            z: L.z + (r() - 0.5) * 2,
            s: L.size[0] + r() * (L.size[1] - L.size[0]),
            rot: r() * Math.PI * 2,
            spin: (r() - 0.5) * 0.03,
            speed: L.speed * (0.85 + r() * 0.3),
            phase: r() * Math.PI * 2,
          });
          // the top of a cloud catches the light, its belly stays dark
          tones.push(
            Math.min(1, Math.max(0, L.tone + (r() - 0.5) * 0.25 + dy * 0.24)),
          );
        }
      }
    }
    return { puffs, tones };
  }, []);

  // colours: smoky warm greys in dark mode, soft peach and cream in light mode
  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const ramp = light
      ? ["#ffffff", "#ffe6d0", "#ffc59a", "#ff9a3d"].map(
          (c) => new THREE.Color(c),
        )
      : ["#050403", "#0d0705", "#26110a", "#8a3310"].map(
          (c) => new THREE.Color(c),
        );
    const tmp = new THREE.Color();
    tones.forEach((t, i) => {
      // t in 0..1 walks along the ramp: 0 = darkest/cream, 1 = brightest orange
      const f = t * (ramp.length - 1);
      const a = Math.floor(f);
      const b = Math.min(ramp.length - 1, a + 1);
      tmp.copy(ramp[a]).lerp(ramp[b], f - a);
      m.setColorAt(i, tmp);
    });
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [tones, light]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      const x =
        ((((p.x + t * p.speed + WRAP / 2) % WRAP) + WRAP) % WRAP) - WRAP / 2;
      const breathe = 1 + Math.sin(t * 0.25 + p.phase) * 0.05;
      dummy.position.set(x, p.y + Math.sin(t * 0.18 + p.phase) * 0.3, p.z);
      dummy.rotation.set(0, 0, p.rot + t * p.spin);
      dummy.scale.setScalar(p.s * breathe);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, puffs.length]}
      frustumCulled={false}
    >
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={light ? 0.75 : 0.9}
        depthWrite={false}
        toneMapped={false}
      />
    </instancedMesh>
  );
}
