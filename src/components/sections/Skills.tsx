import {
  Code2,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  Activity,
  Network,
  PanelsTopLeft,
} from "lucide-react";
import { skillCategories } from "@/content/portfolio";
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
      />
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((c, i) => {
          const Icon = icons[i] ?? Code2;
          return (
            <Reveal key={c.id} delay={(i % 3) * 0.06} className="border-t border-border pt-5">
              <h3 className="mb-4 flex items-center gap-3 text-base font-semibold">
                <Icon
                  className={`size-5 shrink-0 ${c.color === "violet" ? "text-violet" : c.color === "success" ? "text-success" : "text-cyan"}`}
                />
                {c.name}
              </h3>
              <p className="text-sm leading-7 text-muted-foreground">{c.skills.join(" · ")}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
