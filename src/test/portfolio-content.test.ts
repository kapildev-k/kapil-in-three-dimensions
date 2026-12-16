import { describe, expect, it } from "vitest";
import {
  contact,
  getProject,
  projects,
  results,
  timeline,
  skillCategories,
} from "@/content/portfolio";

describe("Portfolio content", () => {
  it("shows the internship then promotion to the current role at Intuitive Objects Service Pvt. Ltd.", () => {
    const current = timeline.find((e) => e.period.includes("Present"));
    expect(current?.org).toBe("Intuitive Objects Service Pvt. Ltd.");
    expect(current?.title).toBe("Junior Software Engineer");
    expect(current?.period).toBe("Nov 2025 – Present");
    const intern = timeline.find((e) => e.title.startsWith("Research Intern"));
    expect(intern?.period).toBe("Feb 2025 – Oct 2025");
  });

  it("uses the real contact channels", () => {
    expect(contact.email).toBe("kapilkochi@gmail.com");
    expect(contact.github).toBe("https://github.com/kapildev-k");
    expect(contact.linkedin).toBe("https://www.linkedin.com/in/kapildev-k-69ab1a26b");
  });

  it("leads with CAPE and keeps the three featured projects first", () => {
    expect(projects.slice(0, 3).map((project) => project.slug)).toEqual([
      "cape",
      "nethra-endpoint-compliance",
      "private-rag-system",
    ]);
  });

  it("gives every project card a working detail page", () => {
    expect(projects).toHaveLength(7);
    for (const p of projects) {
      expect(getProject(p.slug)?.title).toBe(p.title);
    }
  });

  it("preserves all four existing public project URLs", () => {
    for (const slug of [
      "nethra-endpoint-compliance",
      "jedai-monitoring-intelligence",
      "aws-cloud-security-monitoring",
      "private-rag-system",
    ])
      expect(getProject(slug)).toBeDefined();
  });

  it("includes the AquaSub role with the supplied dates", () => {
    const role = timeline.find((entry) => entry.org === "AquaSub Engineering Pvt. Ltd.");
    expect(role?.title).toBe("R&D / Quality Control Engineer");
    expect(role?.period).toBe("March 2023 – May 2024");
  });

  it("shows the confirmed approximate 60 percent audit reduction", () => {
    expect(results.find((r) => r.id === "audit")?.value).toBe(60);
  });
  it("shows the confirmed under-one-second retrieval threshold", () => {
    expect(results.find((r) => r.id === "latency")?.value).toBe(1);
  });
  it("shows the confirmed 500 endpoints", () => {
    expect(results.find((r) => r.id === "endpoints")?.value).toBe(500);
  });
  it("shows the supplied 100 percent on-premise data privacy result", () => {
    expect(results.find((r) => r.id === "privacy")?.value).toBe(100);
  });
  it("shows the supplied nine consolidated applications", () => {
    expect(results.find((r) => r.id === "apps")?.value).toBe(9);
  });
  it("shows the supplied 15 months without major audit failures", () => {
    expect(results.find((r) => r.id === "quality")?.value).toBe(15);
  });

  it("keeps architecture connections valid in every case study", () => {
    for (const project of projects) {
      expect(project.caseStudy).toBeDefined();
      const nodes = new Set(project.caseStudy?.architectureNodes.map((node) => node.id));
      for (const edge of project.caseStudy?.architectureEdges ?? []) {
        expect(nodes.has(edge.from)).toBe(true);
        expect(nodes.has(edge.to)).toBe(true);
      }
    }
  });
  it("includes the six additional competencies confirmed by the owner", () => {
    const skills = skillCategories.flatMap((c) => c.skills);
    for (const skill of [
      "OpenTelemetry",
      "Prometheus",
      "Redis",
      "ECS",
      "TypeScript",
      "Tailwind CSS",
    ])
      expect(skills).toContain(skill);
  });
  it("does not list Go or SRE as competencies", () => {
    const skills = skillCategories.flatMap((c) => c.skills);
    expect(skills).not.toContain("Go");
    expect(skills).not.toContain("SRE");
  });
  it("keeps decisions and reliability statements traceable to owner content", () => {
    for (const p of projects) {
      const source = [
        ...(p.caseStudy?.technicalImplementation ?? []),
        ...(p.caseStudy?.contributions ?? []),
      ];
      for (const statement of [...p.decisions, ...p.securityReliability, ...p.objectives])
        expect(source).toContain(statement);
    }
  });
});
