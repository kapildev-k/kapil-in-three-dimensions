import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projects, type Project } from "@/content/portfolio";
import { ArchitecturePreview } from "@/components/site/ArchitecturePreview";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { trackSpotlight } from "@/components/site/spotlight";
import { TiltCard } from "@/components/site/TiltCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const featuredProjects = projects.slice(0, 3);
const moreProjects = projects.slice(3);

export function Projects() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
      <SectionHeading
        index="03"
        label="Selected Work"
        title="Systems built to watch, protect and connect"
        intro="Seven engineering projects spanning cloud attack paths, endpoint compliance, private AI, identity, observability and retail operations."
      />

      <div className="grid gap-8 md:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} featured />
        ))}
      </div>

      <Collapsible className="mt-10">
        <CollapsibleTrigger asChild>
          <Button variant="outline" size="lg" className="group w-full justify-between px-5">
            <span>More projects</span>
            <ChevronDown className="transition-transform group-data-[state=open]:rotate-180" />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="grid gap-8 pt-8 md:grid-cols-2">
            {moreProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  return (
    <Reveal delay={(index % 2) * 0.12}>
      <TiltCard>
        <Link
          to="/work/$slug"
          params={{ slug: project.slug }}
          onPointerMove={trackSpotlight}
          className="glass hover-light group block h-full overflow-hidden rounded-lg transition-[box-shadow,border-color] duration-500 hover:border-cyan/30 hover:shadow-lift"
        >
          <div className="aspect-[400/220] border-b border-border bg-surface/50 p-3">
            {project.caseStudy && <ArchitecturePreview study={project.caseStudy} />}
          </div>
          <div className="p-5 sm:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              {project.caseStudy && (
                <p className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted-foreground">
                  <span
                    className={
                      project.caseStudy.status === "Completed" ? "text-success" : "text-cyan"
                    }
                  >
                    {project.caseStudy.status}
                  </span>
                  <span>{project.caseStudy.period}</span>
                </p>
              )}
              {featured && (
                <Badge variant="outline" className="border-cyan/30 bg-cyan/10 font-mono text-cyan">
                  Featured
                </Badge>
              )}
            </div>
            <div className="mb-3 flex items-center justify-between">
              <span className="label-mono text-cyan">
                {project.index} — {project.category}
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground">{project.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{project.overview}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan">
              View Case Study
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </Link>
      </TiltCard>
    </Reveal>
  );
}
