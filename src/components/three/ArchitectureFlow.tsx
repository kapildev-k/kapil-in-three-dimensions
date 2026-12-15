import { RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { CaseStudy } from "@/content/case-studies";
import {
  architectureLayers,
  getLayeredArchitecture,
  type ArchitectureLayer,
} from "@/content/architecture-flow";
import { Glow, Links, palette, pointer } from "./kit";

const layerColors: Record<ArchitectureLayer, string> = {
  Source: palette.blue,
  Process: palette.violet,
  Security: palette.cyan,
  Storage: palette.warm,
  Output: palette.success,
};

export default function ArchitectureFlow({
  study,
  replayKey,
}: {
  study: CaseStudy;
  replayKey: number;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 3.8, 10.2], fov: 42, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1;
      }}
    >
      <fog attach="fog" args={[palette.ink, 14, 28]} />
      <ArchitectureWorld study={study} replayKey={replayKey} />
      <ReadySignal />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.45} luminanceThreshold={0.35} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}

function ArchitectureWorld({ study, replayKey }: { study: CaseStudy; replayKey: number }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => getLayeredArchitecture(study), [study]);
  const vectors = useMemo(
    () => new Map(nodes.map((node) => [node.id, new THREE.Vector3(...node.position)])),
    [nodes],
  );
  const segments = useMemo(
    () =>
      study.architectureEdges.flatMap((edge) => {
        const from = vectors.get(edge.from);
        const to = vectors.get(edge.to);
        return from && to ? [[from, to] as [THREE.Vector3, THREE.Vector3]] : [];
      }),
    [study, vectors],
  );

  useFrame((state, delta) => {
    const damping = 1 - Math.exp(-3 * Math.min(delta, 0.05));
    state.camera.position.x += (pointer.x * 0.45 - state.camera.position.x) * damping;
    state.camera.position.y += (3.8 - pointer.y * 0.25 - state.camera.position.y) * damping;
    state.camera.lookAt(0, 0, 0);
    if (group.current)
      group.current.rotation.y += (pointer.x * 0.025 - group.current.rotation.y) * damping;
  });

  return (
    <group ref={group}>
      {architectureLayers.map((layer, index) => (
        <LayerBackdrop key={layer} layer={layer} x={-4.8 + index * 2.4} />
      ))}
      <Links segments={segments} color={palette.cyan} opacity={0.48} />
      <ArchitecturePackets key={replayKey} segments={segments} />
      {nodes.map((node) => (
        <ArchitectureNodeMesh
          key={node.id}
          label={node.label}
          layer={node.layer}
          position={node.position}
        />
      ))}
    </group>
  );
}

function LayerBackdrop({ layer, x }: { layer: ArchitectureLayer; x: number }) {
  const label = useLabelTexture(layer, layerColors[layer]);
  return (
    <group position={[x, 0, -0.35]}>
      <mesh>
        <planeGeometry args={[2.05, 4.5]} />
        <meshBasicMaterial
          color={layerColors[layer]}
          transparent
          opacity={0.035}
          depthWrite={false}
        />
      </mesh>
      <sprite position={[0, 2.55, 0]} scale={[1.5, 0.36, 1]}>
        <spriteMaterial map={label} transparent depthWrite={false} />
      </sprite>
    </group>
  );
}

function ArchitectureNodeMesh({
  label,
  layer,
  position,
}: {
  label: string;
  layer: ArchitectureLayer;
  position: readonly [number, number, number];
}) {
  const color = layerColors[layer];
  const texture = useLabelTexture(label, "#e8f4ff");
  return (
    <group position={position}>
      <Glow scale={1.65} color={color} opacity={0.24} />
      <RoundedBox args={[1.75, 0.66, 0.18]} radius={0.07} smoothness={2}>
        <meshBasicMaterial color={palette.navy} transparent opacity={0.96} />
      </RoundedBox>
      <sprite position={[0, 0, 0.13]} scale={[1.6, 0.4, 1]}>
        <spriteMaterial map={texture} transparent depthWrite={false} />
      </sprite>
    </group>
  );
}

function ArchitecturePackets({ segments }: { segments: [THREE.Vector3, THREE.Vector3][] }) {
  const geometry = useRef<THREE.BufferGeometry>(null);
  const start = useRef<number | null>(null);
  const count = segments.length * 2;
  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  const curves = useMemo(
    () => segments.map(([from, to]) => new THREE.LineCurve3(from, to)),
    [segments],
  );
  const point = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (start.current === null) start.current = state.clock.elapsedTime;
    const time = (state.clock.elapsedTime - start.current) * 0.3;
    for (let index = 0; index < count; index++) {
      const curve = curves[Math.floor(index / 2)];
      if (!curve) continue;
      const offset = (index % 2) * 0.5;
      curve.getPointAt((time + offset) % 1, point);
      positions[index * 3] = point.x;
      positions[index * 3 + 1] = point.y;
      positions[index * 3 + 2] = point.z + 0.18;
    }
    const attribute = geometry.current?.getAttribute("position");
    if (attribute) attribute.needsUpdate = true;
  });

  return (
    <points>
      <bufferGeometry ref={geometry}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={palette.cyan}
        size={0.12}
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function useLabelTexture(text: string, color: string) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    if (context) {
      context.font = "500 30px Inter, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = color;
      context.fillText(text, 256, 64, 480);
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.minFilter = THREE.LinearFilter;
    return map;
  }, [text, color]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function ReadySignal() {
  const ready = useRef(false);
  useFrame(({ gl }) => {
    if (ready.current) return;
    ready.current = true;
    gl.domElement.closest("[data-scene]")?.setAttribute("data-scene-ready", "true");
  });
  return null;
}
