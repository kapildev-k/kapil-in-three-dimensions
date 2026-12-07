import { ArrowRight } from "lucide-react";
import { timeline } from "@/content/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

export function Journey() {
  const internship = timeline.find((entry) => entry.phase === "Internship");
  const currentRole = timeline.find((entry) => entry.phase === "Promotion");

  return (
    <section id="journey" className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
      <SectionHeading
        index="04"
        label="Journey"
        title="From mechanisms to machines that watch themselves"
      />

      {internship && currentRole && (
        <Reveal className="mb-12 max-w-4xl">
          <div
            className="glass grid gap-5 rounded-lg p-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:p-6"
            aria-label="Career progression at Intuitive Objects Service Pvt. Ltd."
          >
            <div>
              <p className="label-mono text-muted-foreground">{internship.period}</p>
              <p className="mt-2 font-semibold">{internship.title}</p>
            </div>
            <div className="flex items-center gap-3 text-cyan sm:flex-col sm:gap-2">
              <span className="label-mono">Promoted</span>
              <ArrowRight className="size-5" aria-hidden />
            </div>
            <div>
              <p className="label-mono text-cyan">{currentRole.period}</p>
              <p className="mt-2 font-semibold">{currentRole.title}</p>
            </div>
          </div>
        </Reveal>
      )}

      <div className="relative mx-auto max-w-4xl border-l border-border pl-6 sm:pl-10">
        {timeline.map((entry, i) => (
          <Reveal key={entry.phase} delay={i * 0.04} className="relative mb-10 last:mb-0">
            <span
              aria-hidden
              className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-cyan sm:-left-[45px]"
            />
            <article className="grid gap-3 border-b border-border pb-8 sm:grid-cols-[11rem_1fr]">
              <div>
                <p className="label-mono text-cyan">{entry.phase}</p>
                <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
                  {entry.period}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold">{entry.title}</h3>
                <p className="mt-2 text-sm text-violet">{entry.org}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{entry.description}</p>
                <p className="mt-4 font-mono text-xs leading-relaxed text-cyan">
                  {entry.tags.join(" · ")}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
