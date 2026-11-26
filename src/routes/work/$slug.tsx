import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getProject, projects } from "@/content/portfolio";
import { SceneMount } from "@/components/site/SceneMount";
import { Reveal } from "@/components/site/Reveal";
import { trackSpotlight } from "@/components/site/spotlight";
import { ProjectScene } from "@/components/three/lazy";
import { ArchitectureDiagram } from "@/components/site/ArchitectureDiagram";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.title ?? "Project"} — Kapildev K` },
      { name: "description", content: loaderData?.project.overview ?? "" },
      { property: "og:title", content: `${loaderData?.project.title ?? "Project"} — Kapildev K` },
      { property: "og:description", content: loaderData?.project.overview ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const study = project.caseStudy;

  return (
    <main className="relative min-h-screen">
      <div className="bg-aurora absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-28 pt-28">
        <Reveal>
          <Link
            to="/"
            className="label-mono inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-cyan"
          >
            <ArrowLeft className="h-4 w-4" />
            All work
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="label-mono mb-4 mt-10 text-cyan">
            {project.index} — {project.category}
          </p>
          {study && <p className="mb-5 flex flex-wrap gap-4 font-mono text-xs text-muted-foreground"><span className="text-success">{study.status}</span>{study.period}</p>}
          <h1 className="text-balance max-w-3xl text-4xl font-semibold leading-[1.05] md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {project.overview}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <SceneMount
            label={project.visualCaption}
            className="mt-12 h-[22rem] overflow-hidden md:h-[28rem]"
          >
            <ProjectScene visual={project.visual} />
          </SceneMount>
        </Reveal>

        {study && <>
          <div className="mt-16 grid gap-10 border-t border-border pt-10 md:grid-cols-2">
            <Reveal><h2 className="label-mono mb-5 text-muted-foreground">The problem</h2><p className="text-lg leading-relaxed text-muted-foreground">{study.problemStatement}</p></Reveal>
            <Reveal delay={0.1}><h2 className="label-mono mb-5 text-cyan">The solution</h2><p className="text-lg leading-relaxed">{study.solutionOverview}</p></Reveal>
          </div>
          <section className="mt-16"><h2 className="text-2xl font-semibold">From inputs to outcomes</h2><ArchitectureDiagram key={project.slug} study={study} /></section>
        </>}

        <div className="mt-16 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="label-mono mb-6 text-cyan">My contributions</h2>
            <ul className="space-y-3.5">
              {project.contributions.map((c) => (
                <li key={c} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-success" />
                  <span className="leading-relaxed">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <h2 className="label-mono mb-6 text-cyan">Technologies</h2>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  onPointerMove={trackSpotlight}
                  className="glass hover-light rounded-full px-4 py-2 font-mono text-xs tracking-wide text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {study && <>
          <section className="mt-16 border-t border-border pt-10">
            <h2 className="text-2xl font-semibold">Technical implementation</h2>
            <div className="mt-8 divide-y divide-border">{study.technicalImplementation.map((item, i) => <Reveal key={item} className="grid gap-4 py-5 sm:grid-cols-[3rem_1fr]"><span className="font-mono text-sm text-cyan">{String(i + 1).padStart(2, "0")}</span><p className="leading-relaxed text-muted-foreground">{item}</p></Reveal>)}</div>
          </section>
          <div className="mt-14 grid gap-12 md:grid-cols-2">
            <section><h2 className="text-xl font-semibold">Engineering challenges</h2><ul className="mt-6 space-y-4">{study.challenges.map((item) => <li key={item} className="border-l border-violet/50 pl-4 leading-relaxed text-muted-foreground">{item}</li>)}</ul></section>
            <section><h2 className="text-xl font-semibold text-success">Outcomes</h2><ul className="mt-6 space-y-4">{study.verifiedOutcomes.map((item) => <li key={item} className="flex items-start gap-3 leading-relaxed text-muted-foreground"><CheckCircle2 className="mt-1 size-4 shrink-0 text-success" />{item}</li>)}</ul></section>
          </div>
        </>}

        {next && (
          <Reveal className="mt-20">
            <Link
              to="/work/$slug"
              params={{ slug: next.slug }}
              onPointerMove={trackSpotlight}
              className="glass hover-light group flex items-center justify-between rounded-2xl p-7"
            >
              <div>
                <span className="label-mono text-muted-foreground">Next project</span>
                <p className="mt-2 text-2xl font-semibold text-foreground">{next.title}</p>
              </div>
              <ArrowRight className="h-6 w-6 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-cyan" />
            </Link>
          </Reveal>
        )}
      </div>
    </main>
  );
}
