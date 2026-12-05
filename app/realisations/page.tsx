import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Eyebrow } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { wrap } from "@/components/ui/styles";
import { WA_INFO } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Réalisations de Sporting 241 | Études de cas réelles", "Stage d'initiation de juin 2026, ouverture de Big Man TKD, Weekend Cup 2026 : les réalisations de Sporting 241, avec contexte et résultats.", "/realisations");

// Résultats chiffrés : à compléter par la direction (nombre d'enfants au stage, inscrits à Big Man TKD, équipes de la Weekend Cup)
const cases = [
  { n: "01", date: "Juin 2026", title: "Stage d'initiation au taekwondo", context: "Initier les enfants de 5 à 13 ans au taekwondo.", done: "Organisation d'un stage d'initiation, premier événement de Sporting 241.", href: "/evenements", link: "Voir les événements", img: { src: "/images/photo-cours-taekwondo.jpg", w: 780, h: 1040, alt: "Photo réelle d'un cours de taekwondo : des enfants en dobok alignés face à leur entraîneur" } },
  { n: "02", date: "Octobre 2026", title: "Ouverture de Big Man TKD", context: "Ouvrir le premier club Sporting 241 pour les enfants et les adultes.", done: "Ouverture du club à Nzeng Ayong, avec 30 places maximum et un premier entraînement gratuit.", href: "/clubs", link: "Découvrir le club", img: { src: "/images/affiche-big-man-adultes.webp", w: 900, h: 1350, alt: "Affiche Big Man TKD : cours de taekwondo pour adultes dès 16 ans" } },
  { n: "03", date: "Décembre 2026", title: "Weekend Cup 2026", context: "Offrir aux jeunes une compétition en trois week-ends.", done: "Préparation de la Weekend Cup 2026, catégories U7 à U15 et U16 à U23, début le 12 décembre.", href: "/weekend-cup", link: "Voir la Weekend Cup", img: { src: "/images/affiche-weekend-cup.webp", w: 800, h: 998, alt: "Affiche de la Weekend Cup 2026 : un joueur de football et le trophée" } },
];

export default function Page() {
  return (
    <>
      <PageHero path="/realisations" crumb="Réalisations" title="Des réalisations" accent="concrètes" intro="Trois étapes réelles de Sporting 241. Les résultats chiffrés sont ajoutés dès qu'ils sont vérifiés." chips={["Juin 2026", "Octobre 2026", "Décembre 2026"]} />
      <section className="bg-navy/60 py-14 md:py-20">
        <div className={`${wrap} space-y-10`}>
          {cases.map((c, i) => (
            <Reveal key={c.title}>
              <article className={`glass spot grid gap-6 p-5 md:p-8 lg:items-center ${i % 2 ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.4fr)] lg:[&>div:first-child]:order-2" : "lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)]"}`}>
                <div data-tilt className="tilt mx-auto w-full max-w-[16rem]">
                  <Image src={c.img.src} alt={c.img.alt} width={c.img.w} height={c.img.h} sizes="256px" loading="lazy" className="aspect-[4/5] w-full rounded-card object-cover object-top ring-1 ring-white/20" />
                </div>
                <div className="min-w-0">
                  <Eyebrow n={c.n}>{c.date}</Eyebrow>
                  <h2 className="display text-2xl sm:text-3xl">{c.title}</h2>
                  <dl className="mt-4 grid grid-cols-1 gap-3 xl:grid-cols-[repeat(3,minmax(0,1fr))] [&_dd]:break-words [&_dd]:hyphens-auto">
                    <div className="rounded-card bg-[#0a1741]/80 p-4"><dt className="text-sm font-bold text-gold">Contexte</dt><dd className="mt-1 text-white/90">{c.context}</dd></div>
                    <div className="rounded-card bg-[#0a1741]/80 p-4"><dt className="text-sm font-bold text-gold">Ce qui a été fait</dt><dd className="mt-1 text-white/90">{c.done}</dd></div>
                    <div className="rounded-card bg-[#0a1741]/80 p-4"><dt className="text-sm font-bold text-gold">Résultat chiffré</dt><dd className="mt-1 text-white/75">À venir, après vérification.</dd></div>
                  </dl>
                  <Link href={c.href} className="btn btn-ghost mt-5 w-full sm:w-auto">{c.link}</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand text="Un projet de club, d'événement ou de partenariat ? Parlons-en." wa={WA_INFO} waText="Écrire sur WhatsApp" />
    </>
  );
}
