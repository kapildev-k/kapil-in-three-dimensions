import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { SkillCategory } from "@/content/portfolio";
import { Glow, Links, Particles, SceneCanvas, palette, pointer, useQuality } from "./kit";

const COLORS: Record<SkillCategory["color"], string> = {
  primary: palette.blue,
  cyan: palette.cyan,
  violet: palette.violet,
  success: palette.success,
  warm: palette.warm,
};

type Props = {
  categories: SkillCategory[];
  active: number;
  onSelect: (i: number) => void;
};

export default function SkillsOrbit(props: Props) {
  return (
    <SceneCanvas camera={[0, 1.2, 8.5]} fov={40}>
      <Orbit {...props} />
    </SceneCanvas>
  );
}

const R = 3;

function Orbit({ categories, active, onSelect }: Props) {
  const { low } = useQuality();
  const invalidate = useThree((s) => s.invalidate);
  const ring = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const sats = useRef<THREE.Group>(null);
  const n = categories.length;
  const nodes = useMemo(
    () =>
      categories.map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        return new THREE.Vector3(Math.sin(a) * R, 0, Math.cos(a) * R);
      }),
    [categories, n],
  );
  const spokes = useMemo(
    () => nodes.map((p) => [new THREE.Vector3(), p] as [THREE.Vector3, THREE.Vector3]),
    [nodes],
  );
  const activeCat = categories[active];
  const color = activeCat ? COLORS[activeCat.color] : palette.cyan;
  const skills = activeCat?.skills ?? [];

  useEffect(() => {
    invalidate();
  }, [active, invalidate]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const k = 1 - Math.exp(-3 * dt);
    // Bring the active category to the front (angle 0 faces the camera).
    if (ring.current) {
      const target = -(active / n) * Math.PI * 2;
      let diff = target - ring.current.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      ring.current.rotation.y += diff * k;
    }
    if (tilt.current) {
      tilt.current.rotation.x += (0.18 + pointer.y * 0.12 - tilt.current.rotation.x) * k;
      tilt.current.rotation.z += (-pointer.x * 0.08 - tilt.current.rotation.z) * k;
    }
    if (sats.current) sats.current.rotation.y += dt * 0.25;
    if (Math.abs((ring.current?.rotation.y ?? 0) + (active / n) * Math.PI * 2) > 0.001) invalidate();
    void state;
  });

  return (
    <group ref={tilt}>
      <Glow scale={4} color={color} opacity={0.45} />
      <mesh>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial color={palette.navy} emissive={color} emissiveIntensity={0.9} metalness={0.5} roughness={0.2} flatShading />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[R, 0.008, 8, 200]} />
        <meshBasicMaterial color={palette.blue} transparent opacity={0.4} />
      </mesh>
      <group ref={ring}>
        <Links segments={spokes} opacity={0.12} />
        {categories.map((c, i) => {
          const isActive = i === active;
          const col = COLORS[c.color];
          return (
            <group key={c.id} position={nodes[i] ?? [0, 0, 0]}>
              <Glow scale={isActive ? 2.2 : 1.1} color={col} opacity={isActive ? 0.7 : 0.4} />
              <mesh
                scale={isActive ? 1.5 : 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(i);
                }}
                onPointerOver={() => (document.body.style.cursor = "pointer")}
                onPointerOut={() => (document.body.style.cursor = "")}
              >
                <octahedronGeometry args={[0.28, 0]} />
                <meshStandardMaterial color={palette.navy} emissive={col} emissiveIntensity={isActive ? 1.2 : 0.5} metalness={0.6} roughness={0.2} flatShading />
              </mesh>
              <Html center position={[0, -0.6, 0]} zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
                <span className={isActive ? "label-mono whitespace-nowrap text-foreground" : "label-mono whitespace-nowrap text-muted-foreground"}>
                  {c.short}
                </span>
              </Html>
            </group>
          );
        })}
      </group>
      <group ref={sats}>
        {skills.map((s, i) => {
          const a = (i / skills.length) * Math.PI * 2;
          const p: [number, number, number] = [Math.sin(a) * 1.6, Math.sin(a * 2) * 0.35 + 0.2, Math.cos(a) * 1.6];
          return (
            <group key={`${activeCat?.id}-${s}`} position={p}>
              <mesh>
                <sphereGeometry args={[0.07, 16, 16]} />
                <meshBasicMaterial color={color} />
              </mesh>
              <Glow scale={0.7} color={color} opacity={0.6} />
              <Html center position={[0, 0.32, 0]} zIndexRange={[20, 10]} style={{ pointerEvents: "none" }}>
                <span className="glass-strong whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[11px] text-foreground">
                  {s}
                </span>
              </Html>
            </group>
          );
        })}
      </group>
      <Particles count={low ? 80 : 200} inner={3.5} outer={6} size={0.04} />
    </group>
  );
}
