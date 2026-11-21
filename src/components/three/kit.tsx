/**
 * Shared 3D building blocks. Only imported by lazily-loaded scene modules,
 * so none of this runs during SSR.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import * as THREE from "three";

export const palette = {
  blue: "#4d8dff",
  cyan: "#5ee7ff",
  violet: "#9b6bff",
  success: "#4fe3b0",
  warm: "#ffc56b",
  navy: "#0d1424",
  ink: "#080b12",
  glass: "#9cc2ff",
} as const;

export type Quality = { low: boolean; reduced: boolean };
const QualityContext = createContext<Quality>({ low: false, reduced: false });
export const useQuality = () => useContext(QualityContext);

function readQuality(): Quality {
  const low =
    window.matchMedia("(max-width: 900px)").matches ||
    window.matchMedia("(pointer: coarse)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return { low, reduced };
}

/** Window-wide normalized pointer (-1..1); scenes read it without React state. */
export const pointer = { x: 0, y: 0 };
let pointerBound = false;
function bindPointer() {
  if (pointerBound) return;
  pointerBound = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}

export function SceneCanvas({
  children,
  camera = [0, 0, 8],
  fov = 40,
}: {
  children: ReactNode;
  camera?: [number, number, number];
  fov?: number;
}) {
  const [quality] = useState(readQuality);
  useEffect(bindPointer, []);
  return (
    <Canvas
      dpr={[1, quality.low ? 1.25 : 1.75]}
      gl={{ antialias: !quality.low, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: camera, fov }}
      frameloop={quality.reduced ? "demand" : "always"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
        requestAnimationFrame(() => {
          gl.domElement.closest("[data-scene]")?.setAttribute("data-scene-ready", "true");
        });
      }}
    >
      <QualityContext.Provider value={quality}>
        <StudioLights />
        {children}
      </QualityContext.Provider>
    </Canvas>
  );
}

function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} color="#cfe0ff" />
      <pointLight position={[-4, -2, 3]} intensity={18} color={palette.violet} distance={14} />
      <Environment resolution={128}>
        <Lightformer intensity={2.2} position={[0, 5, 2]} scale={[10, 4, 1]} color="#bcd4ff" />
        <Lightformer
          intensity={1.4}
          color={palette.cyan}
          position={[-6, 0, 0]}
          rotation-y={Math.PI / 2}
          scale={[12, 2, 1]}
        />
        <Lightformer
          intensity={1.2}
          color={palette.violet}
          position={[6, -1, -2]}
          rotation-y={-Math.PI / 2}
          scale={[12, 2, 1]}
        />
      </Environment>
    </>
  );
}

/** Tilts its children toward the pointer with exponential smoothing. */
export function PointerRig({
  children,
  strength = 0.35,
  spin = 0.08,
}: {
  children: ReactNode;
  strength?: number;
  spin?: number;
}) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const k = 1 - Math.exp(-2.5 * dt);
    if (outer.current) {
      outer.current.rotation.x += (pointer.y * strength * 0.6 - outer.current.rotation.x) * k;
      outer.current.rotation.y += (pointer.x * strength - outer.current.rotation.y) * k;
    }
    if (inner.current) inner.current.rotation.y += spin * dt;
  });
  return (
    <group ref={outer}>
      <group ref={inner}>{children}</group>
    </group>
  );
}

let glowTexture: THREE.Texture | null = null;
export function getGlowTexture() {
  if (glowTexture) return glowTexture;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  if (g) {
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.18, "rgba(255,255,255,0.65)");
    grd.addColorStop(0.45, "rgba(255,255,255,0.16)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
  }
  glowTexture = new THREE.CanvasTexture(c);
  glowTexture.colorSpace = THREE.SRGBColorSpace;
  return glowTexture;
}

export function Glow({
  color = palette.cyan,
  scale = 3,
  opacity = 0.6,
  position,
}: {
  color?: string;
  scale?: number;
  opacity?: number;
  position?: [number, number, number];
}) {
  const map = useMemo(getGlowTexture, []);
  return (
    <sprite scale={scale} position={position ?? [0, 0, 0]}>
      <spriteMaterial
        map={map}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  );
}

/** Slowly rotating particle shell. */
export function Particles({
  count,
  inner = 3.5,
  outer = 7,
  color = palette.glass,
  size = 0.05,
}: {
  count: number;
  inner?: number;
  outer?: number;
  color?: string;
  size?: number;
}) {
  const ref = useRef<THREE.Points>(null);
  const map = useMemo(getGlowTexture, []);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = inner + Math.random() * (outer - inner);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count, inner, outer]);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y -= Math.min(d, 0.05) * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={map}
        size={size}
        color={color}
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/** Straight line segments in one draw call. */
export function Links({
  segments,
  color = palette.cyan,
  opacity = 0.28,
}: {
  segments: [THREE.Vector3, THREE.Vector3][];
  color?: string;
  opacity?: number;
}) {
  const positions = useMemo(() => {
    const arr = new Float32Array(segments.length * 6);
    segments.forEach(([a, b], i) => {
      arr.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
    });
    return arr;
  }, [segments]);
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

/** Data packets travelling along curves. */
export function Flow({
  curves,
  color = palette.cyan,
  size = 0.12,
  speed = 0.3,
  perCurve = 2,
}: {
  curves: THREE.Curve<THREE.Vector3>[];
  color?: string;
  size?: number;
  speed?: number;
  perCurve?: number;
}) {
  const geo = useRef<THREE.BufferGeometry>(null);
  const map = useMemo(getGlowTexture, []);
  const n = curves.length * perCurve;
  const offsets = useMemo(
    () => Array.from({ length: n }, (_, i) => (i % perCurve) / perCurve + Math.random() * 0.15),
    [n, perCurve],
  );
  const positions = useMemo(() => {
    const arr = new Float32Array(n * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      curves[Math.floor(i / perCurve)]?.getPointAt((offsets[i] ?? 0) % 1, v);
      arr.set([v.x, v.y, v.z], i * 3);
    }
    return arr;
  }, [curves, n, perCurve, offsets]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed;
    for (let i = 0; i < n; i++) {
      const c = curves[Math.floor(i / perCurve)];
      if (!c) continue;
      c.getPointAt((t + (offsets[i] ?? 0)) % 1, tmp);
      positions[i * 3] = tmp.x;
      positions[i * 3 + 1] = tmp.y;
      positions[i * 3 + 2] = tmp.z;
    }
    const attr = geo.current?.getAttribute("position");
    if (attr) attr.needsUpdate = true;
  });
  return (
    <points>
      <bufferGeometry ref={geo}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={map}
        size={size}
        color={color}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

export function fibonacciSphere(n: number, radius: number) {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(n - 1, 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push(new THREE.Vector3(Math.cos(th) * r * radius, y * radius, Math.sin(th) * r * radius));
  }
  return pts;
}

export function nearestLinks(points: THREE.Vector3[], k: number) {
  const segs: [THREE.Vector3, THREE.Vector3][] = [];
  const seen = new Set<string>();
  points.forEach((p, i) => {
    const near = points
      .map((q, j) => ({ j, d: p.distanceToSquared(q) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, k);
    near.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) return;
      seen.add(key);
      const q = points[j];
      if (q) segs.push([p, q]);
    });
  });
  return segs;
}

export function useShieldGeometry(depth = 0.14) {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.62);
    s.quadraticCurveTo(0.28, 0.5, 0.52, 0.48);
    s.lineTo(0.5, 0.02);
    s.quadraticCurveTo(0.44, -0.42, 0, -0.66);
    s.quadraticCurveTo(-0.44, -0.42, -0.5, 0.02);
    s.lineTo(-0.52, 0.48);
    s.quadraticCurveTo(-0.28, 0.5, 0, 0.62);
    const g = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 3,
    });
    g.center();
    return g;
  }, [depth]);
  useEffect(() => () => geo.dispose(), [geo]);
  return geo;
}

/** Re-render once on demand-mode canvases after layout settles. */
export function useInvalidateOnMount() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    invalidate();
  }, [invalidate]);
}
