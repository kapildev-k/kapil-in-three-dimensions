import { useState } from "react";
import { skillCategories } from "@/content/portfolio";
import { SceneMount } from "@/components/site/SceneMount";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";
import { SkillsOrbit } from "@/components/three/lazy";

const ACCENT: Record<string, string> = {
  primary: "text-primary",
  cyan: "text-cyan",
  violet: "text-violet",
  success: "text-success",
  warm: "text-chart-5",
};

export function Skills() {
  const [active, setActive] = useState(0);
  const current = skillCategories[active];

  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          label="Skills"
          title="A system of capabilities"
          intro="Five interlocking domains. Select a node on the orbit — or below — to inspect what powers each one."
        />
      </div>

      <Reveal className="relative mx-auto max-w-6xl px-6">
        <SceneMount
          label="Orbital diagram of skill categories around a central core; the active category's skills orbit the middle"
          className="h-[26rem] md:h-[32rem]"
        >
          <SkillsOrbit categories={skillCategories} active={active} onSelect={setActive} />
        </SceneMount>

        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {skillCategories.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={cn(
                "glass rounded-full px-4 py-2 font-mono text-xs tracking-wide transition-all",
                i === active
                  ? "neon-border text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className={cn("mr-2", ACCENT[c.color])}>●</span>
              {c.name}
            </button>
          ))}
        </div>

        {current && (
          <p className="mt-6 text-center font-mono text-xs tracking-widest text-muted-foreground">
            {current.skills.join("  ·  ")}
          </p>
        )}
      </Reveal>
    </section>
  );
}
