"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import type { Palette } from "./palettes";

/** 0 → 1 progress of the page scroll */
function getScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? THREE.MathUtils.clamp(window.scrollY / max, 0, 1) : 0;
}

// Taken from the photos: bald head, dark stubble, grey hoodie, steel watch
const SKIN = "#c68c66";
const SKIN_SHADE = "#b57650";
const STUBBLE = "#33241d";
const HOODIE = "#7a736d"; // grey tweed blazer
const HOODIE_DARK = "#6b655f"; // lapels
const JEANS = "#101013"; // black trousers
const SHOE = "#0c0c10"; // black leather
const STEEL = "#d5dae3";

function Eye({ x }: { x: number }) {
  return (
    <group position={[x, 0.1, 0.5]}>
      <mesh scale={[1, 0.85, 0.5]}>
        <sphereGeometry args={[0.09, 24, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <sphereGeometry args={[0.05, 16, 12]} />
        <meshStandardMaterial color="#24150e" roughness={0.3} />
      </mesh>
      <mesh position={[0.014, 0.016, 0.07]}>
        <sphereGeometry args={[0.014, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.16, 0.02]} rotation={[0, 0, x < 0 ? -0.1 : 0.1]}>
        <boxGeometry args={[0.2, 0.045, 0.05]} />
        <meshStandardMaterial color="#2a1d17" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Holographic code panel floating next to the character */
function Panel({ position, rotY, color, w = 1.1, h = 0.75 }: { position: [number, number, number]; rotY: number; color: string; w?: number; h?: number }) {
  return (
    <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.8}>
      <group position={position} rotation={[0, rotY, 0]}>
        <mesh>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial color={color} transparent opacity={0.16} side={THREE.DoubleSide} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(w, h)]} />
          <lineBasicMaterial color={color} transparent opacity={0.8} />
        </lineSegments>
        {[0.24, 0.08, -0.08, -0.24].map((y, i) => (
          <mesh key={i} position={[-w / 2 + 0.12 + (i % 2 ? 0.14 : 0) + [0.25, 0.18, 0.3, 0.12][i] * 0.5 + 0.0, y, 0.01]}>
            <boxGeometry args={[[0.5, 0.36, 0.6, 0.24][i] * (w / 1.1), 0.045, 0.005]} />
            <meshBasicMaterial color={color} transparent opacity={0.9} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

/** The chibi figure itself. `seated` poses it in a chair holding a mug. */
export function Avatar({ seated = false }: { seated?: boolean }) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const thumbArm = useRef<THREE.Group>(null);
  const thumbFore = useRef<THREE.Group>(null);
  const restArm = useRef<THREE.Group>(null);

  const m = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: SKIN, roughness: 0.55 }),
      skinShade: new THREE.MeshStandardMaterial({ color: SKIN_SHADE, roughness: 0.6 }),
      hoodie: new THREE.MeshStandardMaterial({ color: HOODIE, roughness: 0.85 }),
      hoodieDark: new THREE.MeshStandardMaterial({ color: HOODIE_DARK, roughness: 0.9 }),
      shirt: new THREE.MeshStandardMaterial({ color: "#f6f2ea", roughness: 0.7 }),
      tie: new THREE.MeshStandardMaterial({ color: "#121216", roughness: 0.45 }),
      vest: new THREE.MeshStandardMaterial({ color: "#16161a", roughness: 0.6 }),
      jeans: new THREE.MeshStandardMaterial({ color: JEANS, roughness: 0.8 }),
      shoe: new THREE.MeshStandardMaterial({ color: SHOE, roughness: 0.25, metalness: 0.2 }),
      steel: new THREE.MeshStandardMaterial({ color: STEEL, roughness: 0.2, metalness: 1 }),
      hair: new THREE.MeshStandardMaterial({ color: "#1a1210", roughness: 0.95 }),
      stubble: new THREE.MeshStandardMaterial({ color: STUBBLE, roughness: 1, transparent: true, opacity: 0.8 }),
    }),
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (body.current) body.current.scale.y = 1 + Math.sin(t * 2) * 0.012;
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, state.pointer.x * 0.6 + (seated ? 0 : 0.2), 4, delta);
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -state.pointer.y * 0.3 + (seated ? 0.08 : 0), 4, delta);
      head.current.rotation.z = Math.sin(t * 1.2) * 0.03;
    }
    if (seated) {
      if (thumbArm.current) thumbArm.current.rotation.set(-0.7 + Math.sin(t * 1.6) * 0.03, 0, 0.12);
      if (thumbFore.current) thumbFore.current.rotation.set(-1.3, 0, 0);
      if (restArm.current) restArm.current.rotation.set(-0.55, 0, -0.1);
    } else {
      if (thumbArm.current) thumbArm.current.rotation.z = 0.95 + Math.sin(t * 2.2) * 0.06;
      if (thumbFore.current) thumbFore.current.rotation.z = 1.9 + Math.sin(t * 2.2 + 1) * 0.08;
      if (restArm.current) restArm.current.rotation.z = -0.18 + Math.sin(t * 2) * 0.02;
    }
  });

  return (
    <group>
      <group>
        <Float speed={seated ? 0 : 1.5} rotationIntensity={0} floatIntensity={seated ? 0 : 0.3}>
          <group ref={body}>
            {/* legs + sneakers */}
            {[-0.24, 0.24].map((x) =>
              seated ? (
                <group key={x}>
                  {/* thighs forward, shins down */}
                  <mesh material={m.jeans} position={[x, -0.62, 0.38]} rotation={[Math.PI / 2, 0, 0]}>
                    <capsuleGeometry args={[0.19, 0.4, 8, 16]} />
                  </mesh>
                  <mesh material={m.jeans} position={[x, -0.98, 0.78]}>
                    <capsuleGeometry args={[0.17, 0.4, 8, 16]} />
                  </mesh>
                  <mesh material={m.shoe} position={[x, -1.4, 0.9]} scale={[1, 0.6, 1.5]}>
                    <sphereGeometry args={[0.22, 20, 14]} />
                  </mesh>
                </group>
              ) : (
                <group key={x} position={[x, -0.78, 0]}>
                  <mesh material={m.jeans}>
                    <capsuleGeometry args={[0.19, 0.42, 8, 16]} />
                  </mesh>
                  <mesh material={m.shoe} position={[0, -0.45, 0.09]} scale={[1, 0.6, 1.5]}>
                    <sphereGeometry args={[0.22, 20, 14]} />
                  </mesh>
                </group>
              ),
            )}

            {/* hoodie torso */}
            <mesh material={m.hoodie} position={[0, 0.1, 0]} scale={[1, 1, 0.72]}>
              <capsuleGeometry args={[0.62, 0.55, 10, 28]} />
            </mesh>
            {/* neck */}
            <mesh material={m.skinShade} position={[0, 0.74, 0.04]}>
              <cylinderGeometry args={[0.17, 0.2, 0.26, 20]} />
            </mesh>
            {/* black waistcoat */}
            <mesh material={m.vest} position={[0, 0.2, 0.4]} rotation={[0.05, 0, Math.PI]} scale={[1, 1, 0.22]}>
              <coneGeometry args={[0.42, 1.0, 3]} />
            </mesh>
            {/* white shirt front */}
            <mesh material={m.shirt} position={[0, 0.36, 0.415]} rotation={[0.05, 0, Math.PI]} scale={[1, 1, 0.25]}>
              <coneGeometry args={[0.2, 0.7, 3]} />
            </mesh>
            {/* collar */}
            {[-1, 1].map((d) => (
              <mesh key={d} material={m.shirt} position={[d * 0.13, 0.72, 0.3]} rotation={[0.3, d * 0.2, d * -0.5]}>
                <boxGeometry args={[0.2, 0.1, 0.05]} />
              </mesh>
            ))}
            {/* tie with knot */}
            <mesh material={m.tie} position={[0, 0.64, 0.45]}>
              <sphereGeometry args={[0.07, 12, 10]} />
            </mesh>
            <mesh material={m.tie} position={[0, 0.32, 0.46]} rotation={[0.04, 0, Math.PI]} scale={[1, 1, 0.5]}>
              <coneGeometry args={[0.11, 0.62, 4]} />
            </mesh>
            {/* lapels */}
            {[-1, 1].map((d) => (
              <mesh key={d} material={m.hoodieDark} position={[d * 0.25, 0.38, 0.425]} rotation={[0.05, d * 0.12, d * 0.4]}>
                <boxGeometry args={[0.1, 0.8, 0.04]} />
              </mesh>
            ))}
            {/* jacket buttons */}
            {[-0.12, -0.35].map((y) => (
              <mesh key={y} position={[0.03, y, 0.455]}>
                <sphereGeometry args={[0.032, 12, 12]} />
                <meshStandardMaterial color="#0c1224" roughness={0.3} metalness={0.4} />
              </mesh>
            ))}
            {/* small orange lapel pin */}
            <mesh position={[-0.33, 0.55, 0.46]}>
              <sphereGeometry args={[0.028, 12, 12]} />
              <meshStandardMaterial color="#ff6a1a" roughness={0.4} />
            </mesh>

            {/* resting arm with the watch (viewer's left) */}
            <group ref={restArm} position={[-0.7, 0.55, 0]}>
              <mesh material={m.hoodie} position={[0, -0.4, 0]}>
                <capsuleGeometry args={[0.16, 0.5, 8, 16]} />
              </mesh>
              <mesh material={m.shirt} position={[0, -0.82, 0]}>
                <cylinderGeometry args={[0.15, 0.16, 0.1, 16]} />
              </mesh>
              <mesh material={m.steel} position={[0, -0.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.13, 0.03, 12, 24]} />
              </mesh>
              <mesh material={m.skin} position={[0, -1.02, 0]}>
                <sphereGeometry args={[0.13, 20, 16]} />
              </mesh>
            </group>

            {/* thumbs-up arm (viewer's right) */}
            <group ref={thumbArm} position={[0.7, 0.55, 0]}>
              <mesh material={m.hoodie} position={[0, -0.28, 0]}>
                <capsuleGeometry args={[0.16, 0.3, 8, 16]} />
              </mesh>
              <group ref={thumbFore} position={[0, -0.58, 0]}>
                <mesh material={m.hoodie} position={[0, -0.25, 0]}>
                  <capsuleGeometry args={[0.145, 0.28, 8, 16]} />
                </mesh>
                <mesh material={m.shirt} position={[0, -0.52, 0]}>
                  <cylinderGeometry args={[0.14, 0.15, 0.1, 16]} />
                </mesh>
                <mesh material={m.skin} position={[0, -0.64, 0]} scale={[1, 0.9, 0.9]}>
                  <sphereGeometry args={[0.16, 20, 16]} />
                </mesh>
                {seated ? (
                  /* mug held in the hand */
                  <group position={[0, -0.7, 0.02]} rotation={[2.0, 0, 0]}>
                    <mesh>
                      <cylinderGeometry args={[0.11, 0.1, 0.24, 20]} />
                      <meshStandardMaterial color="#ff6a1a" roughness={0.45} />
                    </mesh>
                    <mesh position={[0.13, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                      <torusGeometry args={[0.06, 0.018, 8, 16, Math.PI]} />
                      <meshStandardMaterial color="#ff6a1a" roughness={0.45} />
                    </mesh>
                  </group>
                ) : (
                  /* thumb pointing up */
                  <mesh material={m.skin} position={[0.02, -0.82, 0]}>
                    <capsuleGeometry args={[0.05, 0.12, 4, 10]} />
                  </mesh>
                )}
              </group>
            </group>
          </group>
        </Float>

        {/* oversized chibi head */}
        <Float speed={1.5} rotationIntensity={0.03} floatIntensity={0.3}>
          <group ref={head} position={[0, 1.38, 0.03]} scale={1.28}>
            <mesh material={m.skin} scale={[0.9, 1.05, 0.95]}>
              <sphereGeometry args={[0.55, 48, 32]} />
            </mesh>
            <mesh material={m.stubble} scale={[0.91, 1.06, 0.96]}>
              <sphereGeometry args={[0.558, 40, 24, 0, Math.PI * 2, Math.PI * 0.7, Math.PI * 0.3]} />
            </mesh>
            <mesh material={m.stubble} scale={[0.91, 1.06, 0.96]}>
              <sphereGeometry args={[0.556, 32, 16, Math.PI * 0.08, Math.PI * 0.84, Math.PI * 0.58, Math.PI * 0.14]} />
            </mesh>
            {/* short dark hair: a cap tilted back so the forehead stays visible */}
            <mesh material={m.hair} scale={[0.92, 1.07, 0.97]} rotation={[-0.5, 0, 0]}>
              <sphereGeometry args={[0.575, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.37]} />
            </mesh>
            {[-0.5, 0.5].map((x) => (
              <mesh key={x} material={m.skinShade} position={[x, -0.02, 0]} scale={[0.45, 1, 0.8]}>
                <sphereGeometry args={[0.12, 16, 12]} />
              </mesh>
            ))}
            <Eye x={-0.2} />
            <Eye x={0.2} />
            <mesh material={m.skinShade} position={[0, -0.06, 0.54]} scale={[0.8, 1.1, 0.8]}>
              <sphereGeometry args={[0.075, 16, 12]} />
            </mesh>
            <mesh material={m.stubble} position={[0, -0.17, 0.51]} scale={[0.9, 0.3, 0.4]}>
              <sphereGeometry args={[0.15, 16, 12]} />
            </mesh>
            {/* big warm smile with teeth, like the photo */}
            <group position={[0, -0.2, 0.545]}>
              <mesh scale={[1.25, 0.9, 1]}>
                <circleGeometry args={[0.1, 32, Math.PI, Math.PI]} />
                <meshStandardMaterial color="#2a0d0b" roughness={0.6} side={THREE.DoubleSide} />
              </mesh>
              <mesh position={[0, -0.02, 0.004]}>
                <boxGeometry args={[0.2, 0.04, 0.01]} />
                <meshStandardMaterial color="#fbf7f1" roughness={0.35} />
              </mesh>
              <mesh position={[0, -0.075, 0.004]} scale={[1.4, 0.6, 0.4]}>
                <sphereGeometry args={[0.04, 16, 10]} />
                <meshStandardMaterial color="#d9605a" roughness={0.5} />
              </mesh>
              {[-1, 1].map((d) => (
                <mesh key={d} position={[d * 0.15, 0.015, 0]} rotation={[0, 0, d * -0.9]}>
                  <capsuleGeometry args={[0.008, 0.055, 4, 8]} />
                  <meshStandardMaterial color="#2a1d17" roughness={0.9} />
                </mesh>
              ))}
            </group>
          </group>
        </Float>

      </group>
    </group>
  );
}

/** The floating version that rides along the page, from under the navbar to the footer */
export function Character({ p, home }: { p: Palette; home: boolean }) {
  const root = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const viewport = useThree((s) => s.viewport);

  useFrame((state, delta) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    const sp = getScrollProgress();
    const wide = window.innerWidth >= 1024;
    // The hero has its own room scene with the character in it, so this one appears after the hero
    const show = !home || window.scrollY > window.innerHeight * 0.75;

    const targetX = wide ? viewport.width * (0.27 - sp * 0.2 * Math.sin(sp * Math.PI * 3)) : viewport.width * 0.3;
    const targetY = (wide ? -0.15 : -viewport.height * 0.3) - Math.sin(sp * Math.PI * 2) * 0.2;
    const full = wide ? Math.min(1.05, viewport.height / 6.2) * (1 - sp * 0.1) : Math.min(0.55, viewport.width / 12);
    const targetScale = show ? full : 0.001;

    root.current.position.x = THREE.MathUtils.damp(root.current.position.x, targetX, 3, delta);
    root.current.position.y = THREE.MathUtils.damp(root.current.position.y, targetY, 3, delta);
    const sc = THREE.MathUtils.damp(root.current.scale.x, targetScale, 4, delta);
    root.current.scale.setScalar(sc);
    root.current.visible = sc > 0.02;
    root.current.rotation.y = THREE.MathUtils.damp(
      root.current.rotation.y,
      -0.3 + Math.sin(sp * Math.PI * 2) * 0.55 + state.pointer.x * 0.3,
      2.5,
      delta,
    );
    if (ring.current) ring.current.rotation.z = t * 0.6;
  });

  return (
    <group ref={root}>
      <group position={[0, -0.35, 0]}>
        <Avatar />

        {/* glowing platform */}
        <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.25, 48]} />
          <meshBasicMaterial color={p.a1} transparent opacity={0.18} />
        </mesh>
        <mesh ref={ring} position={[0, -1.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.25, 1.3, 64, 1, 0, Math.PI * 1.5]} />
          <meshBasicMaterial color={p.a2} side={THREE.DoubleSide} />
        </mesh>

        {/* floating code panels */}
        <Panel position={[-1.8, 1.4, -0.3]} rotY={0.5} color={p.a2} />
        <Panel position={[1.85, 0.2, -0.4]} rotY={-0.5} color={p.a1} w={0.95} h={0.65} />
        <Panel position={[-1.55, -0.6, 0.2]} rotY={0.4} color={p.a3} w={0.7} h={0.5} />
      </group>
    </group>
  );
}
