import type { ReactNode } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getProject, projects } from "@/content/portfolio";
import { Reveal } from "@/components/site/Reveal";
import { ArchitectureExperience } from "@/components/site/ArchitectureExperience";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Navbar } from "@/components/sections/Navbar";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    const url = `https://kapildev-portfolio.lovable.app/work/${encodeURIComponent(params.slug)}`;
    return {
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
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(!loaderData ? [{ name: "robots", content: "noindex" }] : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProjectPage,
});

function EvidenceList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 max-w-4xl space-y-4">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-[15px] leading-7 text-muted-foreground"
        >
          <CheckCircle2 className="mt-1.5 size-4 shrink-0 text-success" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CaseStudySection({
  id,
  index,
  title,
  children,
}: {
  id?: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="case-study-anchor border-t border-border py-10 md:py-12">
      <div className="mb-6 flex items-baseline gap-4">
        <span className="label-mono shrink-0 text-cyan">{index}</span>
        <h2 className="text-2xl font-semibold leading-tight">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const study = project.caseStudy;
  const sectionLinks = [
    { id: "context", label: "Context" },
    { id: "contribution", label: "My contribution" },
    { id: "architecture", label: "Architecture" },
    { id: "implementation", label: "Implementation" },
    { id: "challenges", label: "Challenges" },
    { id: "outcomes", label: "Outcomes" },
  ];

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <ScrollProgress />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-6 md:pt-28">
        <Button asChild variant="ghost" className="-ml-3">
          <Link to="/" hash="work">
            <ArrowLeft />
            All work
          </Link>
        </Button>

        <Reveal className="mt-8 pb-10">
          <p className="label-mono mb-4 text-cyan">
            {project.index} / {project.category}
          </p>
          <h1 className="max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-[68ch] text-lg leading-8 text-muted-foreground">
            {project.overview}
          </p>
          {study && (
            <dl className="mt-7 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
              <div className="bg-surface px-4 py-4">
                <dt className="label-mono text-muted-foreground">Status</dt>
                <dd
                  className={`mt-2 text-sm font-medium ${study.status === "Completed" ? "text-success" : "text-cyan"}`}
                >
                  {study.status}
                </dd>
              </div>
              <div className="bg-surface px-4 py-4">
                <dt className="label-mono text-muted-foreground">Timeline</dt>
                <dd className="mt-2 text-sm text-foreground">{study.period}</dd>
              </div>
              <div className="col-span-2 bg-surface px-4 py-4 sm:col-span-1">
                <dt className="label-mono text-muted-foreground">Focus</dt>
                <dd className="mt-2 text-sm text-foreground">{study.domain}</dd>
              </div>
            </dl>
          )}
          {study && (
            <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
              <div className="bg-surface/80 p-5">
                <dt className="label-mono text-cyan">Problem</dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                  {study.problemStatement}
                </dd>
              </div>
              <div className="bg-surface/80 p-5">
                <dt className="label-mono text-cyan">My role</dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                  {project.contributions[0]}
                </dd>
              </div>
              <div className="bg-surface/80 p-5">
                <dt className="label-mono text-cyan">Tech stack</dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                  {project.technologies.slice(0, 6).join(" · ")}
                </dd>
              </div>
              <div className="bg-surface/80 p-5">
                <dt className="label-mono text-cyan">Outcome</dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                  {study.verifiedOutcomes[0]}
                </dd>
              </div>
            </dl>
          )}
          {study?.slug === "jedai-monitoring" && (
            <p className="mt-5 max-w-[68ch] border-l border-violet pl-4 text-sm leading-7 text-muted-foreground">
              Proof-of-concept scope: container log collection, redaction, HTTPS ingestion and
              alerting. Grafana Alloy was evaluated alongside the custom agent; broader metrics,
              OpenTelemetry, Redis and EC2/ECS coverage are not claimed as implemented in this case
              study.
            </p>
          )}
          {study?.slug === "nethra-rbac" && (
            <p className="mt-5 max-w-[68ch] text-sm leading-7 text-muted-foreground">
              An ecosystem-wide identity capability of Nethra, presented separately to explain
              application access management across nine applications.
            </p>
          )}
        </Reveal>

        {study && (
          <>
            <nav
              aria-label="Case study sections"
              className="sticky top-16 z-30 -mx-5 border-y border-border bg-background/95 px-5 backdrop-blur sm:-mx-6 sm:px-6"
            >
              <div className="flex gap-6 overflow-x-auto py-4">
                {sectionLinks.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="shrink-0 font-mono text-xs text-muted-foreground transition-colors hover:text-cyan focus-visible:text-cyan"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>

            <div id="context" className="grid case-study-anchor gap-10 py-10 md:grid-cols-2 md:py-12">
              <Reveal>
                <p className="label-mono mb-4 text-cyan">01 / The problem</p>
                <h2 className="text-2xl font-semibold">Why this system was needed</h2>
                <p className="mt-5 max-w-[62ch] leading-7 text-muted-foreground">
                  {study.problemStatement}
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="label-mono mb-4 text-violet">02 / The response</p>
                <h2 className="text-2xl font-semibold">The engineering approach</h2>
                <p className="mt-5 max-w-[62ch] leading-7 text-muted-foreground">
                  {study.solutionOverview}
                </p>
              </Reveal>
            </div>

            <CaseStudySection index="03" title="Engineering objectives">
              <EvidenceList items={project.objectives} />
            </CaseStudySection>

            <div id="contribution" className="case-study-anchor">
              <CaseStudySection index="04" title="My contribution">
                <p className="max-w-[68ch] text-sm leading-7 text-muted-foreground">
                  The specific design and implementation work I owned within this project.
                </p>
                <EvidenceList items={project.contributions} />
              </CaseStudySection>
            </div>

            <div id="architecture" className="case-study-anchor">
              <CaseStudySection index="05" title="System architecture">
                <p className="max-w-[68ch] text-sm leading-7 text-muted-foreground">
                  Select a component to trace its inputs and outputs, or expand the diagram for a
                  closer look.
                </p>
                <ArchitectureExperience key={project.slug} study={study} />
              </CaseStudySection>
            </div>

            <CaseStudySection index="06" title="Technology stack">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-cyan"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </CaseStudySection>

            <div id="implementation" className="case-study-anchor">
              <CaseStudySection index="07" title="Implementation details">
                <div className="max-w-4xl divide-y divide-border">
                  {study.technicalImplementation.map((item, i) => (
                    <Reveal key={item} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr]">
                      <span className="font-mono text-sm text-cyan">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="leading-7 text-muted-foreground">{item}</p>
                    </Reveal>
                  ))}
                </div>
              </CaseStudySection>
            </div>

            <div id="challenges" className="case-study-anchor">
              <CaseStudySection index="08" title="Engineering challenges">
                <EvidenceList items={study.challenges} />
              </CaseStudySection>
            </div>

            {project.decisions.length > 0 && (
              <CaseStudySection
                index="09"
                title={`Engineering decisions${study.slug === "jedai-monitoring" ? " & trade-offs" : ""}`}
              >
                <EvidenceList items={project.decisions} />
                {study.slug === "jedai-monitoring" && (
                  <p className="mt-5 max-w-[68ch] leading-7 text-muted-foreground">
                    {study.challenges.find((challenge) => challenge.includes("benchmarking"))}
                  </p>
                )}
              </CaseStudySection>
            )}

            {project.securityReliability.length > 0 && (
              <CaseStudySection index="10" title="Security & reliability">
                <EvidenceList items={project.securityReliability} />
              </CaseStudySection>
            )}

            <div id="outcomes" className="case-study-anchor">
              <CaseStudySection index="11" title="Results & verified outcomes">
                <EvidenceList items={study.verifiedOutcomes} />
                <p className="mt-6 font-mono text-xs leading-6 text-muted-foreground">
                  Source: owner-supplied {study.shortTitle} case study
                </p>
              </CaseStudySection>
            </div>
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
