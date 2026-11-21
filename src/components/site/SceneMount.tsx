import { ClientOnly } from "@tanstack/react-router";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Mounts a WebGL scene only while it is near the viewport (keeps few GPU
 * contexts alive) and shows a lightweight glow until it loads.
 */
export function SceneMount({
  children,
  label,
  className,
  eager = false,
}: {
  children: ReactNode;
  label: string;
  className?: string | undefined;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), {
      rootMargin: "300px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-scene role="img" aria-label={label} className={cn("relative", className)}>
      <div aria-hidden className="scene-fallback pointer-events-none absolute inset-[15%] rounded-full blur-2xl" />
      {visible && (
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <div className="absolute inset-0">{children}</div>
          </Suspense>
        </ClientOnly>
      )}
    </div>
  );
}
