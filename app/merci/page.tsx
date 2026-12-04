import Link from "next/link";
import { Eyebrow } from "@/components/ui/Decor";
import { wrap } from "@/components/ui/styles";
import { waLink, WA_INFO } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Merci | Sporting 241", "Votre message a bien été envoyé. Nous vous répondons sous 24 h ouvrées.", "/merci", { noindex: true });

export default function Page() {
  return (
    <section className="relative isolate grid min-h-[85svh] place-items-center overflow-hidden pb-16 pt-32 text-center">
      <div aria-hidden="true" className="disc pointer-events-none absolute -z-10 top-24 aspect-square w-[130vw] max-w-[820px]"><div className="disc-ring" /></div>
      <div className={wrap}>
        <div className="relative mx-auto grid size-28 place-items-center">
          <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-brand-green/40" />
          <svg viewBox="0 0 52 52" className="relative size-28" aria-hidden="true">
            <circle cx="26" cy="26" r="24" fill="#00873a" />
            <path d="M14 27l8 8 16-17" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" className="check" />
          </svg>
        </div>
        <div className="mt-6 flex justify-center"><Eyebrow>Demande envoyée</Eyebrow></div>
        <h1 className="display text-4xl sm:text-6xl">Merci, <span className="shimmer">message reçu</span></h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/90">Nous vous répondons sous 24 h ouvrées, plus vite sur WhatsApp.</p>
        <ol className="glass mx-auto mt-8 max-w-md space-y-3 p-5 text-left">
          {["Nous lisons votre message.", "Nous vous répondons par téléphone, WhatsApp ou e-mail.", "Nous confirmons ensemble les prochaines étapes."].map((t, i) => (
            <li key={t} className="flex items-center gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-cta text-sm font-bold text-navy" aria-hidden="true">{i + 1}</span>{t}</li>
          ))}
        </ol>
        <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3">
          <a href={waLink(WA_INFO)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Écrire sur WhatsApp</a>
          <Link href="/evenements" className="btn btn-ghost">Voir les événements</Link>
          <Link href="/clubs" className="btn btn-ghost">Découvrir les clubs</Link>
        </div>
      </div>
    </section>
  );
}
