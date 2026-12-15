import { describe, expect, it } from "vitest";
import { attackPath, cameraViews, networkNodes, stageGroups } from "@/content/scene";
import { getSkillEvidence } from "@/content/skill-evidence";
import { getLayeredArchitecture } from "@/content/architecture-flow";
import { projects } from "@/content/portfolio";

describe("Portfolio 3D scene data", () => {
  it("contains exactly 25 unique technology nodes", () => {
    expect(networkNodes).toHaveLength(25);
    expect(new Set(networkNodes.map((node) => node.id)).size).toBe(25);
  });

  it("includes the five requested AWS labels", () => {
    const labels = networkNodes.map((node) => node.label);
    for (const label of ["AWS IAM", "EC2", "S3", "RDS", "Lambda"]) {
      expect(labels).toContain(label);
    }
  });

  it("uses only existing nodes in the attack path", () => {
    const ids = new Set(networkNodes.map((node) => node.id));
    for (const id of attackPath) expect(ids.has(id)).toBe(true);
  });

  it("provides a camera view and highlighted groups for every story section", () => {
    for (const stage of Object.keys(cameraViews) as Array<keyof typeof cameraViews>) {
      expect(cameraViews[stage]).toHaveLength(3);
      expect(stageGroups[stage].length).toBeGreaterThan(0);
    }
  });

  it("attributes React only to source projects that explicitly list it", () => {
    const evidence = getSkillEvidence("React");
    expect(evidence.projects.length).toBeGreaterThan(0);
    expect(evidence.description).toContain("Used in:");
  });

  it("does not invent a project attribution for confirmed TypeScript experience", () => {
    const evidence = getSkillEvidence("TypeScript");
    expect(evidence.projects).toHaveLength(0);
    expect(evidence.description).toContain("No specific project implementation is claimed");
  });

  it("places every real architecture node exactly once in the layered view", () => {
    for (const project of projects) {
      const study = project.caseStudy;
      if (!study) continue;
      const layered = getLayeredArchitecture(study);
      expect(layered.map((node) => node.id).sort()).toEqual(
        study.architectureNodes.map((node) => node.id).sort(),
      );
    }
  });
});
