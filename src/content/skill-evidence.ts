import { projects } from "@/content/portfolio";

export type SkillEvidence = {
  projects: Array<{ slug: string; title: string }>;
  description: string;
};

/** Exact source-stack matches only: never infer project usage from a general skill. */
export function getSkillEvidence(skill: string): SkillEvidence {
  const matches = projects.flatMap((project) => {
    if (!project.caseStudy?.technologies.includes(skill)) return [];
    return [{ slug: project.slug, title: project.caseStudy.shortTitle }];
  });
  return {
    projects: matches,
    description:
      matches.length > 0
        ? `Used in: ${matches.map((project) => project.title).join(", ")}.`
        : "Owner-confirmed experience. No specific project implementation is claimed.",
  };
}
