import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { h2, wrap } from "@/components/ui/styles";
import { founder, partnerTypes, WA_PARTNER } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("L'équipe Sporting 241 | Les visages du sport gabonais", "Rencontrez l'équipe de Sporting 241, entreprise gabonaise de développement par le sport, et découvrez comment devenir partenaire.", "/equipe");

export default function Page() {
  return (
    <>
      <PageHero path="/equipe" crumb="Équipe" title="Les personnes derrière" accent="Sporting 241" intro="Une équipe gabonaise engagée pour le sport et la jeunesse." />
      <section className="bg-navy/60 py-14 md:py-20">
        <div className={`${wrap} grid gap-8 lg:grid-cols-2`}>
          <Reveal>
            <div className="glass spot flex h-full items-center gap-5 p-6">
              {/* À COMPLÉTER : vraie photo du fondateur (accord écrit) */}
              <Image src="/images/logo-sporting241.jpg" alt="Sporting 241" width={96} height={96} className="size-24 shrink-0 rounded-full bg-white object-contain" />
              <div><p className="text-sm font-bold text-gold">{founder.role}</p><h2 className="text-2xl font-bold">{founder.name}</h2><p className="mt-1 text-white/85">Photo à venir.</p></div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            {/* À COMPLÉTER : vraie photo d'équipe (accord écrit de chaque personne), noms et rôles */}
            <div className="glass grid h-full min-h-48 place-items-center p-8 text-center">
              <div><p className="display text-2xl">Photo d'équipe à venir</p><p className="mt-2 max-w-md text-white/85">Nous publierons ici la vraie photo de l'équipe, avec l'accord de chaque personne, ainsi que les noms et les rôles.</p></div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="sec-grad py-14 md:py-20">
        <div className={wrap}>
          <Reveal>
            <h2 className={h2}>Nos <span className="text-gold">partenaires</span></h2>
            <p className="mt-3 max-w-2xl text-white/90">Aucune collaboration n'est annoncée pour le moment : nous n'affichons que des partenariats réels et confirmés. Vous souhaitez en faire partie ?</p>
            <ul className="mt-6 flex flex-wrap gap-3">{partnerTypes.map((p) => <li key={p} className="glass !rounded-full px-5 py-2 font-bold">{p}</li>)}</ul>
            <Link href="/contact" className="btn btn-ghost mt-6">Proposer un partenariat</Link>
          </Reveal>
        </div>
      </section>
      <CtaBand title="Devenir partenaire" text="Sponsors, institutions, partenaires techniques : construisons ensemble le sport de demain." wa={WA_PARTNER} waText="Proposer un partenariat" />
    </>
  );
}
