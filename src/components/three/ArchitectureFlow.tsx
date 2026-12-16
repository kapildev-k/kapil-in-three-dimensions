import { OrbitControls, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { CaseStudy } from "@/content/case-studies";
import {
  architectureLayers,
  getLayeredArchitecture,
  type ArchitectureLayer,
} from "@/content/architecture-flow";
import { Glow, Links, palette } from "./kit";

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
      camera={{ position: [0, 3.2, 8.8], fov: 40, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
    >
      <fog attach="fog" args={[palette.ink, 16, 30]} />
      <CameraFit />
      <OrbitControls
        makeDefault
        target={[0, 0, 0]}
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.55}
        minAzimuthAngle={-0.38}
        maxAzimuthAngle={0.38}
        minPolarAngle={1.05}
        maxPolarAngle={1.45}
      />
      <ArchitectureWorld study={study} replayKey={replayKey} />
      <ReadySignal />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.5} luminanceThreshold={0.32} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}

function CameraFit() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  useEffect(() => {
    if (size.height === 0) return;
    const aspect = size.width / size.height;
    const scale = Math.max(1, 1.75 / aspect);
    camera.position.set(0, 3.2 * scale, 8.8 * scale);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.height, size.width]);

  return null;
}

function ArchitectureWorld({ study, replayKey }: { study: CaseStudy; replayKey: number }) {
  const [selected, setSelected] = useState<string | null>(null);
  const nodes = useMemo(() => getLayeredArchitecture(study), [study]);
  const vectors = useMemo(
    () => new Map(nodes.map((node) => [node.id, new THREE.Vector3(...node.position)])),
    [nodes],
  );
  const segmentsForEdges = useMemo(
    () => (allow: (from: string, to: string) => boolean) =>
      study.architectureEdges.flatMap((edge) => {
        if (!allow(edge.from, edge.to)) return [];
        const from = vectors.get(edge.from);
        const to = vectors.get(edge.to);
        return from && to ? [[from, to] as [THREE.Vector3, THREE.Vector3]] : [];
      }),
    [study, vectors],
  );
  const segments = useMemo(() => segmentsForEdges(() => true), [segmentsForEdges]);
  const tracedSegments = useMemo(
    () =>
      selected
        ? segmentsForEdges((from, to) => from === selected || to === selected)
        : [],
    [segmentsForEdges, selected],
  );
  const connected = useMemo(() => {
    const ids = new Set(
      study.architectureEdges
        .filter((edge) => edge.from === selected || edge.to === selected)
        .flatMap((edge) => [edge.from, edge.to]),
    );
    if (selected) ids.add(selected);
    return ids;
  }, [selected, study]);

  return (
    <group>
      {architectureLayers.map((layer, index) => (
        <LayerBackdrop key={layer} layer={layer} x={-4.8 + index * 2.4} />
      ))}
      <Links segments={segments} color={palette.cyan} opacity={selected ? 0.1 : 0.58} />
      {selected && <Links segments={tracedSegments} color={palette.cyan} opacity={1} />}
      <ArchitecturePackets
        key={`${replayKey}-${selected ?? "all"}`}
        segments={selected ? tracedSegments : segments}
      />
      {nodes.map((node) => (
        <ArchitectureNodeMesh
          key={node.id}
          label={node.label}
          layer={node.layer}
          position={node.position}
          selected={selected === node.id}
          dimmed={selected !== null && !connected.has(node.id)}
          onSelect={() => setSelected((current) => (current === node.id ? null : node.id))}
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
        <planeGeometry args={[2.12, 5.65]} />
        <meshBasicMaterial
          color={layerColors[layer]}
          transparent
          opacity={0.045}
          depthWrite={false}
        />
      </mesh>
      <sprite position={[0, 2.95, 0]} scale={[1.72, 0.44, 1]}>
        <spriteMaterial map={label} transparent depthWrite={false} />
      </sprite>
    </group>
  );
}

function ArchitectureNodeMesh({
  label,
  layer,
  position,
  selected,
  dimmed,
  onSelect,
}: {
  label: string;
  layer: ArchitectureLayer;
  position: readonly [number, number, number];
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const color = layerColors[layer];
  const texture = useLabelTexture(label, "#f3f8ff");
  return (
    <group
      position={position}
      scale={selected ? 1.06 : 1}
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <Glow scale={selected ? 2.15 : 1.8} color={color} opacity={dimmed ? 0.06 : selected ? 0.7 : 0.32} />
      <RoundedBox args={[1.92, 0.72, 0.2]} radius={0.07} smoothness={2}>
        <meshBasicMaterial
          color={selected ? "#153b4a" : palette.navy}
          transparent
          opacity={dimmed ? 0.24 : 0.98}
        />
      </RoundedBox>
      <sprite position={[0, 0, 0.15]} scale={[1.78, 0.44, 1]}>
        <spriteMaterial map={texture} transparent opacity={dimmed ? 0.25 : 1} depthWrite={false} />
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
        size={0.14}
        transparent
        opacity={0.98}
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
    canvas.width = 768;
    canvas.height = 160;
    const context = canvas.getContext("2d");
    if (context) {
      context.font = "600 44px Inter, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = color;
      context.fillText(text, 384, 80, 700);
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
