import { motion, useScroll, useSpring } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

export function ScrollProgress() {
  const reduced = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
      className="bg-accent-gradient fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
    />
  );
}
