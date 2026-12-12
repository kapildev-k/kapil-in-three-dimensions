import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { FileDown, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { contact, navItems, profile } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { RecruiterSummary } from "@/components/site/RecruiterSummary";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors",
        scrolled || open ? "glass-strong" : "border-transparent bg-background/90",
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-6"
        aria-label="Main navigation"
      >
        <Link to="/" className="shrink-0 font-mono text-xs text-foreground">
          {profile.shortName}
        </Link>
        <div className="hidden items-center gap-5 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to="/"
              hash={item.id}
              className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-cyan"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
            <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <Github />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
            <a href={`mailto:${contact.email}`} aria-label="Email Kapildev">
              <Mail />
            </a>
          </Button>
          <RecruiterSummary />
          <Button asChild variant="glass" size="sm">
            <a href={contact.resumeUrl} target="_blank" rel="noreferrer" download>
              <FileDown className="text-cyan" />
              <span className="hidden min-[420px]:inline">Resume</span>
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="xl:hidden"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>
      {open && (
        <div id="mobile-navigation" className="border-t border-border bg-background xl:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-3">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to="/"
                hash={item.id}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-muted-foreground hover:text-cyan"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild variant="glass" className="my-2 justify-start">
              <a
                href={contact.resumeUrl}
                target="_blank"
                rel="noreferrer"
                download
                onClick={() => setOpen(false)}
              >
                <FileDown />
                Download Resume
              </a>
            </Button>
            <div className="mt-2 flex flex-wrap gap-2 border-t border-border pt-4">
              <Button asChild variant="ghost" className="flex-1 justify-start">
                <a href={contact.github} target="_blank" rel="noreferrer">
                  <Github className="text-cyan" /> GitHub
                </a>
              </Button>
              <Button asChild variant="ghost" className="flex-1 justify-start">
                <a href={contact.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="text-cyan" /> LinkedIn
                </a>
              </Button>
              <Button asChild variant="ghost" className="flex-1 justify-start">
                <a href={`mailto:${contact.email}`}>
                  <Mail className="text-cyan" /> Email
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
