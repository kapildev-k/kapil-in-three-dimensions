/**
 * All portfolio copy lives here. Edit this file to update names, links,
 * employers, dates and project details — components only render it.
 */

export const profile = {
  name: "Kapildev K",
  shortName: "KAPILDEV K.",
  label: "Software Engineer",
  title: "Software Engineer | Cloud Security | Monitoring & Observability | Backend Systems",
  headline: ["Building Intelligent Systems.", "Securing Digital Infrastructure."],
  intro:
    "I build practical software systems focused on cloud security, endpoint compliance, monitoring intelligence, backend engineering, and automation.",
  introLong:
    "My work involves building real-world platforms, solving infrastructure challenges, designing data pipelines, and developing security-focused monitoring solutions.",
  story:
    "I don't just build interfaces. I engineer systems that monitor, protect, connect, and improve digital infrastructure.",
};

export const contact = {
  email: "kapilkochi@gmail.com",
  linkedin: "https://www.linkedin.com/in/kapildev-k-69ab1a26b",
  github: "https://github.com/kapildev-k",
  // Set to a file in /public (e.g. "/kapildev-k-resume.pdf") once available; empty hides the link target.
  resumeUrl: "",
};

export const about = {
  heading: "Engineering Beyond the Interface",
  paragraphs: [
    "I am a Mechanical Engineering graduate who transitioned into IT and developed experience working on software engineering, cloud infrastructure, cybersecurity monitoring, and backend systems.",
    "I enjoy understanding complex systems, identifying engineering problems, and developing practical solutions.",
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
    name: "Backend & Programming",
    short: "Backend",
    color: "primary",
    skills: ["Python", "REST APIs", "Backend Development", "Automation"],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    short: "Cloud",
    color: "cyan",
    skills: ["AWS", "EC2", "CloudWatch", "CloudTrail", "Docker", "Linux"],
  },
  {
    id: "data",
    name: "Database & Visualization",
    short: "Data",
    color: "violet",
    skills: ["PostgreSQL", "Neo4j", "Grafana"],
  },
  {
    id: "security",
    name: "Security & Monitoring",
    short: "Security",
    color: "success",
    skills: [
      "Endpoint Compliance",
      "SIEM Concepts",
      "Security Monitoring",
      "Log Analysis",
      "Threat Detection Concepts",
      "RBAC",
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    short: "Frontend",
    color: "warm",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
];

export type ProjectVisual = "shield" | "observability" | "cloud" | "rag";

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
};

export const projects: Project[] = [
  {
    slug: "nethra-endpoint-compliance",
    index: "01",
    title: "Nethra Endpoint Compliance",
    category: "Endpoint Security & Compliance",
    overview:
      "A centralized endpoint compliance platform designed to monitor device security posture across Windows, Linux, and macOS environments.",
    technologies: [
      "Windows / Linux / macOS agents",
      "RBAC",
      "Compliance dashboards",
      "Agent release workflows",
    ],
    contributions: [
      "Endpoint compliance monitoring.",
      "Cross-platform agent management.",
      "Firewall and disk encryption checks.",
      "Antivirus and OS update monitoring.",
      "Hardware and device inventory.",
      "Enrollment and secure agent deployment.",
      "Role-based access control.",
      "Compliance reporting and dashboard development.",
      "Agent release and update workflows.",
    ],
    visual: "shield",
    visualCaption: "Security shield linked to endpoint devices and a compliance dashboard.",
  },
  {
    slug: "jedai-monitoring-intelligence",
    index: "02",
    title: "JEDAI Monitoring Intelligence",
    category: "Observability & Monitoring",
    overview:
      "A monitoring integration designed to collect and analyze application, infrastructure, database, and container health information.",
    technologies: ["Grafana Alloy", "Docker", "PostgreSQL", "Microsoft Teams alerts"],
    contributions: [
      "Monitoring architecture and integration.",
      "Application and database monitoring.",
      "Docker log collection through Grafana Alloy.",
      "Persistent log buffering.",
      "Monitoring data ingestion.",
      "PostgreSQL-backed monitoring storage.",
      "Health status and operational dashboards.",
      "Alerting and Teams notification integration.",
      "Monitoring deployment automation.",
    ],
    visual: "observability",
    visualCaption: "Observability command center with panels, container nodes and a database.",
  },
  {
    slug: "aws-cloud-security-monitoring",
    index: "03",
    title: "AWS Cloud Security Monitoring",
    category: "Cloud Security & Infrastructure",
    overview:
      "A cloud monitoring and security intelligence platform designed to collect AWS activity, analyze infrastructure information, and visualize security insights.",
    technologies: ["AWS CloudTrail", "CloudWatch", "Python", "GeoIP", "PostgreSQL", "Grafana"],
    contributions: [
      "AWS CloudTrail log collection.",
      "CloudWatch integration.",
      "Python-based data pipelines.",
      "GeoIP enrichment.",
      "PostgreSQL data storage.",
      "Grafana dashboards.",
      "Cross-account AWS monitoring.",
      "Cloud resource inventory.",
      "Security analysis and investigation workflows.",
    ],
    visual: "cloud",
    visualCaption: "Cloud environment with servers, a security boundary and data flows.",
  },
  {
    slug: "private-rag-system",
    index: "04",
    title: "Private RAG System",
    category: "AI & Backend Systems",
    overview:
      "A private retrieval-augmented generation system focused on retrieving relevant information from private knowledge sources.",
    technologies: ["Retrieval-augmented generation", "Private knowledge sources", "Backend services"],
    contributions: [
      "Retrieval of relevant information from private knowledge sources.",
      "Backend system design for a private, self-contained knowledge assistant.",
    ],
    visual: "rag",
    visualCaption: "Knowledge engine with document nodes orbiting a central core.",
  },
];

export type TimelineEntry = {
  phase: string;
  title: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
};

/** Company names, job titles and dates are placeholders — edit them here. */
export const timeline: TimelineEntry[] = [
  {
    phase: "Foundation",
    title: "Mechanical Engineering Graduate",
    org: "Engineering degree",
    period: "Graduation year",
    description:
      "Built a systems-thinking foundation: understanding how complex mechanisms work and fail.",
    tags: ["Systems thinking", "Problem solving"],
  },
  {
    phase: "Transition",
    title: "Moving into IT",
    org: "Self-driven transition",
    period: "Year",
    description:
      "Shifted into software, learning programming, Linux, cloud and backend fundamentals.",
    tags: ["Python", "Linux", "Backend"],
  },
  {
    phase: "AI & Backend",
    title: "Software Engineer",
    org: "Company name",
    period: "Start – End",
    description: "Worked on a private RAG system for retrieving information from private knowledge sources.",
    tags: ["Private RAG"],
  },
  {
    phase: "Cloud Security",
    title: "Software Engineer",
    org: "Company name",
    period: "Start – End",
    description:
      "Built AWS monitoring and security intelligence: CloudTrail collection, Python pipelines, GeoIP enrichment and Grafana dashboards.",
    tags: ["AWS", "CloudTrail", "Grafana"],
  },
  {
    phase: "Endpoint Security",
    title: "Software Engineer",
    org: "Company name",
    period: "Start – End",
    description:
      "Worked on Nethra Endpoint Compliance: cross-platform agents, compliance checks, RBAC and reporting.",
    tags: ["Endpoint Compliance", "RBAC"],
  },
  {
    phase: "Observability",
    title: "Software Engineer",
    org: "Company name",
    period: "Start – Present",
    description:
      "Worked on JEDAI Monitoring: Grafana Alloy log collection, PostgreSQL storage, dashboards and Teams alerting.",
    tags: ["Grafana Alloy", "Docker", "PostgreSQL"],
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
