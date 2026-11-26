import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/portfolio";
import { SceneMount } from "@/components/site/SceneMount";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { trackSpotlight } from "@/components/site/spotlight";
import { ProjectScene } from "@/components/three/lazy";

export function Projects() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="03"
        label="Selected Work"
        title="Systems built to watch, protect and connect"
        intro="Seven engineering projects spanning cloud attack paths, endpoint compliance, private AI, identity, observability and retail operations."
      />

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.12}>
            <Link
              to="/work/$slug"
              params={{ slug: p.slug }}
              onPointerMove={trackSpotlight}
              className="glass hover-light group block overflow-hidden rounded-3xl transition-transform duration-500 hover:-translate-y-1.5"
            >
              <SceneMount
                label={p.visualCaption}
                className="h-64 border-b border-border md:h-72"
              >
                <ProjectScene visual={p.visual} />
              </SceneMount>
              <div className="p-7">
                {p.caseStudy && <p className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted-foreground"><span className={p.caseStudy.status === "Completed" ? "text-success" : "text-cyan"}>{p.caseStudy.status}</span><span>{p.caseStudy.period}</span></p>}
                <div className="mb-3 flex items-center justify-between">
                  <span className="label-mono text-cyan">
                    {p.index} — {p.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.overview}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.technologies.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
