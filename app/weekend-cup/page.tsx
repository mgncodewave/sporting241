import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Wave } from "@/components/ui/Decor";
import { h2, wrap } from "@/components/ui/styles";
import { SITE_URL, contact, waLink, weekendCup as wc } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Weekend Cup 2026 | Football amateur à Libreville", "La Weekend Cup 2026, compétition de football amateur du 12 au 27 décembre : catégories U7 à U15 et U16 à U23, détection de talents, 3 week-ends.", "/weekend-cup");

const WA = "Bonjour, je souhaite inscrire un joueur à la Weekend Cup 2026.";

export default function Page() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "SportsEvent", name: "Weekend Cup 2026",
        description: "Compétition de football amateur organisée par Sporting 241, catégories U7 à U15 et U16 à U23.",
        startDate: "2026-12-12", endDate: "2026-12-27", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: wc.place, address: { "@type": "PostalAddress", addressLocality: "Libreville", addressCountry: "GA" } },
        organizer: { "@type": "Organization", name: "Sporting 241", url: SITE_URL, email: contact.email },
        url: `${SITE_URL}/weekend-cup`,
      }} />
      <PageHero path="/weekend-cup" crumb="Weekend Cup 2026" title="Weekend Cup" accent="2026" intro="Le football amateur comme terrain de progression, de détection et d'opportunités. Du samedi 12 au dimanche 27 décembre 2026, de 9h00 à 15h00." chips={["U7 à U15", "U16 à U23", "30 équipes", "3 week-ends"]} image={{ src: "/images/affiche-weekend-cup.webp", w: 800, h: 998, alt: "Affiche de la Weekend Cup 2026 : un joueur de football et le trophée" }} />

      <section className="bg-navy/60 py-14 md:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-start`}>
          <div>
            <Reveal><Eyebrow n="01">Calendrier</Eyebrow>
            <h2 className={h2}>Trois <span className="text-gold">week-ends</span>, une même ambition</h2></Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {wc.weekends.map((w) => (
                <li key={w.n} className={`spot rounded-card p-5 transition-transform hover:-translate-y-1 ${w.cls}`}>
                  <p className="display text-5xl">{w.n}</p>
                  <p className="mt-2 text-lg font-bold">{w.date}</p>
                  <p className="mt-1 text-sm">{w.title}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {[["Lieu", wc.place], ["Horaires", "Samedi et dimanche, de 9h00 à 15h00"], ["Inscription", "5 000 FCFA, avant le 5 décembre, 100 % en ligne"], ["Lots", "Des cadeaux à chaque week-end, dont une PS5"]].map(([k, v]) => (
                <div key={k} className="glass spot p-4"><dt className="text-sm text-white/70">{k}</dt><dd className="font-bold">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={wc.form} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto" data-cta="wc_form">S'inscrire en ligne</a>
              <a href={waLink(WA)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full sm:w-auto" data-cta="wc_whatsapp">Écrire sur WhatsApp</a>
            </div>
          </div>
          <div className="rail -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-1 lg:overflow-visible lg:px-0" tabIndex={0} role="group" aria-label="Affiches de la Weekend Cup">
            {[["/images/wc-rejoins.webp", "Affiche Weekend Cup 2026 : Joue, gagne, deviens une star, inscriptions ouvertes"], ["/images/wc-avenir.webp", "Affiche Weekend Cup 2026 : plus qu'un tournoi, un avenir, pour les U7 à U12"], ["/images/wc-talent.webp", "Affiche Weekend Cup 2026 : ton talent mérite d'être vu, pour les U13 à U23"]].map(([src, alt], i) => (
              <Reveal key={src} mask delay={i * 90} className="shrink-0 lg:shrink"><div data-tilt className="tilt"><Image src={src} alt={alt} width={800} height={1000} sizes="(min-width:1024px) 420px, 70vw" loading="lazy" className="h-[360px] w-auto rounded-card ring-1 ring-white/15 lg:h-auto lg:w-full" /></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-grad py-14 md:py-20">
        <div className={wrap}>
          <Eyebrow n="02">Catégories</Eyebrow>
          <h2 className={h2}>Deux <span className="text-gold">championnats</span>, 30 équipes</h2>
          <p className="mt-3 max-w-2xl text-white/90">Chaque catégorie a son propre tableau de 15 équipes, ses rencontres, son ranking et son champion du week-end.</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {wc.categories.map((c) => (
              <li key={c.name} className="glass spot p-6">
                <p className="display text-4xl text-gold">{c.name}</p>
                <p className="mt-1 text-lg font-bold">{c.teams}</p>
                <p className="mt-2 text-white/85">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-bold">Au total : 112 jeunes bénéficient d'une participation gratuite, et les cadeaux de clôture sont pour tous les participants.</p>

          <h2 className={`${h2} mt-14`}>Un week-end, <span className="text-gold">deux jours</span></h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="spot rounded-card bg-[#0a1741]/90 p-6 ring-1 ring-white/10"><h3 className="text-xl font-bold text-gold">Samedi : qualifications</h3><ul className="mt-3 list-disc space-y-1 pl-5 text-white/90"><li>9h00 : accueil et consignes</li><li>Présentation de Sporting 241, des dirigeants et du staff technique</li><li>Présentation des équipes</li><li>Tour préliminaire sur chaque terrain</li></ul></div>
            <div className="spot rounded-card bg-[#0a1741]/90 p-6 ring-1 ring-white/10"><h3 className="text-xl font-bold text-gold">Dimanche : phase finale</h3><ul className="mt-3 list-disc space-y-1 pl-5 text-white/90"><li>9h00 : accueil et briefing</li><li>Quarts de finale, demi-finales, grande finale</li><li>Clôture de la journée à 15h00</li></ul></div>
          </div>
          <p className="mt-4 text-white/85">Le tour préliminaire oppose 14 équipes en 7 matchs, une équipe est exemptée par tirage au sort. Les 8 qualifiés jouent 4 quarts, 2 demi-finales puis la finale, qui désigne le champion du week-end.</p>
        </div>
      </section>

      <section className="bg-navy/60 py-14 md:py-20">
        <div className={wrap}>
          <Eyebrow n="03">Esprit</Eyebrow>
          <h2 className={h2}>Une compétition, <span className="text-gold">plusieurs portes</span></h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {wc.pillars.map((p, i) => (
              <li key={p.t} className="spot rounded-card bg-[#0a1741]/90 p-5 ring-1 ring-white/10">
                <span className="grid size-8 place-items-center rounded-full bg-cta font-bold text-navy" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{p.t}</h3><p className="mt-1 text-white/85">{p.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="glass spot p-6"><h3 className="text-xl font-bold text-gold">Rankings et suivi</h3><p className="mt-2 text-white/90">Ranking des équipes (résultats, jeu collectif, discipline, fair-play) et ranking des joueurs (technique, vision du jeu, contribution collective, régularité, attitude). Un champion par catégorie à chaque week-end. Le barème détaillé est communiqué par l'organisation.</p></div>
            <div className="glass spot p-6"><h3 className="text-xl font-bold text-gold">Détection et projet 2027</h3><p className="mt-2 text-white/90">Tous les joueurs peuvent être observés. Les profils les plus intéressants pourront être considérés pour un projet de téléréalité sportive en préparation pour 2027. La Weekend Cup ne vaut pas sélection automatique et ne garantit pas une participation au projet 2027.</p></div>
            <div className="glass spot p-6"><h3 className="text-xl font-bold text-gold">Une passerelle vers les clubs</h3><p className="mt-2 text-white/90">Les jeunes qui participent gratuitement et n'ont pas de club peuvent être orientés vers une structure adaptée, selon leur zone, leur âge et leur profil. Pour les mineurs, avec l'accord des parents ou responsables légaux.</p></div>
            <div className="glass spot p-6"><h3 className="text-xl font-bold text-gold">Fair-play avant tout</h3><p className="mt-2 text-white/90">Respect, politesse, discipline et effort, solidarité et stratégie : le talent compte, le comportement aussi.</p></div>
          </div>
          <h2 className={`${h2} mt-14`}>Règlement <span className="text-gold">résumé</span></h2>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-white/90">{wc.rules.map((r) => <li key={r}>{r}</li>)}</ul>
          <p className="mt-6 text-sm text-white/75">Chaque équipe désigne un responsable, interlocuteur de l'organisation. Tout incident est signalé calmement au responsable d'équipe ou à l'organisation.</p>
        </div>
      </section>
      <CtaBand title="Prêt à jouer ?" text="Inscris-toi en ligne ou écris-nous sur WhatsApp." wa={WA} waText="M'inscrire sur WhatsApp" />
    </>
  );
}
