"use client";

import { useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Avatar } from "./Character";

type V3 = [number, number, number];

const ORANGE = "#ff6a1a";
const AMBER = "#ff9a3d";
const CREAM = "#f3e6d3";

function Box({ p, s, c, r, e, ei = 0, rough = 0.85, metal = 0 }: { p: V3; s: V3; c: string; r?: V3; e?: string; ei?: number; rough?: number; metal?: number }) {
  return (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={rough} metalness={metal} emissive={e ?? "#000000"} emissiveIntensity={ei} />
    </mesh>
  );
}

function Books({ p, items }: { p: V3; items: [number, number, string][] }) {
  let x = 0;
  return (
    <group position={p}>
      {items.map(([w, h, c], i) => {
        const px = x + w / 2;
        x += w + 0.01;
        return <Box key={i} p={[px, h / 2, 0]} s={[w, h, 0.34]} c={c} />;
      })}
    </group>
  );
}

function Plant({ p, s = 1 }: { p: V3; s?: number }) {
  return (
    <group position={p} scale={s}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.16, 0.12, 0.3, 16]} />
        <meshStandardMaterial color="#c2561a" roughness={0.8} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[Math.cos(i * 1.26) * 0.14, 0.45 + (i % 2) * 0.1, Math.sin(i * 1.26) * 0.14]} scale={[1, 1.5, 0.45]} rotation={[0, i * 1.26, 0.3]}>
          <sphereGeometry args={[0.15, 12, 10]} />
          <meshStandardMaterial color="#2f6b3a" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function Room() {
  // city lights seen through the window, kept inside the glass
  const stars = useMemo(
    () => Array.from({ length: 30 }, (_, i) => {
      const a = (i * 2.399) % (Math.PI * 2);
      const r = 1.3 * Math.sqrt(((i * 37) % 100) / 100);
      return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.9 - 0.15, c: i % 3 === 0 ? "#ffb066" : i % 3 === 1 ? "#ff7a2f" : "#ffd9a8" };
    }),
    [],
  );
  const bulbs = useMemo(
    () => Array.from({ length: 15 }, (_, i) => {
      const k = i / 14;
      return [1.6 + k * 5.4, 4.3 - k * 1.1 - Math.sin(k * Math.PI) * 0.35, -2.7] as V3;
    }),
    [],
  );

  return (
    <group>
      {/* shell */}
      <Box p={[0, 1.2, -3]} s={[22, 10, 0.2]} c="#1a1410" />
      <Box p={[0, -2.5, 1]} s={[22, 0.2, 9]} c="#120d0a" rough={0.5} />
      <Box p={[-11, 1.2, 1]} s={[0.2, 10, 9]} c="#150f0b" />
      {/* sloped ceiling beam */}
      <Box p={[7.5, 4.6, -2.5]} s={[7, 0.5, 1]} c="#0f0a07" r={[0, 0, -0.32]} />

      {/* round window */}
      <group position={[-4.6, 1.4, -2.85]}>
        <mesh>
          <circleGeometry args={[1.55, 48]} />
          <meshBasicMaterial color="#12151f" />
        </mesh>
        {stars.map((st, i) => (
          <mesh key={i} position={[st.x, st.y, 0.01]}>
            <circleGeometry args={[0.035 + (i % 4) * 0.012, 8]} />
            <meshBasicMaterial color={st.c} />
          </mesh>
        ))}
        <mesh>
          <torusGeometry args={[1.6, 0.1, 12, 64]} />
          <meshStandardMaterial color={CREAM} roughness={0.5} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.7, 0.05, 10, 48]} />
          <meshStandardMaterial color={CREAM} roughness={0.5} />
        </mesh>
        <Box p={[0, 0, 0.02]} s={[0.1, 3.2, 0.08]} c={CREAM} />
        <Box p={[0, 0, 0.02]} s={[3.2, 0.1, 0.08]} c={CREAM} />
        <Box p={[0, -1.72, 0.3]} s={[3.5, 0.1, 0.6]} c={CREAM} />
      </group>
      <Plant p={[-3.2, -0.38, -2.55]} s={0.9} />

      {/* corkboard */}
      <group position={[-1.4, 1.7, -2.85]}>
        <Box p={[0, 0, 0]} s={[2.8, 2, 0.1]} c="#6b3a1e" />
        <Box p={[0, 0, 0.06]} s={[2.6, 1.8, 0.04]} c="#b57a46" />
        {[
          [-0.8, 0.4, 0.55, 0.7, "#f3e6d3"],
          [0.1, 0.55, 0.5, 0.45, "#ff6a1a"],
          [0.75, 0.45, 0.6, 0.55, "#e9d3b4"],
          [-0.2, -0.4, 0.5, 0.6, "#f3e6d3"],
          [0.6, -0.45, 0.55, 0.5, "#ffb066"],
          [-0.95, -0.5, 0.35, 0.35, "#ffd24a"],
        ].map(([x, y, w, h, c], i) => (
          <Box key={i} p={[x as number, y as number, 0.1]} s={[w as number, h as number, 0.02]} c={c as string} r={[0, 0, (i - 2) * 0.04]} />
        ))}
      </group>

      {/* shelf + framed art + plant (right wall) */}
      <group position={[5.3, 1.3, -2.8]}>
        <Box p={[0, 1.3, 0]} s={[1.5, 1.9, 0.08]} c="#e9ddc9" />
        <Box p={[0, 1.3, 0.05]} s={[1.3, 1.7, 0.03]} c="#15110e" />
        <mesh position={[0, 1.2, 0.08]}>
          <circleGeometry args={[0.4, 32]} />
          <meshBasicMaterial color={ORANGE} />
        </mesh>
        <Box p={[0, 0.9, 0.08]} s={[1.0, 0.3, 0.02]} c="#f3e6d3" />
        <Box p={[1.4, 1.2, 0]} s={[1.0, 1.2, 0.08]} c="#e9ddc9" />
        <Box p={[1.4, 1.2, 0.05]} s={[0.85, 1.05, 0.03]} c="#c8581a" />
        <Box p={[0.7, 0, 0.2]} s={[3.2, 0.08, 0.45]} c="#2a1c12" />
        <Box p={[0.7, -0.03, 0.2]} s={[3.1, 0.03, 0.4]} c="#ffb066" e="#ff8a3d" ei={1.6} />
        <Books p={[-0.7, 0.04, 0.2]} items={[[0.1, 0.5, "#f3e6d3"], [0.12, 0.62, "#ff6a1a"], [0.09, 0.45, "#6b3a1e"], [0.14, 0.58, "#e9d3b4"], [0.1, 0.52, "#c8581a"], [0.12, 0.6, "#f3e6d3"]]} />
        <Plant p={[1.8, 0.04, 0.2]} s={0.7} />
      </group>

      {/* string lights */}
      {bulbs.map((b, i) => (
        <mesh key={i} position={b}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#ffdca8" />
        </mesh>
      ))}

      {/* cabinet + lamp behind the chair */}
      <group position={[-2.7, -1.85, -1.9]}>
        <Box p={[0, 0, 0]} s={[3.2, 1.3, 0.9]} c="#2a1b12" />
        <Box p={[-0.8, 0, 0.46]} s={[1.4, 1.1, 0.03]} c="#3a281b" />
        <Box p={[0.8, 0, 0.46]} s={[1.4, 1.1, 0.03]} c="#3a281b" />
        <Books p={[-1.5, 0.65, 0]} items={[[0.12, 0.7, "#ff6a1a"], [0.1, 0.55, "#f3e6d3"], [0.14, 0.66, "#e9d3b4"], [0.1, 0.6, "#c8581a"], [0.12, 0.5, "#f3e6d3"]]} />
        <mesh position={[1.2, 0.95, 0]}>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshBasicMaterial color="#ffd9a0" />
        </mesh>
        <mesh position={[1.2, 0.7, 0]}>
          <cylinderGeometry args={[0.04, 0.1, 0.3, 12]} />
          <meshStandardMaterial color="#e9d3b4" />
        </mesh>
      </group>

      {/* daybed with the cat (left) */}
      <group position={[-6.4, -1.9, -0.6]}>
        <Box p={[0, 0, 0]} s={[4, 0.9, 1.8]} c="#1d130d" />
        <Box p={[0, 0.55, 0.05]} s={[3.8, 0.25, 1.6]} c="#3d2a1c" />
        <group position={[-1.2, 0.95, 0]}>
          <mesh scale={[1.3, 0.8, 1]}>
            <sphereGeometry args={[0.36, 20, 14]} />
            <meshStandardMaterial color="#ff7a1f" roughness={0.9} />
          </mesh>
          <mesh position={[0.3, 0.12, 0.1]}>
            <coneGeometry args={[0.07, 0.15, 4]} />
            <meshStandardMaterial color="#ff7a1f" />
          </mesh>
          <mesh position={[0.45, 0.1, 0.0]}>
            <coneGeometry args={[0.07, 0.15, 4]} />
            <meshStandardMaterial color="#ff7a1f" />
          </mesh>
        </group>
      </group>
      {/* monstera */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[-8.8 + (i % 3) * 0.3, -1.2 + i * 0.35, 0.3 + (i % 2) * 0.2]} scale={[1.2, 1, 0.25]} rotation={[0, 0.3, 0.5 - i * 0.2]}>
          <sphereGeometry args={[0.55, 14, 10]} />
          <meshStandardMaterial color="#25593a" roughness={0.7} />
        </mesh>
      ))}

      {/* round tea table */}
      <group position={[-4.6, -1.35, 1.7]}>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.95, 0.95, 0.1, 40]} />
          <meshStandardMaterial color="#2a1a10" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.5, 10]} />
          <meshStandardMaterial color="#120d0a" />
        </mesh>
        <mesh position={[-0.25, 0.8, 0]}>
          <sphereGeometry args={[0.3, 20, 16]} />
          <meshStandardMaterial color="#f5efe6" roughness={0.3} />
        </mesh>
        <mesh position={[0.1, 0.83, 0]} rotation={[0, 0, -0.9]}>
          <cylinderGeometry args={[0.03, 0.05, 0.3, 8]} />
          <meshStandardMaterial color="#f5efe6" roughness={0.3} />
        </mesh>
        <mesh position={[0.5, 0.62, 0.2]}>
          <cylinderGeometry args={[0.1, 0.08, 0.14, 14]} />
          <meshStandardMaterial color="#ff6a1a" roughness={0.5} />
        </mesh>
      </group>

      {/* desk + monitors (right) */}
      <group position={[5.2, -0.95, -1.5]}>
        <Box p={[0, 0, 0]} s={[5.2, 0.14, 1.5]} c="#3a2214" />
        <Box p={[-2.4, -0.8, 0]} s={[0.12, 1.6, 1.3]} c="#1c120b" />
        <Box p={[2.4, -0.8, 0]} s={[0.12, 1.6, 1.3]} c="#1c120b" />
        <Box p={[0, -0.55, -0.6]} s={[4.8, 1.1, 0.1]} c="#1c120b" />
        {[-1.55, -0.5, 0.55, 1.6].map((x, i) => (
          <group key={i} position={[x, 0.95, -0.4]}>
            <Box p={[0, 0, 0]} s={[0.95, 1.3, 0.06]} c="#0c0a09" />
            <Box p={[0, 0, 0.04]} s={[0.85, 1.2, 0.02]} c="#2a1608" e={ORANGE} ei={0.45} />
            <Box p={[0, 0.2, 0.06]} s={[0.6, 0.04, 0.01]} c={AMBER} e={AMBER} ei={2} />
            <Box p={[-0.1, 0, 0.06]} s={[0.4, 0.04, 0.01]} c={ORANGE} e={ORANGE} ei={2} />
            <Box p={[0, -0.2, 0.06]} s={[0.65, 0.04, 0.01]} c={CREAM} e={CREAM} ei={1} />
          </group>
        ))}
        <Box p={[0.3, 0.09, 0.2]} s={[1.6, 0.04, 0.5]} c="#17110d" />
        <mesh position={[2.1, 0.22, 0.2]}>
          <cylinderGeometry args={[0.13, 0.11, 0.26, 16]} />
          <meshStandardMaterial color="#ff4a12" roughness={0.5} />
        </mesh>
      </group>

      {/* striped rug */}
      {[2.9, 2.55, 2.2, 1.85, 1.5].map((r, i) => (
        <mesh key={i} position={[0, -2.39 + i * 0.002, 1.3]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.5, 1]}>
          <circleGeometry args={[r, 64]} />
          <meshStandardMaterial color={["#0f0a07", "#ff6a1a", "#f3e6d3", "#7a3410", "#1a110b"][i]} roughness={0.95} />
        </mesh>
      ))}

      {/* chair */}
      <group position={[0, 0, 0.1]}>
        <Box p={[0, -0.2, -0.65]} s={[1.9, 2.5, 0.35]} c="#c4400f" rough={0.6} />
        <Box p={[0, -1.72, 0.1]} s={[1.8, 0.3, 1.5]} c="#b3380c" rough={0.6} />
        <Box p={[-0.8, -2.1, 0.7]} s={[0.1, 0.8, 0.1]} c="#14100c" />
        <Box p={[0.8, -2.1, 0.7]} s={[0.1, 0.8, 0.1]} c="#14100c" />
        <Box p={[-0.8, -2.1, -0.5]} s={[0.1, 0.8, 0.1]} c="#14100c" />
        <Box p={[0.8, -2.1, -0.5]} s={[0.1, 0.8, 0.1]} c="#14100c" />
      </group>

      {/* the character, sitting down */}
      <group position={[0, -0.95, 0.15]} scale={0.95}>
        <Avatar seated />
      </group>
    </group>
  );
}

function Rig() {
  useFrame((state, delta) => {
    const narrow = state.size.width / state.size.height < 1.2;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.5, 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.4 + state.pointer.y * 0.25, 2, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, narrow ? 15 : 10.5, 2, delta);
    state.camera.lookAt(0, 0.35, 0);
  });
  return null;
}

export default function HeroRoom() {
  return (
    <Canvas camera={{ position: [0, 0.4, 10.5], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true }}>
      <color attach="background" args={["#0a0807"]} />
      <ambientLight intensity={0.55} color="#ffd9b8" />
      {/* warm lamp + shelf glow, cool window rim */}
      <pointLight position={[-2.4, -0.7, -1.2]} intensity={14} color="#ffb066" distance={9} />
      <pointLight position={[5.4, 1.3, -1.6]} intensity={12} color="#ff9a3d" distance={9} />
      <pointLight position={[-4.6, 1.6, -1.5]} intensity={9} color="#ff8a4d" distance={8} />
      <spotLight position={[0, 5, 6]} angle={0.5} penumbra={1} intensity={90} color="#fff1dc" target-position={[0, -0.5, 0]} />
      <directionalLight position={[2, 3, 6]} intensity={0.8} color="#ffe6c8" />
      <Room />
      <Rig />
    </Canvas>
  );
}
