"use client";
import { useEffect } from "react";

// Un seul écouteur global : progression de défilement, parallaxe (--sy), spotlight [data-spot] et inclinaison [data-tilt].
export function PointerFx() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = scrollY;
        root.style.setProperty("--p", String(Math.min(1, y / Math.max(1, root.scrollHeight - innerHeight))));
        if (!reduce) root.style.setProperty("--sy", String(Math.min(y, 4000)));
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const fine = matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const t = e.target as Element;
      const s = t.closest<HTMLElement>("[data-spot]");
      if (s) {
        const r = s.getBoundingClientRect();
        s.style.setProperty("--mx", `${e.clientX - r.left}px`);
        s.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (reduce) return;
      const k = t.closest<HTMLElement>("[data-tilt]");
      if (k) {
        const r = k.getBoundingClientRect();
        k.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
        k.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
      }
    };
    const onOut = (e: PointerEvent) => {
      const k = (e.target as Element).closest<HTMLElement>("[data-tilt]");
      if (k && !k.contains(e.relatedTarget as Node)) {
        k.style.setProperty("--rx", "0deg");
        k.style.setProperty("--ry", "0deg");
      }
    };
    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onOut);
    }
    return () => {
      removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="progress" aria-hidden="true" />;
}
