import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { ArrowDown, ArrowUpRight, FileDown, Github, Linkedin, Mail } from "lucide-react";
import { contact, profile } from "@/content/portfolio";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduced = useSafeReducedMotion();
  return (
    <section className="hero-stage relative isolate overflow-hidden border-b border-border">
      <div className="hero-veil pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-28 md:pb-16 md:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.4 }}
          className="motion-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 font-mono text-xs text-success"
        >
          <span className="relative flex size-2">
            <span className="ping-ring absolute inline-flex size-full rounded-full bg-success" />
            <span className="relative inline-flex size-2 rounded-full bg-success" />
          </span>
          Open to work
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.4 }}
          className="motion-reveal mb-7 flex max-w-3xl items-center gap-4"
        >
          <img
            src={contact.photoUrl}
            alt={`Portrait of ${profile.name}`}
            className="size-16 shrink-0 rounded-lg border border-border-strong object-cover md:size-20"
            fetchPriority="high"
          />
          <div className="min-w-0">
            <p className="mb-2 text-lg font-semibold">{profile.name}</p>
            <p className="font-mono text-xs leading-relaxed text-cyan">Junior Software Engineer</p>
          </div>
        </motion.div>
        <h1 className="hero-headline max-w-4xl font-semibold">
          {profile.headline.map((line, i) => (
            <motion.span
              key={line}
              className={`motion-reveal block ${i === 1 ? "text-cyan" : i === 2 ? "text-muted-foreground" : "text-foreground"}`}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : i * 0.12 }}
            >
              {line}
            </motion.span>
          ))}
        </h1>
        <div>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I engineer systems that monitor, protect, connect, and improve digital infrastructure.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              variant="hero"
              size="lg"
              className="h-auto min-h-11 whitespace-normal px-5 py-3"
            >
              <a href="#work">
                View Projects
                <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="glass" size="lg" className="px-5">
              <a href={contact.resumeUrl} target="_blank" rel="noreferrer" download>
                <FileDown />
                Download Resume
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg" className="px-4">
              <a href="#contact">
                <Mail />
                Contact Me
              </a>
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <Button asChild variant="ghost" size="icon">
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin />
              </a>
            </Button>
            <span className="ml-3 border-l border-border pl-4 font-mono text-[11px] text-muted-foreground">
              Backend / Cloud Security / Full-stack roles
            </span>
          </div>
        </div>
        <a href="#about" className="mt-7 inline-flex items-center gap-3 text-cyan">
          <ArrowDown className="size-4" />
          <span className="font-mono text-[10px] uppercase">Engineering beyond the interface</span>
        </a>
      </div>
    </section>
  );
}
