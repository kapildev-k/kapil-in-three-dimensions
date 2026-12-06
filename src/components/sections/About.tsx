import { about, profile } from "@/content/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ArchitecturePreview } from "@/components/site/ArchitecturePreview";
import { projects } from "@/content/portfolio";

export function About() {
  const flagship = projects.find((p) => p.slug === "cape")?.caseStudy;
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
      <SectionHeading index="01" label="About" title={about.heading} intro={profile.story} />
      <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          {about.paragraphs.map((p, i) => (
            <Reveal key={p} delay={i * 0.08}>
              <p className="mb-5 text-base leading-relaxed text-muted-foreground md:text-lg">{p}</p>
            </Reveal>
          ))}
          <p className="mt-7 border-l-2 border-cyan pl-5 text-lg leading-relaxed">
            {profile.positioning}
          </p>
        </div>
        <Reveal className="min-w-0 border-y border-border py-6">
          {flagship && <ArchitecturePreview study={flagship} className="aspect-[400/220]" />}
          <p className="mt-4 font-mono text-xs text-cyan">
            CAPE / Network + identity + infrastructure
          </p>
        </Reveal>
      </div>
    </section>
  );
}
