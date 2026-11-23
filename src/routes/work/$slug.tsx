import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getProject, projects } from "@/content/portfolio";
import { SceneMount } from "@/components/site/SceneMount";
import { Reveal } from "@/components/site/Reveal";
import { trackSpotlight } from "@/components/site/spotlight";
import { ProjectScene } from "@/components/three/lazy";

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
            className="glass neon-border mt-12 h-[22rem] overflow-hidden rounded-3xl md:h-[28rem]"
          >
            <ProjectScene visual={project.visual} />
          </SceneMount>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="label-mono mb-6 text-cyan">Key contributions</h2>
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
