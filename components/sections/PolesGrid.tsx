"use client";
import Image from "next/image";
import { useState } from "react";
import { poles, statusStyle, type PoleStatus } from "@/content/site";

const filters: ("Tous" | PoleStatus)[] = ["Tous", "En activité", "En développement", "En préparation", "À venir"];
const img: Record<string, { src: string; alt: string }> = {
  "Gestion de clubs": { src: "/images/logo-big-man-tkd.jpg", alt: "Logo Big Man TKD, emblème du phénix" },
  "Baob Sport": { src: "/images/logo-baob-sport.jpg", alt: "Logo Baob Sport" },
  "Événementiel sportif": { src: "/images/affiche-weekend-cup.webp", alt: "Affiche de la Weekend Cup 2026" },
};

export function PolesGrid() {
  const [f, setF] = useState<(typeof filters)[number]>("Tous");
  const list = poles.filter((p) => f === "Tous" || p.status === f);
  return (
    <>
      <div role="group" aria-label="Filtrer par statut" className="flex flex-wrap gap-2">
        {filters.map((x) => (
          <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)} className={`min-h-11 rounded-full border px-4 text-sm font-bold transition-all active:scale-95 ${f === x ? "border-cta bg-cta text-navy" : "glass !rounded-full"}`}>{x}</button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} pôle(s) affiché(s)</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const im = img[p.name];
          return (
            <li key={p.n}>
              <article className="glass spot relative flex h-full flex-col overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1">
                <span aria-hidden="true" className="display outline pointer-events-none absolute -right-2 -top-5 text-[120px] leading-none opacity-40">{p.n}</span>
                <div className="relative flex items-center gap-3">
                  {im && <Image src={im.src} alt={im.alt} width={56} height={56} loading="lazy" className="size-14 rounded-full object-cover ring-2 ring-white/30" />}
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle[p.status]}`}>{p.status}</span>
                </div>
                <h2 className="relative mt-5 text-xl font-bold">{p.name}</h2>
                <p className="relative mt-1 font-bold text-gold">{p.text}</p>
                <p className="relative mt-2 text-white/85">{p.detail}</p>
              </article>
            </li>
          );
        })}
      </ul>
    </>
  );
}
