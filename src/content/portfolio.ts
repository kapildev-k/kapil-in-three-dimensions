import { caseStudies, type CaseStudy } from "./case-studies";

/**
 * All portfolio copy lives here. Edit this file to update names, links,
 * employers, dates and project details — components only render it.
 */

export const profile = {
  name: "Kapildev K",
  shortName: "KAPILDEV K.",
  label: "Software Engineer",
  title: "Software Engineer | Cloud Security | Backend Engineering",
  headline: ["Engineering Systems.", "Securing Infrastructure.", "Building What Matters."],
  positioning:
    "I engineer software systems that protect infrastructure, enforce security, and deliver operational intelligence.",
  intro:
    "I build cloud security platforms, endpoint compliance systems, AI-powered applications, and monitoring infrastructure — transforming complex engineering challenges into practical, reliable solutions.",
  introLong:
    "My work spans graph-based attack path analysis, secure endpoint enrollment, private AI retrieval, cross-account AWS monitoring and centralized identity management.",
  story:
    "I don't just build interfaces. I engineer systems that monitor, protect, connect, and improve digital infrastructure.",
};

export const contact = {
  email: "kapilkochi@gmail.com",
  linkedin: "https://www.linkedin.com/in/kapildev-k-69ab1a26b",
  github: "https://github.com/kapildev-k",
  resumeUrl: "/__l5e/assets-v1/d4039fd7-f1cf-42c4-b757-7316a0197022/Kapildev_K_Resume.pdf",
  photoUrl: "/__l5e/assets-v1/e82df2c6-306a-47d1-8e48-e8650cb46ed0/profile-picture.png",
};

export const about = {
  heading: "Engineering Beyond the Interface",
  paragraphs: [
    "I am a Mechanical Engineering graduate who transitioned into IT and developed experience working on software engineering, cloud infrastructure, cybersecurity monitoring, and backend systems.",
    "After working in R&D and quality control at AquaSub Engineering, I brought that same systems-thinking discipline into software: tracing failure paths, validating assumptions and building practical tools for security and operations teams.",
  ],
  highlights: [
    "Software Engineering",
    "Cloud Infrastructure",
    "Security Monitoring",
    "Backend Development",
    "Automation",
    "Database Engineering",
  ],
};

export type SkillCategory = {
  id: string;
  name: string;
  short: string;
  color: "primary" | "cyan" | "violet" | "success" | "warm";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    name: "Backend Engineering",
    short: "Backend",
    color: "primary",
    skills: [
      "Python",
      "FastAPI",
      "REST APIs",
      "SQL",
      "Java",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Automation",
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    short: "Cloud",
    color: "cyan",
    skills: [
      "AWS",
      "EC2",
      "ECS",
      "EKS",
      "VPC",
      "S3",
      "IAM",
      "CloudTrail",
      "VPC Flow Logs",
      "Docker",
      "Linux",
      "Nginx",
    ],
  },
  {
    id: "security",
    name: "Security Engineering",
    short: "Security",
    color: "success",
    skills: [
      "Cloud Security",
      "Endpoint Compliance",
      "IAM Policy Analysis",
      "RBAC",
      "Microsoft Entra ID",
      "OAuth 2.0",
      "Security Monitoring",
      "Log Analysis",
      "SIEM Concepts",
    ],
  },
  {
    id: "ai",
    name: "AI Engineering",
    short: "AI",
    color: "violet",
    skills: [
      "RAG",
      "Embeddings",
      "Vector Search",
      "BM25",
      "ChromaDB",
      "Ollama",
      "Docling",
      "LLM Integration",
    ],
  },
  {
    id: "observability",
    name: "Monitoring & Observability",
    short: "Observability",
    color: "cyan",
    skills: ["Grafana", "Grafana Alloy", "OpenTelemetry", "Prometheus", "CloudWatch"],
  },
  {
    id: "data-graph",
    name: "Graph & Data Modeling",
    short: "Graph",
    color: "violet",
    skills: ["Neo4j", "Apache AGE", "Graph Modeling", "Graph Traversal"],
  },
  {
    id: "frontend",
    name: "Frontend",
    short: "Frontend",
    color: "warm",
    skills: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "JavaScript",
      "HTML",
      "CSS",
      "Capacitor",
    ],
  },
];

export type ProjectVisual =
  "shield" | "observability" | "cloud" | "rag" | "graph" | "identity" | "tally";

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  overview: string;
  technologies: string[];
  contributions: string[];
  visual: ProjectVisual;
  visualCaption: string;
  caseStudy?: CaseStudy;
  objectives: string[];
  decisions: string[];
  securityReliability: string[];
};

// Keep the existing public project URLs while enriching their source content.
const projectMapping: Record<
  string,
  { slug: string; title: string; visual: ProjectVisual; caption: string }
> = {
  cape: {
    slug: "cape",
    title: "CAPE — Cloud Attack Path Analysis",
    visual: "graph",
    caption: "A connected infrastructure graph tracing network and identity attack paths.",
  },
  "nethra-endpoint": {
    slug: "nethra-endpoint-compliance",
    title: "Nethra Endpoint Compliance",
    visual: "shield",
    caption: "Security shield linked to endpoint devices and a compliance dashboard.",
  },
  "private-rag": {
    slug: "private-rag-system",
    title: "Private RAG System",
    visual: "rag",
    caption: "Knowledge engine with document nodes orbiting a central core.",
  },
  "supermarket-tally": {
    slug: "supermarket-tally",
    title: "Supermarket Tally",
    visual: "tally",
    caption: "Cash entries converge into a balanced reconciliation ledger.",
  },
  "aws-monitoring": {
    slug: "aws-cloud-security-monitoring",
    title: "AWS Cloud Security Monitoring",
    visual: "cloud",
    caption: "Cloud environment with servers, a security boundary and data flows.",
  },
  "nethra-rbac": {
    slug: "nethra-rbac",
    title: "Nethra RBAC",
    visual: "identity",
    caption: "A central identity gateway connects nine authorized applications.",
  },
  "jedai-monitoring": {
    slug: "jedai-monitoring-intelligence",
    title: "JEDAI Monitoring Intelligence",
    visual: "observability",
    caption: "Observability command center with panels, container nodes and a database.",
  },
};

export const projects: Project[] = caseStudies.flatMap((study, i) => {
  const mapping = projectMapping[study.slug];
  if (!mapping) return [];
  return [
    {
      slug: mapping.slug,
      index: String(i + 1).padStart(2, "0"),
      title: mapping.title,
      category: study.domain,
      overview: study.description,
      technologies: study.technologies,
      contributions: study.individualContributions ?? study.contributions,
      visual: mapping.visual,
      visualCaption: mapping.caption,
      caseStudy: study,
      objectives: study.contributions.slice(0, 3),
      decisions: study.technicalImplementation.filter((item) =>
        /Graph Storage|AttackerState|Hybrid Indexing|Rank Fusion|Local Inference|Capacitor|Database Schema|Claims Transformation|Reverse Proxy|Alloy Benchmark|Server Policy Evaluator/.test(
          item,
        ),
      ),
      securityReliability: [...study.technicalImplementation, ...study.contributions].filter(
        (item) =>
          /least-privilege|Redaction|RBAC Filter|Role-Based Authorization|Release Verification|Enrollment Pipeline|Audit Engine|DLQ|rate limiting|exception|tamper|signed tokens|transaction locks|session tokens/i.test(
            item,
          ),
      ),
    },
  ];
});

export const results = [
  {
    id: "audit",
    value: 60,
    metric: "~60%",
    label: "Less manual audit effort",
    project: "AWS Security Monitoring",
    detail: "Centralized CloudTrail and VPC Flow Logs across seven AWS accounts.",
    slug: "aws-cloud-security-monitoring",
  },
  {
    id: "latency",
    value: 1,
    metric: "< 1s",
    label: "Local retrieval latency",
    project: "Private RAG System",
    detail: "Hybrid question-answering across internal repositories exceeding 200 pages.",
    slug: "private-rag-system",
  },
  {
    id: "endpoints",
    value: 500,
    metric: "500",
    label: "Endpoints standardized",
    project: "Nethra Endpoint Compliance",
    detail: "Unified posture auditing across Windows, Linux and macOS.",
    slug: "nethra-endpoint-compliance",
  },
  {
    id: "privacy",
    value: 100,
    metric: "100%",
    label: "On-premise data privacy",
    project: "Private RAG System",
    detail: "Embeddings and Ollama inference stay within the local network.",
    slug: "private-rag-system",
  },
  {
    id: "apps",
    value: 9,
    metric: "9",
    label: "Applications, one identity",
    project: "Nethra RBAC",
    detail: "Microsoft Entra ID, delegated roles and centralized access auditing.",
    slug: "nethra-rbac",
  },
  {
    id: "quality",
    value: 15,
    metric: "15 months",
    label: "Without major audit failures",
    project: "AquaSub Engineering",
    detail: "Structured quality verification in an engineering manufacturing environment.",
    slug: null,
  },
] as const;

export type TimelineEntry = {
  phase: string;
  title: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
};

export const timeline: TimelineEntry[] = [
  {
    phase: "Foundation",
    title: "Mechanical Engineering Graduate",
    org: "Engineering degree",
    period: "",
    description:
      "Built a systems-thinking foundation: understanding how complex mechanisms work and fail.",
    tags: ["Systems thinking", "Problem solving"],
  },
  {
    phase: "Quality Engineering",
    title: "R&D / Quality Control Engineer",
    org: "AquaSub Engineering Pvt. Ltd.",
    period: "March 2023 – May 2024",
    description:
      "Contributed to research and development and quality control in an engineering manufacturing environment, maintaining 15 consecutive months without major inspection audit failures.",
    tags: ["Research & Development", "Quality Control", "Verification"],
  },
  {
    phase: "Transition",
    title: "Moving into IT",
    org: "Self-driven transition",
    period: "",
    description:
      "Shifted into software, learning programming, Linux, cloud and backend fundamentals.",
    tags: ["Python", "Linux", "Backend"],
  },
  {
    phase: "Internship",
    title: "Research Intern — Software Engineering",
    org: "Intuitive Objects Service Pvt. Ltd.",
    period: "Feb 2025 – Oct 2025",
    description:
      "Started on production engineering work: AWS cloud security monitoring across seven accounts, centralizing CloudTrail and VPC Flow Logs, plus backend and automation tasks.",
    tags: ["AWS", "Security Monitoring", "Python"],
  },
  {
    phase: "Promotion",
    title: "Junior Software Engineer",
    org: "Intuitive Objects Service Pvt. Ltd.",
    period: "Nov 2025 – Present",
    description:
      "Promoted after the internship. Building CAPE cloud attack path analysis, Nethra endpoint compliance and centralized identity management, private RAG retrieval and JEDAI observability integration.",
    tags: ["Cloud Security", "Endpoint Compliance", "Observability", "Backend"],
  },
];

export const approach = [
  {
    step: "01",
    title: "Understand",
    body: "Understand the system, requirements, architecture, and actual problem.",
    icon: "cube" as const,
  },
  {
    step: "02",
    title: "Design",
    body: "Build scalable architectures and choose appropriate technologies.",
    icon: "layers" as const,
  },
  {
    step: "03",
    title: "Engineer",
    body: "Develop backend services, automation, data pipelines, and monitoring workflows.",
    icon: "rings" as const,
  },
  {
    step: "04",
    title: "Improve",
    body: "Test, troubleshoot, optimize, document, and continuously improve systems.",
    icon: "pulse" as const,
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "approach", label: "Approach" },
  { id: "contact", label: "Contact" },
] as const;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
