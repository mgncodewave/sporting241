import Link from "next/link";
import { wrap } from "@/components/ui/styles";
import { waLink, WA_INFO } from "@/content/site";

export const metadata = { title: "Page introuvable | Sporting 241", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[85svh] place-items-center overflow-hidden pb-16 pt-32 text-center">
      <div aria-hidden="true" className="disc pointer-events-none absolute -z-10 top-24 aspect-square w-[130vw] max-w-[820px]"><div className="disc-ring" /></div>
      <div className={wrap}>
        <p aria-hidden="true" className="display outline float text-[34vw] leading-none sm:text-[220px]">404</p>
        <h1 className="display -mt-4 text-4xl sm:text-5xl">Cette page est <span className="shimmer">hors-jeu</span></h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/90">La page demandée n'existe pas ou a changé d'adresse.</p>
        <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3">
          <Link href="/" className="btn btn-primary">Retour à l'accueil</Link>
          <Link href="/clubs" className="btn btn-ghost">Clubs</Link>
          <Link href="/evenements" className="btn btn-ghost">Événements</Link>
          <Link href="/contact" className="btn btn-ghost">Contact</Link>
          <a href={waLink(WA_INFO)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Écrire sur WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
