import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** Soft glow ring that trails the native cursor (which stays visible). */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setActive(!!t?.closest("a, button, [role=button], [data-cursor]"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/60 mix-blend-screen"
      style={{ x: sx, y: sy }}
      animate={{
        width: active ? 52 : 28,
        height: active ? 52 : 28,
        opacity: active ? 1 : 0.6,
        backgroundColor: active ? "oklch(0.84 0.14 205 / 0.12)" : "oklch(0.84 0.14 205 / 0)",
      }}
      transition={{ duration: 0.25 }}
    />
  );
}
