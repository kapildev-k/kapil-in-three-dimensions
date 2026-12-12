export type StoryStage =
  | "hero"
  | "about"
  | "skills"
  | "work"
  | "journey"
  | "approach"
  | "contact";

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

const slugify = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");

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

export const cameraViews: Record<StoryStage, readonly [number, number, number]> = {
  hero: [0, 0.2, 11.8],
  about: [-2.2, 1.1, 9.6],
  skills: [0, 0, 8.7],
  work: [2.4, -0.8, 8.9],
  journey: [-1.4, -1.3, 9.4],
  approach: [1.2, 1.7, 8.8],
  contact: [0, 0, 10.8],
};
