import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <Reveal className="mb-10 max-w-3xl md:mb-12">
      <div className="mb-5 flex items-center gap-4">
        <span className="label-mono text-cyan">{index}</span>
        <span className="hairline w-12" />
        <span className="label-mono text-muted-foreground">{label}</span>
      </div>
      <h2 className="text-balance text-3xl font-semibold leading-[1.15] md:text-5xl">{title}</h2>
      {intro && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      )}
    </Reveal>
  );
}
