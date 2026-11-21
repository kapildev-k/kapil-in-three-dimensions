import { Edges, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";
import { Glow, Particles, PointerRig, SceneCanvas, palette, useQuality } from "./kit";

export default function AboutSculpture() {
  return (
    <SceneCanvas camera={[0, 0, 7]} fov={40}>
      <Sculpture />
    </SceneCanvas>
  );
}

function Sculpture() {
  const { low } = useQuality();
  const outer = useRef<THREE.Mesh>(null);
  const mid = useRef<THREE.Mesh>(null);
  const knot = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    if (outer.current) {
      outer.current.rotation.y += d * 0.15;
      outer.current.rotation.x += d * 0.05;
    }
    if (mid.current) {
      mid.current.rotation.y -= d * 0.3;
      mid.current.rotation.z += d * 0.1;
    }
    if (knot.current) knot.current.rotation.x += d * 0.4;
  });
  return (
    <>
      <PointerRig strength={0.5} spin={0}>
        <Float speed={1.5} floatIntensity={0.6} rotationIntensity={0.2}>
          <Glow scale={6} color={palette.violet} opacity={0.3} />
          <Glow scale={2.5} color={palette.cyan} opacity={0.5} />
          <mesh ref={outer}>
            <dodecahedronGeometry args={[1.9, 0]} />
            <meshPhysicalMaterial
              color={palette.glass}
              transparent
              opacity={0.12}
              roughness={0.05}
              metalness={0.3}
              clearcoat={1}
              depthWrite={false}
            />
            <Edges color={palette.cyan} transparent opacity={0.7} />
          </mesh>
          <mesh ref={mid}>
            <octahedronGeometry args={[1.15, 0]} />
            <meshBasicMaterial color={palette.violet} wireframe transparent opacity={0.6} />
          </mesh>
          <mesh ref={knot}>
            <torusKnotGeometry args={[0.45, 0.13, 160, 24, 2, 3]} />
            <meshStandardMaterial
              color={palette.navy}
              emissive={palette.blue}
              emissiveIntensity={0.8}
              metalness={0.8}
              roughness={0.15}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0, 0]}>
            <torusGeometry args={[2.5, 0.01, 8, 160]} />
            <meshBasicMaterial color={palette.cyan} transparent opacity={0.45} />
          </mesh>
        </Float>
      </PointerRig>
      <Particles count={low ? 80 : 200} inner={2.8} outer={5} size={0.04} />
    </>
  );
}
