import { motion, useMotionValue, useSpring } from "motion/react";
import type { ReactNode } from "react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

/** Subtle physical tilt for pointers; touch and reduced motion keep a flat card. */
export function TiltCard({ children }: { children: ReactNode }) {
  const reduced = useSafeReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const x = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const y = useSpring(rotateY, { stiffness: 260, damping: 24 });

  return (
    <motion.div
      className="h-full preserve-3d"
      style={{ rotateX: x, rotateY: y, transformPerspective: 1000 }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - bounds.left) / bounds.width - 0.5;
        const py = (event.clientY - bounds.top) / bounds.height - 0.5;
        rotateY.set(px * 7);
        rotateX.set(py * -6);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
