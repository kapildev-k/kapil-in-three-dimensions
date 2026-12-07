import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { FileDown, Github, Linkedin, Menu, X } from "lucide-react";
import { contact, navItems, profile } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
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
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors",
        scrolled || open ? "glass-strong" : "bg-background/90 border-transparent",
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-6"
        aria-label="Main navigation"
      >
        <Link to="/" className="shrink-0 font-mono text-xs text-foreground">
          {profile.shortName}
        </Link>
        <div className="hidden items-center gap-5 lg:flex">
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
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub profile"
            >
              <Github />
            </a>
          </Button>
          <Button asChild variant="glass" size="sm">
            <a href={contact.resumeUrl} target="_blank" rel="noreferrer" download>
              <FileDown className="text-cyan" />
              Resume
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>
      {open && (
        <div id="mobile-navigation" className="border-t border-border bg-background lg:hidden">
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
            <div className="mt-2 flex gap-2 border-t border-border pt-4">
              <Button asChild variant="ghost" className="flex-1 justify-start">
                <a href={contact.github} target="_blank" rel="noreferrer">
                  <Github className="text-cyan" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="ghost" className="flex-1 justify-start">
                <a href={contact.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="text-cyan" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
