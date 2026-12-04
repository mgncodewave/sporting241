"use client";
import { useEffect, useRef } from "react";

type Streak = { x: number; y: number; len: number; v: number; c: string };
const COLORS = ["#00873a", "#fcab0a", "#4f7bff"];

// Dégradé + halo en CSS (dans Hero). Ici : traits de vitesse tricolores, 28 éléments max.
// Pause hors écran et onglet masqué, aucune animation si "réduire les animations" ou appareil modeste.
export function HeroBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const lowEnd = (nav.deviceMemory ?? 8) <= 2 || nav.connection?.saveData === true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || lowEnd) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, visible = true;
    const streaks: Streak[] = [];
    const spawn = (initial: boolean): Streak => ({
      x: initial ? Math.random() * w : -80,
      y: Math.random() * h,
      len: 40 + Math.random() * 90,
      v: 0.5 + Math.random() * 1.1,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    });
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      streaks.length = 0;
      const count = w < 600 ? 14 : 28;
      for (let i = 0; i < count; i++) streaks.push(spawn(true));
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of streaks) {
        const g = ctx.createLinearGradient(s.x - s.len, 0, s.x, 0);
        g.addColorStop(0, "transparent");
        g.addColorStop(1, s.c);
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x - s.len, s.y);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        s.x += s.v * 2.2;
        if (s.x - s.len > w) Object.assign(s, spawn(false));
      }
      raf = requestAnimationFrame(frame);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    io.observe(canvas);
    document.addEventListener("visibilitychange", run);
    window.addEventListener("resize", resize);
    run();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />;
}
