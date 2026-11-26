import { Edges, Float, Line, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import type { ProjectVisual } from "@/content/portfolio";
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

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export default function ProjectScene({ visual }: { visual: ProjectVisual }) {
  return (
    <SceneCanvas camera={[0, 0.4, 8]} fov={38}>
      <PointerRig strength={0.3} spin={0}>
        {visual === "shield" && <ShieldScene />}
        {visual === "observability" && <ObservabilityScene />}
        {visual === "cloud" && <CloudScene />}
        {visual === "rag" && <RagScene />}
        {visual === "graph" && <SystemGraph variant="graph" />}
        {visual === "identity" && <SystemGraph variant="identity" />}
        {visual === "tally" && <SystemGraph variant="tally" />}
      </PointerRig>
      <AmbientDust />
    </SceneCanvas>
  );
}

/** Abstract infrastructure, identity and ledger diagrams rather than object stand-ins. */
function SystemGraph({ variant }: { variant: "graph" | "identity" | "tally" }) {
  const points = useMemo(() => {
    if (variant === "identity") return Array.from({ length: 9 }, (_, i) => {
      const a = i / 9 * Math.PI * 2;
      return v(Math.cos(a) * 2.3, Math.sin(a) * 1.65, -0.3);
    });
    if (variant === "tally") return Array.from({ length: 6 }, (_, i) => v(-2 + i * 0.8, -0.9, 0));
    return [v(-2.4, 1, 0), v(-0.8, 1.5, -0.5), v(1, 1.2, 0), v(2.3, 0, -0.3), v(0.9, -1.2, 0.4), v(-1, -1.3, 0.3), v(-2.1, -0.4, -0.2)];
  }, [variant]);
  const center = useMemo(() => v(0, variant === "tally" ? 1.1 : 0, 0.3), [variant]);
  const segments = useMemo<[THREE.Vector3, THREE.Vector3][]>(() => variant === "graph" ? points.flatMap((p, i) => {
    const next = points[(i + 1) % points.length];
    return next ? [[p, next] as [THREE.Vector3, THREE.Vector3], [p, center] as [THREE.Vector3, THREE.Vector3]] : [];
  }) : points.map((p) => [p, center]), [points, center, variant]);
  const curves = useMemo(() => segments.map(([a, b]) => new THREE.LineCurve3(a, b)), [segments]);
  const color = variant === "graph" ? palette.warm : variant === "identity" ? palette.cyan : palette.success;
  return <>
    <Links segments={segments} color={color} opacity={0.55} />
    <Flow curves={curves} color={color} perCurve={1} size={0.12} speed={0.25} />
    <Float speed={1.5} floatIntensity={0.2} rotationIntensity={0.15}>
      <mesh position={center}><octahedronGeometry args={[0.55, 0]} />{metal(palette.navy, color, 0.8)}<Edges color={color} /></mesh>
    </Float>
    {points.map((point, i) => <group key={i} position={point}>
      <mesh><boxGeometry args={variant === "tally" ? [0.35, 0.4 + i * 0.17, 0.3] : [0.44, 0.44, 0.44]} />{metal(palette.navy, i % 3 === 0 ? palette.violet : color, 0.5)}<Edges color={i % 3 === 0 ? palette.violet : color} /></mesh>
      {variant === "identity" && <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.4, 0.014, 8, 32]} /><meshBasicMaterial color={color} /></mesh>}
    </group>)}
    {variant === "tally" && <Line points={[v(-2.6, -1.65, 0), v(2.6, -1.65, 0)]} color={palette.success} lineWidth={2} />}
  </>;
}

function AmbientDust() {
  const { low } = useQuality();
  return <Particles count={low ? 90 : 220} inner={3} outer={6.5} size={0.04} />;
}

function Spin({ speed = 0.12, children }: { speed?: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += Math.min(d, 0.05) * speed;
  });
  return <group ref={ref}>{children}</group>;
}

const metal = (color: string, emissive: string, intensity = 0.5) => (
  <meshStandardMaterial
    color={color}
    emissive={emissive}
    emissiveIntensity={intensity}
    metalness={0.6}
    roughness={0.25}
  />
);

/* ---------- 01 Nethra: shield + endpoint devices + compliance board ---------- */
function ShieldScene() {
  const shield = useShieldGeometry(0.18);
  const devices = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return v(Math.cos(a) * 2.5, Math.sin(i * 1.7) * 0.5, Math.sin(a) * 2.5);
      }),
    [],
  );
  const links = useMemo(() => devices.map((d) => [v(0, 0, 0), d] as [THREE.Vector3, THREE.Vector3]), [devices]);
  const curves = useMemo(() => devices.map((d) => new THREE.LineCurve3(d, v(0, 0, 0))), [devices]);
  const check = useMemo(() => [v(-0.2, 0.02, 0.2), v(-0.05, -0.15, 0.2), v(0.25, 0.2, 0.2)], []);
  return (
    <>
      <Dashboard position={[0, 0.3, -2.4]} />
      <Spin speed={0.15}>
        <Glow scale={4} color={palette.blue} opacity={0.45} />
        <Float speed={2} floatIntensity={0.4} rotationIntensity={0.2}>
          <group scale={1.5}>
            <mesh geometry={shield}>{metal(palette.blue, palette.blue, 0.55)}</mesh>
            <Line points={check} color={palette.cyan} lineWidth={3} />
          </group>
        </Float>
        <Links segments={links} opacity={0.3} />
        <Flow curves={curves} perCurve={2} color={palette.success} size={0.14} />
        {devices.map((d, i) => (
          <Device key={i} position={d} kind={i % 3} ok={i !== 4} />
        ))}
      </Spin>
    </>
  );
}

function Device({ position, kind, ok }: { position: THREE.Vector3; kind: number; ok: boolean }) {
  const screen = ok ? palette.cyan : palette.warm;
  return (
    <Float speed={1.5} floatIntensity={0.4} rotationIntensity={0.3}>
      <group position={position} scale={0.55}>
        {kind === 0 && (
          <>
            <RoundedBox args={[1, 0.06, 0.7]} radius={0.02} position={[0, -0.3, 0.1]}>
              {metal(palette.navy, palette.blue, 0.2)}
            </RoundedBox>
            <group position={[0, 0.05, -0.25]} rotation={[-0.25, 0, 0]}>
              <RoundedBox args={[1, 0.65, 0.04]} radius={0.02}>
                {metal(palette.navy, palette.blue, 0.2)}
              </RoundedBox>
              <mesh position={[0, 0, 0.025]}>
                <planeGeometry args={[0.88, 0.53]} />
                <meshBasicMaterial color={screen} transparent opacity={0.55} />
              </mesh>
            </group>
          </>
        )}
        {kind === 1 && (
          <>
            <RoundedBox args={[1.1, 0.7, 0.05]} radius={0.02}>
              {metal(palette.navy, palette.blue, 0.2)}
            </RoundedBox>
            <mesh position={[0, 0, 0.03]}>
              <planeGeometry args={[0.98, 0.58]} />
              <meshBasicMaterial color={screen} transparent opacity={0.5} />
            </mesh>
            <mesh position={[0, -0.5, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.3, 12]} />
              {metal(palette.navy, palette.blue, 0.2)}
            </mesh>
          </>
        )}
        {kind === 2 && (
          <>
            <RoundedBox args={[0.6, 1, 0.6]} radius={0.04}>
              {metal(palette.navy, palette.violet, 0.25)}
            </RoundedBox>
            {[0.25, 0, -0.25].map((y) => (
              <mesh key={y} position={[0, y, 0.31]}>
                <planeGeometry args={[0.45, 0.06]} />
                <meshBasicMaterial color={screen} />
              </mesh>
            ))}
          </>
        )}
        <Glow scale={1.4} color={screen} opacity={0.35} />
      </group>
    </Float>
  );
}

function Dashboard({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <RoundedBox args={[4.4, 2.4, 0.03]} radius={0.06}>
        <meshPhysicalMaterial color={palette.glass} transparent opacity={0.07} roughness={0.1} depthWrite={false} />
        <Edges color={palette.blue} transparent opacity={0.5} />
      </RoundedBox>
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => (
          <mesh key={`${r}-${c}`} position={[-1.75 + c * 0.7, 0.75 - r * 0.5, 0.03]}>
            <planeGeometry args={[0.55, 0.3]} />
            <meshBasicMaterial
              color={(r * 6 + c) % 7 === 3 ? palette.warm : (r + c) % 2 ? palette.success : palette.cyan}
              transparent
              opacity={0.16}
            />
          </mesh>
        )),
      )}
    </group>
  );
}

/* ---------- 02 JEDAI: panels, containers, database ---------- */
function ObservabilityScene() {
  const containers = useMemo(() => [-1.8, -0.6, 0.6, 1.8].map((x) => v(x, -1.5, 0.6)), []);
  const db = v(0, -0.2, -0.3);
  const panels = useMemo(() => [v(-2.3, 1.2, -0.6), v(0, 1.6, -1.1), v(2.3, 1.2, -0.6)], []);
  const curves = useMemo(
    () => [
      ...containers.map((c) => new THREE.QuadraticBezierCurve3(c, v(c.x * 0.5, -0.9, 0.4), db)),
      ...panels.map((p) => new THREE.QuadraticBezierCurve3(db, v(p.x * 0.4, 0.8, 0), p)),
    ],
    [containers, panels, db],
  );
  const curveLines = useMemo(() => curves.map((c) => c.getPoints(24)), [curves]);
  return (
    <>
      {curveLines.map((pts, i) => (
        <Line key={i} points={pts} color={i < 4 ? palette.cyan : palette.violet} lineWidth={1} transparent opacity={0.35} />
      ))}
      <Flow curves={curves} perCurve={2} size={0.13} speed={0.35} />
      <Database position={db} />
      {containers.map((c, i) => (
        <Float key={i} speed={1.6} floatIntensity={0.3} rotationIntensity={0.4}>
          <mesh position={c}>
            <boxGeometry args={[0.55, 0.55, 0.55]} />
            {metal(palette.navy, i % 2 ? palette.blue : palette.cyan, 0.35)}
            <Edges color={palette.cyan} />
          </mesh>
        </Float>
      ))}
      {panels.map((p, i) => (
        <Float key={i} speed={1.2 + i * 0.2} floatIntensity={0.5} rotationIntensity={0.1}>
          <group position={p} rotation={[0, -p.x * 0.18, 0]}>
            <RoundedBox args={[1.8, 1.05, 0.03]} radius={0.05}>
              <meshPhysicalMaterial color={palette.glass} transparent opacity={0.1} roughness={0.1} clearcoat={1} depthWrite={false} />
              <Edges color={palette.cyan} transparent opacity={0.55} />
            </RoundedBox>
            <LiveBars seed={i} />
          </group>
        </Float>
      ))}
    </>
  );
}

function Database({ position }: { position: THREE.Vector3 }) {
  return (
    <group position={position} scale={0.65}>
      <Glow scale={3} color={palette.violet} opacity={0.45} />
      {[0.45, 0, -0.45].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.36, 40]} />
          {metal(palette.navy, palette.violet, 0.75)}
        </mesh>
      ))}
    </group>
  );
}

function LiveBars({ seed }: { seed: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const color = [palette.cyan, palette.success, palette.blue][seed] ?? palette.cyan;
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const h = 0.15 + (Math.sin(t * (1.2 + seed * 0.3) + i * 0.9 + seed) * 0.5 + 0.5) * 0.55;
      m.scale.y = h;
      m.position.y = -0.38 + h / 2;
    });
  });
  return (
    <group position={[0, 0, 0.03]}>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m; }} position={[-0.72 + i * 0.18, 0, 0]}>
          <boxGeometry args={[0.1, 1, 0.01]} />
          <meshBasicMaterial color={color} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- 03 AWS: cloud, security boundary, servers ---------- */
function CloudScene() {
  const shield = useShieldGeometry(0.08);
  const servers = useMemo(() => {
    const out: THREE.Vector3[] = [];
    for (let x = -1; x <= 1; x++) for (let z = 0; z < 2; z++) out.push(v(x * 1.1, -1.1, z * 1 - 0.5));
    return out;
  }, []);
  const cloud = v(0, 1.6, 0);
  const curves = useMemo(
    () => servers.map((s) => new THREE.QuadraticBezierCurve3(v(s.x, s.y + 0.5, s.z), v(s.x * 0.6, 0.6, s.z + 0.4), cloud)),
    [servers, cloud],
  );
  const curveLines = useMemo(() => curves.map((c) => c.getPoints(24)), [curves]);
  return (
    <Spin speed={0.1}>
      <group position={cloud} scale={0.9}>
        <Glow scale={4.5} color={palette.cyan} opacity={0.35} />
        {[
          [-0.7, -0.1, 0, 0.5],
          [0, 0.2, 0, 0.7],
          [0.7, -0.1, 0, 0.5],
          [0.2, -0.2, 0.3, 0.45],
          [-0.3, -0.2, -0.3, 0.45],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x ?? 0, y ?? 0, z ?? 0]}>
            <sphereGeometry args={[r ?? 0.5, 32, 32]} />
            <meshPhysicalMaterial color={palette.glass} emissive={palette.blue} emissiveIntensity={0.35} roughness={0.15} metalness={0.2} clearcoat={1} transparent opacity={0.9} />
          </mesh>
        ))}
      </group>
      {curveLines.map((pts, i) => (
        <Line key={i} points={pts} color={palette.cyan} lineWidth={1} transparent opacity={0.3} />
      ))}
      <Flow curves={curves} perCurve={2} size={0.12} speed={0.3} color={palette.warm} />
      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[4.2, 1.6, 2.4]} />
        <meshBasicMaterial color={palette.blue} transparent opacity={0.04} depthWrite={false} />
        <Edges color={palette.blue} />
      </mesh>
      {servers.map((s, i) => (
        <group key={i} position={s}>
          <RoundedBox args={[0.6, 1, 0.55]} radius={0.04}>
            {metal(palette.navy, palette.blue, 0.2)}
          </RoundedBox>
          {[0.3, 0.1, -0.1, -0.3].map((y) => (
            <mesh key={y} position={[0, y, 0.28]}>
              <planeGeometry args={[0.45, 0.05]} />
              <meshBasicMaterial color={(i + y * 10) % 3 > 1 ? palette.success : palette.cyan} />
            </mesh>
          ))}
        </group>
      ))}
      <Float speed={2} floatIntensity={0.5}>
        <mesh geometry={shield} position={[2.3, -0.1, 1.3]} scale={0.7}>
          {metal(palette.blue, palette.blue, 0.6)}
        </mesh>
      </Float>
    </Spin>
  );
}

/* ---------- 04 RAG: documents orbiting a knowledge core ---------- */
function RagScene() {
  const docs = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return v(Math.cos(a) * 2.6, Math.sin(i * 2.1) * 0.9, Math.sin(a) * 2.6);
      }),
    [],
  );
  const graph = useMemo(() => fibonacciSphere(26, 1.6), []);
  const graphLinks = useMemo(() => nearestLinks(graph, 3), [graph]);
  const curves = useMemo(() => docs.map((d) => new THREE.LineCurve3(d, v(0, 0, 0))), [docs]);
  const core = useRef<THREE.Mesh>(null);
  useFrame((_, d) => {
    if (core.current) {
      core.current.rotation.x += Math.min(d, 0.05) * 0.3;
      core.current.rotation.y += Math.min(d, 0.05) * 0.4;
    }
  });
  return (
    <Spin speed={0.12}>
      <Glow scale={5} color={palette.violet} opacity={0.4} />
      <Glow scale={2.4} color={palette.cyan} opacity={0.6} />
      <mesh ref={core}>
        <icosahedronGeometry args={[0.6, 0]} />
        {metal(palette.navy, palette.violet, 1)}
        <Edges color={palette.cyan} />
      </mesh>
      <Links segments={graphLinks} color={palette.violet} opacity={0.4} />
      {graph.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.035, 10, 10]} />
          <meshBasicMaterial color={i % 4 ? palette.cyan : palette.violet} />
        </mesh>
      ))}
      <Flow curves={curves} perCurve={1} size={0.14} speed={0.28} />
      {docs.map((d, i) => (
        <Float key={i} speed={1.4} floatIntensity={0.4} rotationIntensity={0.25}>
          <group position={d} rotation={[0, -Math.atan2(d.z, d.x) + Math.PI / 2, 0]} scale={0.7}>
            <RoundedBox args={[0.55, 0.72, 0.02]} radius={0.03}>
              <meshPhysicalMaterial color={palette.glass} transparent opacity={0.22} roughness={0.1} clearcoat={1} depthWrite={false} />
              <Edges color={palette.cyan} transparent opacity={0.6} />
            </RoundedBox>
            {[0.22, 0.12, 0.02, -0.08, -0.18].map((y, j) => (
              <mesh key={y} position={[-0.04 * (j % 2), y, 0.02]}>
                <planeGeometry args={[0.38 - (j % 2) * 0.08, 0.03]} />
                <meshBasicMaterial color={palette.glass} transparent opacity={0.6} />
              </mesh>
            ))}
          </group>
        </Float>
      ))}
    </Spin>
  );
}
