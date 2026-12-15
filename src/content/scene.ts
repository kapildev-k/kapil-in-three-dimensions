export type StoryStage = "hero" | "about" | "skills" | "work" | "journey" | "approach" | "contact";

export type SkillGroup = "cloud" | "security" | "backend" | "frontend" | "observability";

export type NetworkNode = {
  id: string;
  label: string;
  group: SkillGroup;
  position: readonly [number, number, number];
};

const labels: ReadonlyArray<readonly [string, SkillGroup]> = [
  ["AWS IAM", "cloud"],
  ["EC2", "cloud"],
  ["S3", "cloud"],
  ["RDS", "cloud"],
  ["Lambda", "cloud"],
  ["ECS", "cloud"],
  ["EKS", "cloud"],
  ["VPC", "cloud"],
  ["CloudTrail", "cloud"],
  ["Cloud Security", "security"],
  ["Endpoint Compliance", "security"],
  ["RBAC", "security"],
  ["Entra ID", "security"],
  ["OAuth 2.0", "security"],
  ["Python", "backend"],
  ["FastAPI", "backend"],
  ["PostgreSQL", "backend"],
  ["Redis", "backend"],
  ["REST APIs", "backend"],
  ["React", "frontend"],
  ["TypeScript", "frontend"],
  ["Tailwind CSS", "frontend"],
  ["Grafana", "observability"],
  ["Prometheus", "observability"],
  ["OpenTelemetry", "observability"],
];

const slugify = (label: string) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");

/** Deterministic positions keep SSR fallback and browser renders stable. */
export const networkNodes: NetworkNode[] = labels.map(([label, group], index) => {
  const y = 1 - (index / (labels.length - 1)) * 2;
  const radius = Math.sqrt(1 - y * y);
  const theta = Math.PI * (3 - Math.sqrt(5)) * index;
  const shell = 3.15 + (index % 4) * 0.16;
  return {
    id: slugify(label),
    label,
    group,
    position: [Math.cos(theta) * radius * shell, y * shell, Math.sin(theta) * radius * shell],
  };
});

export const attackPath = ["aws-iam", "ec2", "rds", "s3"] as const;

export const stageGroups: Record<StoryStage, readonly SkillGroup[]> = {
  hero: ["cloud", "security"],
  about: ["backend", "cloud"],
  skills: ["cloud", "security", "backend", "frontend", "observability"],
  work: ["security", "backend"],
  journey: ["backend", "observability"],
  approach: ["observability", "cloud"],
  contact: ["frontend", "cloud"],
};

const skillCenters: Record<SkillGroup, readonly [number, number, number]> = {
  cloud: [-2.8, 1.25, 0],
  security: [0, 1.55, -0.4],
  backend: [2.8, 0.9, 0],
  frontend: [-1.9, -1.65, 0.3],
  observability: [1.65, -1.65, -0.2],
};

/** Cluster the same network into legible skill groups during the skills chapter. */
export function getSkillOrbPosition(node: NetworkNode): readonly [number, number, number] {
  const siblings = networkNodes.filter((candidate) => candidate.group === node.group);
  const index = Math.max(
    0,
    siblings.findIndex((candidate) => candidate.id === node.id),
  );
  const angle = index * 2.4;
  const radius = 0.45 + (index % 3) * 0.28;
  const center = skillCenters[node.group];
  return [
    center[0] + Math.cos(angle) * radius,
    center[1] + Math.sin(angle) * radius * 0.65,
    center[2] + ((index % 3) - 1) * 0.35,
  ];
}

export const cameraViews: Record<StoryStage, readonly [number, number, number]> = {
  hero: [0, 0.2, 11.8],
  about: [-2.2, 1.1, 9.6],
  skills: [0, 0, 8.7],
  work: [2.4, -0.8, 8.9],
  journey: [-1.4, -1.3, 9.4],
  approach: [1.2, 1.7, 8.8],
  contact: [0, 0, 10.8],
};
