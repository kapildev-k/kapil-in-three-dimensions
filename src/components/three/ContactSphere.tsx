import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import {
  Flow,
  Glow,
  Links,
  PointerRig,
  SceneCanvas,
  fibonacciSphere,
  getGlowTexture,
  nearestLinks,
  palette,
  useQuality,
} from "./kit";

export default function ContactSphere() {
  return (
    <SceneCanvas camera={[0, 0, 7]} fov={40}>
      <Sphere />
    </SceneCanvas>
  );
}

function Sphere() {
  const { low } = useQuality();
  const pts = useMemo(() => fibonacciSphere(low ? 160 : 320, 2), [low]);
  const links = useMemo(() => nearestLinks(pts, 2), [pts]);
  const positions = useMemo(() => {
    const a = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => a.set([p.x, p.y, p.z], i * 3));
    return a;
  }, [pts]);
  const arcs = useMemo(() => {
    const out: THREE.QuadraticBezierCurve3[] = [];
    for (let i = 0; i < 7; i++) {
      const a = pts[(i * 37) % pts.length];
      const b = pts[(i * 71 + 50) % pts.length];
      if (!a || !b) continue;
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(3.1);
      out.push(new THREE.QuadraticBezierCurve3(a, mid, b));
    }
    return out;
  }, [pts]);
  const arcPts = useMemo(() => arcs.map((c) => c.getPoints(40)), [arcs]);
  const map = useMemo(getGlowTexture, []);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ring.current) return;
    const t = (s.clock.elapsedTime * 0.35) % 1;
    ring.current.scale.setScalar(1 + t * 0.6);
    (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.6 * (1 - t);
  });
  return (
    <PointerRig strength={0.5} spin={0.12}>
      <Glow scale={5.5} color={palette.blue} opacity={0.35} />
      <Glow scale={2.2} color={palette.cyan} opacity={0.6} />
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial map={map} size={0.09} color={palette.cyan} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <Links segments={links} color={palette.blue} opacity={0.3} />
      {arcPts.map((p, i) => (
        <Line key={i} points={p} color={i % 2 ? palette.violet : palette.cyan} lineWidth={1.2} transparent opacity={0.5} />
      ))}
      <Flow curves={arcs} perCurve={1} size={0.18} speed={0.4} color={palette.glass} />
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.012, 8, 120]} />
        <meshBasicMaterial color={palette.cyan} transparent opacity={0.5} />
      </mesh>
    </PointerRig>
  );
}
