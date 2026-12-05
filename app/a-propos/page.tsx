import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { h2, wrap } from "@/components/ui/styles";
import { founder, founderWord, journey, sixValues, sportFamilies, statusStyle, values, vision, WA_INFO } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("À propos de Sporting 241 | Le sport par le développement", "Sporting 241 est une entreprise gabonaise de développement par le sport. Mission, valeurs et parcours depuis sa création à Libreville.", "/a-propos");

const famStatus = { Actuelle: statusStyle["En activité"], "En préparation": statusStyle["En préparation"], "À venir": statusStyle["À venir"] } as const;

export default function Page() {
  return (
    <>
      <PageHero path="/a-propos" crumb="À propos" title="Le sport comme outil de" accent="développement" intro="Entreprise gabonaise de développement par le sport, Sporting 241 crée des clubs, des talents et des opportunités depuis Libreville, avec une ambition africaine et internationale." chips={["Libreville", "Depuis 2026", "Ambition africaine"]} />

      <section className="bg-navy/60 py-14 md:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-center`}>
          <div className="grid gap-4">
            {[
              ["Pour les enfants", "Utiliser le sport comme un outil pour développer la mentalité des enfants sur le long terme, afin qu'ils s'épanouissent et qu'ils construisent le continent."],
              ["Pour les athlètes", "Ouvrir plus facilement aux athlètes les portes de l'autonomie financière en Afrique, en tirant parti des opportunités économiques du sport, sans passer forcément par le très haut niveau."],
              ["Pour la société", "Exploiter le sport pour un développement durable et social."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 80}><div className="spot rounded-card bg-[#0a1741]/90 p-6 ring-1 ring-white/10"><h2 className="text-xl font-bold text-gold">{t}</h2><p className="mt-2 text-white/85">{d}</p></div></Reveal>
            ))}
          </div>
          <Reveal mask>
            <Image src="/images/affiche-jeunesse-gabonaise.jpg" alt="Affiche : le sport au service de la jeunesse gabonaise, taekwondo et football au coucher du soleil" width={944} height={1672} sizes="(min-width:1024px) 380px, 90vw" className="mx-auto max-h-[560px] w-auto rounded-card ring-1 ring-white/15" />
          </Reveal>
        </div>
      </section>

      <section className="sec-grad py-14 md:py-20">
        <div className={wrap}>
          <Reveal>
            <h2 className={h2}>Nos <span className="text-gold">valeurs</span></h2>
            <ul className="mt-6 flex flex-wrap gap-3">{values.map((v) => <li key={v} className="glass !rounded-full px-5 py-2 font-bold">{v}</li>)}</ul>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sixValues.map((v, i) => (
              <li key={v.n}><Reveal delay={(i % 3) * 70} className="h-full"><div className="glass spot relative h-full overflow-hidden p-5"><span aria-hidden="true" className="display outline absolute -right-1 -top-3 text-7xl opacity-40">{v.n}</span><h3 className="relative text-lg font-bold">{v.name}</h3><p className="relative mt-1 text-white/85">{v.text}</p></div></Reveal></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy/60 py-14 md:py-20">
        <div className={wrap}>
          <Reveal>
            <h2 className={h2}>Notre <span className="text-gold">vision</span></h2>
            <p className="mt-4 max-w-3xl text-lg text-white/90">{vision}</p>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sportFamilies.map((f, i) => (
              <li key={f.name}><Reveal delay={(i % 3) * 70} className="h-full"><div className="spot h-full rounded-card bg-[#0a1741]/90 p-5 ring-1 ring-white/10"><span className={`rounded-full px-3 py-1 text-xs font-bold ${famStatus[f.status as keyof typeof famStatus]}`}>{f.status}</span><h3 className="mt-3 text-lg font-bold">{f.name}</h3><p className="text-sm font-bold text-gold">{f.disc}</p><p className="mt-1 text-white/85">{f.text}</p></div></Reveal></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec-grad py-14 md:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2`}>
          <Reveal>
            <h2 className={h2}>Le mot du <span className="text-gold">fondateur</span></h2>
            <figure className="glass mt-6 p-6">
              {/* À VALIDER par la direction : texte provisoire issu de l'ancien site, attribué à Lucas EKOGHE MENGUE (fondateur et gérant), à faire valider par la direction */}
              <blockquote className="text-lg text-white/90">« {founderWord} »</blockquote>
              <figcaption className="mt-4 font-bold">{founder.name} · {founder.role} <span className="font-normal text-white/80">· <Link href="/equipe" className="underline underline-offset-4">Voir l'équipe</Link></span></figcaption>
            </figure>
          </Reveal>
          <div>
            <Reveal><h2 className={h2}>Notre <span className="text-gold">parcours</span></h2></Reveal>
            <ol className="relative mt-8 pl-8">
              <span className="tl-track !bg-white/15" aria-hidden="true"><span className="tl-line" /></span>
              {journey.map((j, i) => (
                <li key={j.title} className="relative pb-8 last:pb-0">
                  <span className="absolute -left-[47px] grid size-8 place-items-center rounded-full bg-cta font-bold text-navy" aria-hidden="true">{i + 1}</span>
                  <Reveal>
                    <p className="text-sm font-bold text-gold">{j.date}</p>
                    <h3 className="text-lg font-bold">{j.title}</h3>
                    <p className="mt-1 text-white/85">{j.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <CtaBand text="Écrivez-nous, nous répondons sous 24 h ouvrées." wa={WA_INFO} waText="Écrire sur WhatsApp" />
    </>
  );
}
