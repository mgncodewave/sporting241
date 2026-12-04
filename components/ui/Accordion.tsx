"use client";
import { useId, useState } from "react";

type Item = { q: string; a: string };

export function Accordion({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <div className="divide-y divide-white/15 rounded-card border border-white/15">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold active:scale-[0.99]"
              >
                {it.q}
                <span className="icon-swap relative size-6 shrink-0 text-gold" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" data-on={!isOpen}><path d="M12 5v14M5 12h14" /></svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" data-on={isOpen}><path d="M6 6l12 12M18 6L6 18" /></svg>
                </span>
              </button>
            </h3>
            <div id={`${id}-${i}`} role="region" className="acc-body" data-open={isOpen}>
              <div>
                <p className="px-5 pb-5 text-white/85">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
