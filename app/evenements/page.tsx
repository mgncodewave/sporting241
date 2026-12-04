import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { h2, wrap } from "@/components/ui/styles";
import { waLink, weekendCup as wc, WA_INFO, WA_SCHOOL } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Événements sportifs au Gabon | Weekend Cup, stages", "Stages, compétitions et détection de talents. Découvrez la Weekend Cup 2026 et les prochains rendez-vous de Sporting 241.", "/evenements");

export default function Page() {
  return (
    <>
      <PageHero path="/evenements" crumb="Événements" title="Stages, compétitions et" accent="talents" intro="Le pôle événementiel sportif de Sporting 241 organise des rendez-vous pour les jeunes et les clubs." />
      <section className="bg-navy/60 py-14 md:py-20">
        <div className={wrap}>
          <Reveal><h2 className={h2}>Prochain <span className="text-gold">événement</span></h2></Reveal>
          <div className="glass mt-8 grid gap-8 p-6 md:p-10 lg:grid-cols-[1fr_0.5fr] lg:items-center">
            <div>
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">Du 12 au 27 décembre</span>
              <h3 className="mt-3 text-3xl font-bold">Weekend Cup 2026</h3>
              <p className="mt-2 max-w-xl text-white/90">Football amateur, trois week-ends, catégories U7 à U15 et U16 à U23. {wc.place}, de 9h00 à 15h00.</p>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm font-bold">{wc.weekends.map((w) => <li key={w.n} className={`rounded-full px-4 py-1.5 ${w.cls}`}>{w.date}</li>)}</ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={wc.form} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto">S'inscrire en ligne</a>
                <Link href="/weekend-cup" className="btn btn-ghost w-full sm:w-auto">Voir la Weekend Cup</Link>
              </div>
            </div>
            <Reveal mask>
              <Image src="/images/affiche-weekend-cup.webp" alt="Affiche de la Weekend Cup 2026 : un joueur de football et le trophée" width={800} height={998} sizes="(min-width:1024px) 320px, 80vw" className="mx-auto w-full max-w-xs rounded-card ring-1 ring-white/20" />
            </Reveal>
          </div>

          <Reveal><h2 className={`${h2} mt-16`}>Annoncé et <span className="text-gold">déjà réalisé</span></h2></Reveal>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            <li>
              <Reveal className="h-full">
                <article className="spot h-full overflow-hidden rounded-card bg-[#0a1741]/90 ring-1 ring-white/10">
                  <Image src="/images/photo-cours-taekwondo.jpg" alt="Photo réelle d'un cours de taekwondo : des enfants en dobok alignés face à leur entraîneur" width={780} height={1040} sizes="(min-width:768px) 560px, 100vw" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                  <div className="p-6"><p className="text-sm font-bold text-gold">Juin 2026 · réalisé</p><h3 className="text-xl font-bold">Stage d'initiation au taekwondo</h3><p className="mt-1 text-white/85">Pour les enfants de 5 à 13 ans. Le premier événement organisé par Sporting 241.</p></div>
                </article>
              </Reveal>
            </li>
            <li>
              <Reveal delay={80} className="h-full">
                <article className="spot h-full overflow-hidden rounded-card bg-[#0a1741]/90 ring-1 ring-white/10">
                  <Image src="/images/affiche-taekwondo-owendo-pk12.webp" alt="Affiche : le taekwondo arrive à Owendo et au PK12" width={788} height={1400} sizes="(min-width:768px) 560px, 100vw" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                  <div className="p-6"><p className="text-sm font-bold text-gold">Annoncé</p><h3 className="text-xl font-bold">Le taekwondo arrive à Owendo et au PK12</h3><p className="mt-1 text-white/85">Deux nouvelles zones du Grand Libreville. Dates, lieux et tarifs à venir : écrivez-nous pour être informé.</p>
                  <a href={waLink(WA_INFO)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-4 w-full sm:w-auto">Être informé</a></div>
                </article>
              </Reveal>
            </li>
          </ul>

          <Reveal>
            <div className="glass mt-14 flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">
              <div><h2 className="text-2xl font-bold">Un événement sur mesure ?</h2><p className="mt-1 max-w-xl text-white/85">Écoles, clubs, entreprises ou institutions : parlons de votre stage, tournoi ou programme sportif.</p></div>
              <a href={waLink(WA_SCHOOL)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full md:w-auto">Demander un événement</a>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand text="Une question sur un événement ? Écrivez-nous." wa={WA_INFO} waText="Écrire sur WhatsApp" />
    </>
  );
}
