import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  attackPath,
  cameraViews,
  getSkillOrbPosition,
  networkNodes,
  stageGroups,
  type NetworkNode,
  type StoryStage,
} from "@/content/scene";
import { Flow, Glow, Links, palette, pointer } from "./kit";

const NODE_COLORS = {
  cloud: palette.cyan,
  security: palette.blue,
  backend: palette.violet,
  frontend: palette.warm,
  observability: palette.success,
} as const;

export default function PortfolioNetwork({
  stage = "hero",
  paused = false,
}: {
  stage?: StoryStage;
  paused?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: cameraViews.hero, fov: 42, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
      }}
    >
      <SceneContent stage={stage} />
    </Canvas>
  );
}

function SceneContent({ stage }: { stage: StoryStage }) {
  return (
    <>
      <color attach="background" args={[palette.ink]} />
      <fog attach="fog" args={[palette.ink, 11, 25]} />
      <ambientLight intensity={0.5} />
      <NetworkWorld stage={stage} />
      <ReadySignal />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.95} luminanceThreshold={0.24} luminanceSmoothing={0.5} mipmapBlur />
        <Vignette eskil={false} offset={0.18} darkness={0.55} />
      </EffectComposer>
    </>
  );
}

function NetworkWorld({ stage }: { stage: StoryStage }) {
  const group = useRef<THREE.Group>(null);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);
  const desiredCamera = useMemo(() => new THREE.Vector3(), []);
  const nodes = useMemo(
    () => networkNodes.map((node) => ({ ...node, vector: new THREE.Vector3(...node.position) })),
    [],
  );
  const links = useMemo(
    () =>
      nearestNodeLinks(
        nodes.map((node) => node.vector),
        2,
      ),
    [nodes],
  );
  const attackVectors = useMemo(
    () =>
      attackPath
        .map((id) => nodes.find((node) => node.id === id)?.vector)
        .filter((node): node is THREE.Vector3 => !!node),
    [nodes],
  );
  const attackSegments = useMemo(
    () =>
      attackVectors.slice(0, -1).flatMap((from, index) => {
        const to = attackVectors[index + 1];
        return to ? [[from, to] as [THREE.Vector3, THREE.Vector3]] : [];
      }),
    [attackVectors],
  );
  const attackCurves = useMemo(
    () => attackSegments.map(([from, to]) => new THREE.LineCurve3(from, to)),
    [attackSegments],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damping = 1 - Math.exp(-2.8 * dt);
    const view = cameraViews[stage];
    desiredCamera.set(view[0] + pointer.x * 0.32, view[1] - pointer.y * 0.22, view[2]);
    state.camera.position.lerp(desiredCamera, damping);
    lookTarget.set(stage === "hero" ? 1.65 : 0, stage === "hero" ? -0.35 : 0, 0);
    state.camera.lookAt(lookTarget);
    if (group.current) {
      group.current.rotation.y += dt * (stage === "hero" ? 0.055 : 0.025);
      group.current.rotation.x += (pointer.y * 0.055 - group.current.rotation.x) * damping;
      const targetX = stage === "hero" ? 3.15 : 0;
      const targetY = stage === "hero" ? -0.5 : 0;
      group.current.position.x += (targetX - group.current.position.x) * damping;
      group.current.position.y += (targetY - group.current.position.y) * damping;
    }
  });

  return (
    <group ref={group} position={[3.15, -0.5, 0]}>
      <Links segments={links} color={palette.blue} opacity={0.26} />
      <Links segments={attackSegments} color={palette.cyan} opacity={0.95} />
      <AttackPath curves={attackCurves} />
      <Flow curves={attackCurves} perCurve={4} speed={0.42} size={0.22} />
      {nodes.map((node, index) => (
        <NetworkOrb
          key={node.id}
          node={node}
          index={index}
          stage={stage}
          active={stageGroups[stage].includes(node.group)}
          attack={attackPath.includes(node.id as (typeof attackPath)[number])}
        />
      ))}
    </group>
  );
}

function AttackPath({ curves }: { curves: THREE.LineCurve3[] }) {
  const geometries = useMemo(
    () => curves.map((curve) => new THREE.TubeGeometry(curve, 16, 0.022, 6, false)),
    [curves],
  );
  useEffect(() => () => geometries.forEach((geometry) => geometry.dispose()), [geometries]);

  return geometries.map((geometry, index) => (
    <mesh key={index} geometry={geometry}>
      <meshBasicMaterial
        color={palette.cyan}
        transparent
        opacity={0.82}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  ));
}

function NetworkOrb({
  node,
  index,
  stage,
  active,
  attack,
}: {
  node: NetworkNode;
  index: number;
  stage: StoryStage;
  active: boolean;
  attack: boolean;
}) {
  const orb = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const target = useMemo(() => new THREE.Vector3(), []);
  const skillPosition = useMemo(() => getSkillOrbPosition(node), [node]);
  const color = attack ? palette.cyan : NODE_COLORS[node.group];
  const label = useLabelTexture(node.label, active || attack);
  useFrame((state, delta) => {
    const damping = 1 - Math.exp(-3.2 * Math.min(delta, 0.05));
    const position = stage === "skills" ? skillPosition : node.position;
    target.set(...position);
    orb.current?.position.lerp(target, damping);
    if (!mesh.current || (!attack && !active)) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8 + index * 0.7) * 0.12;
    mesh.current.scale.setScalar(pulse);
  });
  return (
    <group ref={orb} position={node.position}>
      <Glow scale={attack ? 1.7 : 1.15} color={color} opacity={active || attack ? 0.88 : 0.32} />
      <mesh ref={mesh}>
        <sphereGeometry args={[attack ? 0.16 : 0.105, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={active || attack ? 1 : 0.55} />
      </mesh>
      <sprite position={[0, 0.43, 0]} scale={[1.65, 0.42, 1]}>
        <spriteMaterial
          map={label}
          transparent
          opacity={active || attack ? 1 : 0.62}
          depthWrite={false}
        />
      </sprite>
    </group>
  );
}

function useLabelTexture(text: string, emphasized: boolean) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    if (context) {
      context.clearRect(0, 0, 512, 128);
      context.beginPath();
      context.roundRect(18, 20, 476, 88, 18);
      context.fillStyle = emphasized ? "rgba(8, 11, 18, 0.9)" : "rgba(8, 11, 18, 0.76)";
      context.fill();
      context.strokeStyle = emphasized
        ? "rgba(94, 231, 255, 0.38)"
        : "rgba(156, 194, 255, 0.2)";
      context.lineWidth = 2;
      context.stroke();
      context.font = "600 38px Inter, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = emphasized ? "#f4fdff" : "#c9dcf8";
      context.fillText(text, 256, 64, 440);
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.minFilter = THREE.LinearFilter;
    return map;
  }, [text, emphasized]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function nearestNodeLinks(points: THREE.Vector3[], count: number) {
  const segments: [THREE.Vector3, THREE.Vector3][] = [];
  const seen = new Set<string>();
  points.forEach((point, index) => {
    points
      .map((candidate, candidateIndex) => ({
        candidate,
        candidateIndex,
        distance: point.distanceToSquared(candidate),
      }))
      .filter(({ candidateIndex }) => candidateIndex !== index)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, count)
      .forEach(({ candidate, candidateIndex }) => {
        const key = [index, candidateIndex].sort((a, b) => a - b).join("-");
        if (seen.has(key)) return;
        seen.add(key);
        segments.push([point, candidate]);
      });
  });
  return segments;
}

function ReadySignal() {
  const signaled = useRef(false);
  useFrame(({ gl }) => {
    if (signaled.current) return;
    signaled.current = true;
    gl.domElement.closest("[data-scene]")?.setAttribute("data-scene-ready", "true");
  });
  return null;
}
