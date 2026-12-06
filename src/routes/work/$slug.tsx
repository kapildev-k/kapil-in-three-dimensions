import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getProject, projects } from "@/content/portfolio";
import { Reveal } from "@/components/site/Reveal";
import { ArchitectureDiagram } from "@/components/site/ArchitectureDiagram";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Navbar } from "@/components/sections/Navbar";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.title ?? "Unavailable project"} — Kapildev K` },
      {
        name: "description",
        content: loaderData?.project.overview ?? "Engineering case studies by Kapildev K.",
      },
      {
        property: "og:title",
        content: `${loaderData?.project.title ?? "Unavailable project"} — Kapildev K`,
      },
      {
        property: "og:description",
        content: loaderData?.project.overview ?? "Engineering case studies by Kapildev K.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(!loaderData ? [{ name: "robots", content: "noindex" }] : []),
    ],
  }),
  component: ProjectPage,
});
function EvidenceList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
          <CheckCircle2 className="mt-1 size-4 shrink-0 text-success" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
function ProjectPage() {
  const { project } = Route.useLoaderData();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const study = project.caseStudy;
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <ScrollProgress />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-28">
        <Button asChild variant="ghost" className="-ml-3">
          <Link to="/" hash="work">
            <ArrowLeft />
            All work
          </Link>
        </Button>
        <Reveal className="mt-8 border-b border-border pb-10">
          <p className="label-mono mb-4 text-cyan">
            {project.index} / {project.category}
          </p>
          <h1 className="max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {project.overview}
          </p>
          {study && (
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs">
              <span className={study.status === "Completed" ? "text-success" : "text-cyan"}>
                {study.status}
              </span>
              <span className="text-muted-foreground">{study.period}</span>
            </div>
          )}
          {study?.slug === "jedai-monitoring" && (
            <p className="mt-5 max-w-3xl border-l border-violet pl-4 text-sm leading-relaxed text-muted-foreground">
              Proof-of-concept scope: container log collection, redaction, HTTPS ingestion and
              alerting. Grafana Alloy was evaluated alongside the custom agent; broader metrics,
              OpenTelemetry, Redis and EC2/ECS coverage are not claimed as implemented in this case
              study.
            </p>
          )}
          {study?.slug === "nethra-rbac" && (
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              An ecosystem-wide identity capability of Nethra, presented separately to explain
              application access management across nine applications.
            </p>
          )}
        </Reveal>
        {study && (
          <>
            <div className="grid gap-10 py-10 md:grid-cols-2">
              <Reveal>
                <h2 className="text-xl font-semibold">Problem statement</h2>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  {study.problemStatement}
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="text-xl font-semibold text-cyan">Solution overview</h2>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  {study.solutionOverview}
                </p>
              </Reveal>
            </div>
            <section className="border-t border-border py-10">
              <h2 className="text-2xl font-semibold">Engineering objectives</h2>
              <EvidenceList items={project.objectives} />
            </section>
            <section className="border-t border-border py-10">
              <h2 className="text-2xl font-semibold">My contribution</h2>
              <EvidenceList items={project.contributions} />
            </section>
            <section className="border-t border-border py-10">
              <h2 className="text-2xl font-semibold">System architecture</h2>
              <ArchitectureDiagram key={project.slug} study={study} />
            </section>
            <section className="border-t border-border py-10">
              <h2 className="text-2xl font-semibold">Technology stack</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-cyan"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>
            <section className="border-t border-border py-10">
              <h2 className="text-2xl font-semibold">Implementation details</h2>
              <div className="mt-6 divide-y divide-border">
                {study.technicalImplementation.map((item, i) => (
                  <Reveal key={item} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr]">
                    <span className="font-mono text-sm text-cyan">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="leading-relaxed text-muted-foreground">{item}</p>
                  </Reveal>
                ))}
              </div>
            </section>
            <section className="border-t border-border py-10">
              <h2 className="text-2xl font-semibold">Engineering challenges</h2>
              <EvidenceList items={study.challenges} />
            </section>
            {project.decisions.length > 0 && (
              <section className="border-t border-border py-10">
                <h2 className="text-2xl font-semibold">
                  Engineering decisions{study.slug === "jedai-monitoring" ? " & trade-offs" : ""}
                </h2>
                <EvidenceList items={project.decisions} />
                {study.slug === "jedai-monitoring" && (
                  <p className="mt-5 leading-relaxed text-muted-foreground">
                    {study.challenges.find((c) => c.includes("benchmarking"))}
                  </p>
                )}
              </section>
            )}
            {project.securityReliability.length > 0 && (
              <section className="border-t border-border py-10">
                <h2 className="text-2xl font-semibold">Security & reliability</h2>
                <EvidenceList items={project.securityReliability} />
              </section>
            )}
            <section className="border-t border-border py-10">
              <h2 className="text-2xl font-semibold text-success">Results & verified outcomes</h2>
              <EvidenceList items={study.verifiedOutcomes} />
              <p className="mt-6 font-mono text-xs text-muted-foreground">
                Source: owner-supplied {study.shortTitle} case study
              </p>
            </section>
          </>
        )}
        {next && (
          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            className="group mt-10 flex items-center justify-between gap-5 border-y border-border py-8"
          >
            <div className="min-w-0">
              <span className="label-mono text-muted-foreground">Next case study</span>
              <p className="mt-3 text-xl font-semibold sm:text-2xl">{next.title}</p>
            </div>
            <ArrowRight className="size-6 shrink-0 text-cyan transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </main>
  );
}
