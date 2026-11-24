import { motion } from "motion/react";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { contact, profile } from "@/content/portfolio";
import { SceneMount } from "@/components/site/SceneMount";
import { Magnetic } from "@/components/site/Magnetic";
import { HeroScene } from "@/components/three/lazy";

const socials = [
  { href: `mailto:${contact.email}`, label: "Email", icon: Mail },
  { href: contact.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: contact.github, label: "GitHub", icon: Github },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="bg-aurora absolute inset-0" aria-hidden />
      <div className="bg-grid absolute inset-0" aria-hidden />
      <SceneMount
        eager
        label="Glowing core of a networked system with cloud, database, shield and monitoring symbols"
        className="absolute inset-0"
      >
        <HeroScene />
      </SceneMount>

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-6 pt-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.6 }}
            className="mb-6 flex items-center gap-4"
          >
            <img
              src={contact.photoUrl}
              alt={`Portrait of ${profile.name}`}
              className="neon-border shadow-glow h-14 w-14 rounded-full object-cover"
            />
            <p className="label-mono text-cyan">{profile.title}</p>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-5xl font-semibold leading-[1.02] md:text-7xl"
          >
            {profile.headline[0]}
            <br />
            <span className="text-gradient">{profile.headline[1]}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.95, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#work"
                className="glass neon-border shadow-glow inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-foreground transition-transform hover:scale-[1.03]"
              >
                View my work
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                Get in touch
              </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-2">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="glass rounded-full p-2.5 text-muted-foreground transition-colors hover:text-cyan"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted-foreground transition-colors hover:text-cyan"
      >
        <ArrowDown className="float-y h-5 w-5" />
      </motion.a>
    </section>
  );
}
