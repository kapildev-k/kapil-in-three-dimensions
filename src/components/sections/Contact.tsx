import { ArrowUpRight, FileDown, Github, Linkedin, Mail } from "lucide-react";
import { contact, profile } from "@/content/portfolio";
import { SceneMount } from "@/components/site/SceneMount";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { Magnetic } from "@/components/site/Magnetic";
import { ContactSphere } from "@/components/three/lazy";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-36">
      <SceneMount
        label="Networked sphere of contact points with arcs of data travelling between them"
        className="absolute inset-0 opacity-70"
      >
        <ContactSphere />
      </SceneMount>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeading
          index="06"
          label="Contact"
          title="Let's build something resilient"
          intro="Open to conversations about cloud security, monitoring platforms, backend systems and ambitious engineering work."
        />

        <Reveal className="mx-auto max-w-2xl text-center">
          <Magnetic>
            <a
              href={`mailto:${contact.email}`}
              className="glass neon-border shadow-glow inline-flex items-center gap-3 rounded-full px-8 py-4 text-base font-medium text-foreground transition-transform hover:scale-[1.03]"
            >
              <Mail className="h-5 w-5 text-cyan" />
              {contact.email}
            </a>
          </Magnetic>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="h-4 w-4 text-cyan" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4 text-cyan" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {contact.resumeUrl && (
              <a
                href={contact.resumeUrl}
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <FileDown className="h-4 w-4 text-cyan" />
                Resume
              </a>
            )}
          </div>
        </Reveal>
      </div>

      <footer className="relative z-10 mx-auto mt-24 max-w-6xl px-6">
        <div className="hairline mb-6" />
        <div className="flex flex-col items-center justify-between gap-3 pb-10 text-center md:flex-row md:text-left">
          <span className="label-mono text-muted-foreground">{profile.shortName}</span>
          <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
            © 2026 {profile.name} — Engineered in three dimensions
          </span>
        </div>
      </footer>
    </section>
  );
}
