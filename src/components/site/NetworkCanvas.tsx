import { useEffect, useRef } from "react";

/** Lightweight 2D network topology: drifting nodes, fine links, travelling packets. */
export function NetworkCanvas({
  className,
  density = 46,
}: {
  className?: string;
  density?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const cyan = css.getPropertyValue("--cyan").trim() || "oklch(0.82 0.14 200)";
    const violet = css.getPropertyValue("--violet").trim() || "oklch(0.65 0.2 290)";
    let w = 0,
      h = 0,
      raf = 0,
      visible = true;
    const pointer = { x: -9999, y: -9999 };
    type N = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean };
    let nodes: N[] = [];
    const packets: { a: number; b: number; t: number }[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(density * Math.min(1, w / 1280) + 12);
      packets.length = 0;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: i % 9 === 0 ? 2.6 : 1.3,
        hub: i % 9 === 0,
      }));
    };
    const link = () => Math.min(170, 120 + w / 20);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
      }
      ctx.lineWidth = 0.6;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!a) continue;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          if (!b) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link()) {
            ctx.globalAlpha = (1 - d / link()) * 0.35;
            ctx.strokeStyle = cyan;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      if (!reduce && packets.length < 8 && Math.random() < 0.05) {
        const a = Math.floor(Math.random() * nodes.length);
        const origin = nodes[a];
        if (!origin) return;
        let best = -1,
          bd = Infinity;
        nodes.forEach((n, j) => {
          const d = Math.hypot(n.x - origin.x, n.y - origin.y);
          if (j !== a && d < bd) {
            bd = d;
            best = j;
          }
        });
        if (best >= 0 && bd < link()) packets.push({ a, b: best, t: 0 });
      }
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k];
        if (!p) continue;
        p.t += 0.012;
        const a = nodes[p.a],
          b = nodes[p.b];
        if (!a || !b || p.t >= 1) {
          packets.splice(k, 1);
          continue;
        }
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = violet;
        ctx.beginPath();
        ctx.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const n of nodes) {
        const near = Math.hypot(n.x - pointer.x, n.y - pointer.y) < 140;
        ctx.globalAlpha = n.hub ? 0.95 : near ? 0.9 : 0.55;
        ctx.fillStyle = cyan;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + (near ? 1 : 0), 0, Math.PI * 2);
        ctx.fill();
        if (n.hub) {
          ctx.globalAlpha = 0.15;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };
    const loop = () => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      draw();
      raf = requestAnimationFrame(loop);
    };
    resize();
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);
    const resume = () => {
      if (!reduce && visible && !document.hidden && !raf) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      resume();
    });
    document.addEventListener("visibilitychange", resume);
    io.observe(canvas);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onResize = () => {
      resize();
      if (reduce) draw();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [density]);
  return <canvas ref={ref} aria-hidden className={className} />;
}
