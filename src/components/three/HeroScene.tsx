import { Edges, Float, Line, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import {
  Flow,
  Glow,
  Links,
  Particles,
  PointerRig,
  SceneCanvas,
  fibonacciSphere,
  nearestLinks,
  palette,
  useQuality,
  useShieldGeometry,
} from "./kit";

export default function HeroScene() {
  return (
    <SceneCanvas camera={[0, 0, 9.5]} fov={40}>
      <HeroContent />
    </SceneCanvas>
  );
}

function HeroContent() {
  const { low } = useQuality();
  const nodes = useMemo(() => {
    const pts = fibonacciSphere(12, 2.7);
    return pts.map((p, i) => p.multiplyScalar(i % 3 === 0 ? 1.12 : 1));
  }, []);
  const coreLinks = useMemo(
    () => nodes.map((n) => [new THREE.Vector3(0, 0, 0), n] as [THREE.Vector3, THREE.Vector3]),
    [nodes],
  );
  const meshLinks = useMemo(() => nearestLinks(nodes, 2), [nodes]);
  const curves = useMemo(
    () => nodes.map((n) => new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), n)),
    [nodes],
  );

  return (
    <>
      <PointerRig strength={0.4} spin={0.07}>
        <Core />
        <Links segments={coreLinks} opacity={0.16} />
        <Links segments={meshLinks} color={palette.blue} opacity={0.35} />
        <Flow curves={curves} perCurve={1} speed={0.25} size={0.16} />
        {nodes.map((n, i) => (
          <Node key={i} position={n} index={i} />
        ))}
        <Symbols nodes={nodes} />
      </PointerRig>
      <GlassPanels />
      <Particles count={low ? 220 : 650} />
    </>
  );
}

function Core() {
  const wire = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (wire.current) {
      wire.current.rotation.y -= dt * 0.25;
      wire.current.rotation.x += dt * 0.1;
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.3;
    if (ringB.current) ringB.current.rotation.z -= dt * 0.22;
    if (inner.current) inner.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.035);
  });
  return (
    <group>
      <Glow scale={9} color={palette.blue} opacity={0.28} />
      <Glow scale={4.2} color={palette.cyan} opacity={0.55} />
      <mesh ref={inner}>
        <sphereGeometry args={[0.78, 48, 48]} />
        <meshStandardMaterial
          color={palette.navy}
          emissive={palette.blue}
          emissiveIntensity={0.9}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshBasicMaterial color={palette.cyan} wireframe transparent opacity={0.45} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.6, 48, 48]} />
        <meshPhysicalMaterial
          color={palette.glass}
          transparent
          opacity={0.12}
          roughness={0.05}
          metalness={0.2}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.3, 0]}>
        <torusGeometry args={[2.05, 0.008, 8, 160]} />
        <meshBasicMaterial color={palette.cyan} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.7, -0.5, 0]}>
        <torusGeometry args={[2.35, 0.006, 8, 160]} />
        <meshBasicMaterial color={palette.violet} transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function Node({ position, index }: { position: THREE.Vector3; index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const color = [palette.cyan, palette.blue, palette.violet][index % 3] ?? palette.cyan;
  useFrame((state) => {
    if (ref.current) ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.2);
  });
  return (
    <group position={position}>
      <Glow scale={0.9} color={color} opacity={0.7} />
      <mesh ref={ref}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

/** Cloud, database, shield and monitoring glyphs riding on four nodes. */
function Symbols({ nodes }: { nodes: THREE.Vector3[] }) {
  const shield = useShieldGeometry(0.1);
  const at = (i: number) => (nodes[i] ?? new THREE.Vector3()).clone().multiplyScalar(1.18);
  const chart = useMemo(
    () =>
      [0, 0.2, -0.1, 0.35, 0.05, 0.45, 0.25].map(
        (y, i) => new THREE.Vector3(i * 0.12 - 0.36, y - 0.15, 0),
      ),
    [],
  );
  const glyph = (
    <meshStandardMaterial
      color={palette.glass}
      emissive={palette.cyan}
      emissiveIntensity={0.5}
      metalness={0.5}
      roughness={0.2}
    />
  );
  return (
    <>
      <Float speed={2} floatIntensity={0.6} rotationIntensity={0.4}>
        <group position={at(1)} scale={0.42}>
          <mesh position={[-0.35, -0.05, 0]}>
            <sphereGeometry args={[0.32, 24, 24]} />
            {glyph}
          </mesh>
          <mesh position={[0.05, 0.15, 0]}>
            <sphereGeometry args={[0.45, 24, 24]} />
            {glyph}
          </mesh>
          <mesh position={[0.45, -0.05, 0]}>
            <sphereGeometry args={[0.3, 24, 24]} />
            {glyph}
          </mesh>
        </group>
      </Float>
      <Float speed={1.6} floatIntensity={0.6} rotationIntensity={0.5}>
        <group position={at(4)} scale={0.38}>
          {[0.4, 0, -0.4].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <cylinderGeometry args={[0.45, 0.45, 0.3, 32]} />
              <meshStandardMaterial
                color={palette.navy}
                emissive={palette.violet}
                emissiveIntensity={0.7}
                metalness={0.6}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>
      </Float>
      <Float speed={1.8} floatIntensity={0.5} rotationIntensity={0.6}>
        <mesh geometry={shield} position={at(7)} scale={0.6}>
          <meshStandardMaterial
            color={palette.blue}
            emissive={palette.blue}
            emissiveIntensity={0.6}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </Float>
      <Float speed={2.2} floatIntensity={0.5} rotationIntensity={0.3}>
        <group position={at(10)}>
          <Line points={chart} color={palette.success} lineWidth={2} />
          <Glow scale={1.1} color={palette.success} opacity={0.35} />
        </group>
      </Float>
    </>
  );
}

const PANELS: { pos: [number, number, number]; rot: [number, number, number]; kind: "bars" | "line" | "list" }[] = [
  { pos: [-3.3, 1.5, -0.6], rot: [0.05, 0.45, -0.04], kind: "bars" },
  { pos: [3.3, -1.4, 0.2], rot: [-0.05, -0.5, 0.03], kind: "line" },
  { pos: [2.8, 2, -1.6], rot: [0.1, -0.35, 0], kind: "list" },
];

function GlassPanels() {
  return (
    <>
      {PANELS.map((p, i) => (
        <Float key={i} speed={1.2 + i * 0.3} floatIntensity={0.7} rotationIntensity={0.15}>
          <group position={p.pos} rotation={p.rot}>
            <RoundedBox args={[1.5, 0.95, 0.03]} radius={0.05} smoothness={3}>
              <meshPhysicalMaterial
                color={palette.glass}
                transparent
                opacity={0.1}
                roughness={0.1}
                metalness={0.3}
                clearcoat={1}
                depthWrite={false}
              />
              <Edges color={palette.cyan} transparent opacity={0.5} />
            </RoundedBox>
            <PanelContent kind={p.kind} />
          </group>
        </Float>
      ))}
    </>
  );
}

function PanelContent({ kind }: { kind: "bars" | "line" | "list" }) {
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    bars.current.forEach((m, i) => {
      if (!m) return;
      const h = 0.25 + (Math.sin(t * 1.4 + i * 1.3) * 0.5 + 0.5) * 0.4;
      m.scale.y = h;
      m.position.y = -0.32 + h / 2;
    });
  });
  const line = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const x = -0.6 + i * (1.2 / 13);
        return new THREE.Vector3(x, Math.sin(i * 0.9) * 0.15 + (i % 4 === 0 ? 0.12 : 0) - 0.05, 0.03);
      }),
    [],
  );
  if (kind === "bars") {
    return (
      <group position={[0, 0, 0.03]}>
        {Array.from({ length: 7 }, (_, i) => (
          <mesh key={i} ref={(m) => { bars.current[i] = m; }} position={[-0.5 + i * 0.165, -0.1, 0]}>
            <boxGeometry args={[0.08, 1, 0.01]} />
            <meshBasicMaterial color={i % 2 ? palette.cyan : palette.blue} transparent opacity={0.85} />
          </mesh>
        ))}
      </group>
    );
  }
  if (kind === "line") {
    return (
      <>
        <Line points={line} color={palette.cyan} lineWidth={1.6} />
        <mesh position={[-0.5, 0.33, 0.03]}>
          <planeGeometry args={[0.35, 0.05]} />
          <meshBasicMaterial color={palette.violet} transparent opacity={0.8} />
        </mesh>
      </>
    );
  }
  return (
    <group position={[0, 0, 0.03]}>
      {[0.25, 0.08, -0.09, -0.26].map((y, i) => (
        <group key={y} position={[0, y, 0]}>
          <mesh position={[-0.55, 0, 0]}>
            <circleGeometry args={[0.035, 16]} />
            <meshBasicMaterial color={i === 2 ? palette.warm : palette.success} />
          </mesh>
          <mesh position={[-0.05, 0, 0]}>
            <planeGeometry args={[0.8 - i * 0.08, 0.04]} />
            <meshBasicMaterial color={palette.glass} transparent opacity={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
