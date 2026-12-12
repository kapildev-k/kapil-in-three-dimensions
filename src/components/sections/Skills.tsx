import { useState } from "react";
import {
  Code2,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  Activity,
  Network,
  PanelsTopLeft,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { skillCategories, type SkillCategory } from "@/content/portfolio";
import { getSkillEvidence } from "@/content/skill-evidence";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

const icons = [Code2, Cloud, ShieldCheck, BrainCircuit, Activity, Network, PanelsTopLeft];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <SectionHeading
        index="02"
        label="Technical competencies"
        title="The tools behind the systems"
        intro="Explore a skill to see where it appears in the owner-supplied project record. Unmatched skills remain confirmed experience without an invented project attribution."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const Icon = icons[index] ?? Code2;
          return (
            <Reveal key={category.id} delay={(index % 3) * 0.06}>
              <SkillCategoryCard category={category} icon={<Icon className="size-5 text-cyan" />} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function SkillCategoryCard({
  category,
  icon,
}: {
  category: SkillCategory;
  icon: React.ReactNode;
}) {
  const [selected, setSelected] = useState(category.skills[0] ?? "");
  const evidence = getSkillEvidence(selected);

  return (
    <article className="glass flex h-full flex-col rounded-lg p-5">
      <h3 className="mb-4 flex items-center gap-3 text-base font-semibold">
        {icon}
        {category.name}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <button
            key={skill}
            type="button"
            onPointerEnter={() => setSelected(skill)}
            onFocus={() => setSelected(skill)}
            onClick={() => setSelected(skill)}
            aria-pressed={selected === skill}
            className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${
              selected === skill
                ? "border-cyan/50 bg-cyan/10 text-cyan"
                : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
            }`}
          >
            {skill}
          </button>
        ))}
      </div>
      <div className="mt-5 border-t border-border pt-4" aria-live="polite">
        <p className="font-mono text-xs text-cyan">{selected}</p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">{evidence.description}</p>
        {evidence.projects.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {evidence.projects.map((project) => (
              <Link
                key={project.slug}
                to="/work/$slug"
                params={{ slug: project.slug }}
                className="font-mono text-[10px] text-foreground underline decoration-border underline-offset-4 hover:text-cyan"
              >
                View {project.title}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
