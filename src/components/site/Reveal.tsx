import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string | undefined;
  y?: number;
}) {
  const reduced = useSafeReducedMotion();
  return (
    <motion.div
      className={`motion-reveal ${className ?? ""}`}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reduced ? 0 : 0.6,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
