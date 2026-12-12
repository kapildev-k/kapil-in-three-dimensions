import type { ReactNode } from "react";
import { ArrowUpRight, BriefcaseBusiness, Clock3, Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { contact, profile, projects } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const featuredSlugs = ["cape", "private-rag-system", "nethra-endpoint-compliance"];
const featuredProjects = featuredSlugs.flatMap((slug) => {
  const project = projects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

export function RecruiterSummary({ children }: { children?: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children ?? (
          <Button variant="glass" size="sm" aria-label="Open 60-second summary">
            <Clock3 className="text-cyan" />
            <span className="hidden sm:inline">60-second summary</span>
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="z-[80] max-h-[90svh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto border-border-strong bg-popover p-6 sm:p-8">
        <DialogHeader>
          <p className="label-mono text-cyan">Recruiter briefing / 60 seconds</p>
          <DialogTitle className="pt-2 text-2xl">{profile.name}</DialogTitle>
          <DialogDescription className="text-base leading-7">
            Junior Software Engineer building backend, cloud security and monitoring systems.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 font-mono text-xs text-success">
            <span className="size-1.5 rounded-full bg-success" /> Open to work
          </span>
          <span className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground">
            Backend / Cloud Security / Full-stack roles
          </span>
        </div>

        <section aria-labelledby="summary-strengths">
          <h3 id="summary-strengths" className="label-mono text-muted-foreground">
            Core strengths
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {["Backend Engineering", "Cloud Security", "Monitoring & Observability"].map(
              (skill, index) => (
                <div key={skill} className="rounded-lg border border-border bg-surface p-4">
                  <span className="font-mono text-xs text-cyan">0{index + 1}</span>
                  <p className="mt-2 text-sm font-medium leading-6">{skill}</p>
                </div>
              ),
            )}
          </div>
        </section>

        <section aria-labelledby="summary-projects">
          <h3 id="summary-projects" className="label-mono text-muted-foreground">
            Three projects to start with
          </h3>
          <div className="mt-3 divide-y divide-border border-y border-border">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                to="/work/$slug"
                params={{ slug: project.slug }}
                className="group flex items-center justify-between gap-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium group-hover:text-cyan">{project.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{project.category}</p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-cyan" />
              </Link>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-2 border-t border-border pt-5">
          <Button asChild variant="hero" size="sm">
            <a href={`mailto:${contact.email}`}>
              <Mail /> Email Kapildev
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={contact.resumeUrl} target="_blank" rel="noreferrer" download>
              <BriefcaseBusiness /> Download Resume
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
