"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/content/site";

// Visionneuse plein écran : fond flouté assombri, piège de focus, Échap, flèches.
export function Gallery({ items }: { items: Img[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => { setOpen(null); opener.current?.focus(); }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") { // piège de focus : trois boutons seulement
        const f = Array.from(document.querySelectorAll<HTMLElement>("#viewer button"));
        const i = f.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, close, step]);

  const cur = open === null ? null : items[open];
  return (
    <>
      <ul className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>li]:mb-4">
        {items.map((it, i) => (
          <li key={it.src} className="break-inside-avoid">
            <button type="button" data-spot onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }} aria-label={`Agrandir : ${it.cap ?? it.alt}`} className="spot group relative block w-full overflow-hidden rounded-card ring-1 ring-white/15">
              <Image src={it.src} alt={it.alt} width={it.w} height={it.h} sizes="(min-width:1024px) 280px, 45vw" loading="lazy" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.05]" />
              {it.cap && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-3 pt-8 text-left text-sm font-bold">{it.cap}</span>}
            </button>
          </li>
        ))}
      </ul>
      {cur && (
        <div id="viewer" role="dialog" aria-modal="true" aria-label={cur.cap ?? cur.alt} className="fixed inset-0 z-[70] grid place-items-center p-4" style={{ background: "rgba(0,12,48,0.6)", backdropFilter: "blur(10px)" }} onClick={close}>
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <Image src={cur.src} alt={cur.alt} width={cur.w} height={cur.h} sizes="90vw" className="h-auto max-h-[84dvh] w-auto max-w-[92vw] rounded-2xl object-contain" />
            <p className="mt-3 text-center font-bold">{cur.cap}</p>
          </div>
          <button ref={closeRef} type="button" onClick={close} aria-label="Fermer" className="btn absolute right-4 top-4 !min-h-12 !px-4 bg-white/15 backdrop-blur">Fermer</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Image précédente" className="btn absolute left-3 top-1/2 !min-h-12 !px-4 bg-white/15 backdrop-blur">‹</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Image suivante" className="btn absolute right-3 top-1/2 !min-h-12 !px-4 bg-white/15 backdrop-blur">›</button>
        </div>
      )}
    </>
  );
}
