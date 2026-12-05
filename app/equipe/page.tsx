import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Eyebrow } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { h2, wrap } from "@/components/ui/styles";
import { LINKEDIN_SOON, SITE_URL, directions, founder, partnerTypes, team, WA_PARTNER } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("L'équipe Sporting 241 | Les visages du sport gabonais", "Rencontrez l'équipe de Sporting 241, entreprise gabonaise de développement par le sport : son fondateur et gérant, ses directions et son organisation.", "/equipe");

export default function Page() {
  const [lead, ...others] = team;
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Organization", name: "Sporting 241", url: SITE_URL,
        founder: { "@type": "Person", name: founder.name, jobTitle: founder.role, sameAs: [founder.linkedin] },
        employee: team.filter((m) => m.name !== founder.name).map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role, image: `${SITE_URL}${m.img}`, ...(m.linkedin && { sameAs: [m.linkedin] }) })),
      }} />
      <PageHero path="/equipe" crumb="Équipe" title="Les personnes derrière" accent="Sporting 241" intro="Une équipe gabonaise engagée pour le sport, l'éducation et le développement de la jeunesse." chips={["Sport", "Éducation", "Développement"]} />

      <section className="bg-navy/60 py-14 md:py-20">
        <div className={wrap}>
          <Reveal><Eyebrow n="01">Équipe actuelle</Eyebrow><h2 className={h2}>Ceux qui font <span className="text-gold">avancer</span> le projet</h2></Reveal>
          <Reveal mask>
            <article className="glass spot mt-10 grid overflow-hidden md:grid-cols-[minmax(0,0.38fr)_minmax(0,1fr)] md:items-center">
              <Image src={lead.img} alt={lead.alt} width={560} height={700} priority sizes="(min-width:768px) 380px, 100vw" className="aspect-[4/5] w-full object-cover md:h-full" />
              <div className="min-w-0 p-6 md:p-10">
                <span className="rounded-full bg-cta px-3 py-1 text-xs font-bold text-navy">Fondateur</span>
                <h3 className="display mt-3 text-3xl sm:text-4xl">{lead.name}</h3>
                <p className="mt-1 text-lg font-bold text-gold">{lead.role}</p>
                <p className="mt-3 max-w-xl text-white/85">À la tête de Sporting 241, il porte la vision de l'entreprise : le sport comme outil d'éducation, de développement et d'opportunités pour la jeunesse gabonaise.</p>
                <a href={lead.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`Profil LinkedIn de ${lead.name} (nouvel onglet)`} className="btn btn-ghost mt-5 w-full sm:w-auto">LinkedIn</a>
              </div>
            </article>
          </Reveal>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((m, i) => (
              <li key={m.name}>
                <Reveal mask delay={i * 90} className="h-full">
                  <article data-tilt className="tilt glass spot h-full overflow-hidden">
                    <Image src={m.img} alt={m.alt} width={560} height={700} sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 90vw" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                    <div className="p-5">
                      <h3 className="mt-2 text-lg font-bold">{m.name}</h3>
                      <p className="mt-1 text-sm text-gold">{m.role}</p>
                      {m.linkedin ? (
                        <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`Profil LinkedIn de ${m.name} (nouvel onglet)`} className="btn btn-ghost mt-4 !min-h-11 w-full text-sm">LinkedIn</a>
                      ) : (
                        <Link href={LINKEDIN_SOON} rel="nofollow" aria-label={`Profil LinkedIn de ${m.name} (bientôt disponible)`} className="btn btn-ghost mt-4 !min-h-11 w-full text-sm">LinkedIn</Link>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec-grad py-14 md:py-20">
        <div className={wrap}>
          <Reveal><Eyebrow n="02">Organisation</Eyebrow><h2 className={h2}>Une organisation <span className="text-gold">fonctionnelle</span></h2>
            <p className="mt-3 max-w-2xl text-white/90">Cinq pôles d'organisation autour de la direction. Les postes sans nom restent à pourvoir ou à présenter.</p></Reveal>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {directions.map((d, i) => (
              <li key={d.name}>
                <Reveal delay={(i % 3) * 70} className="h-full">
                  <article className="glass spot h-full p-5">
                    <h3 className="text-lg font-bold">{d.name}</h3>
                    <ul className="mt-3 space-y-2">
                      {d.roles.map((r) => (
                        <li key={r.role} className="flex items-start gap-3 text-sm">
                          <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-full ${r.who ? "bg-cta" : "bg-white/30"}`} />
                          <span><span className="font-bold">{r.role}</span>{r.who ? <span className="block text-gold">{r.who}</span> : <span className="block text-white/70">À présenter</span>}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy/60 py-14 md:py-20">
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
