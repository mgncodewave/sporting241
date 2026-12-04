import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Eyebrow, Wave } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { h2, wrap } from "@/components/ui/styles";
import { SITE_URL, bigMan, contact, posters, WA_ENROL } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Clubs de taekwondo à Libreville | Big Man TKD, Nzeng Ayong", "Big Man TKD à Nzeng Ayong : cours de taekwondo pour enfants et adultes dès 16 ans. Premier entraînement gratuit le premier jour.", "/clubs");

const others = [
  { name: "Sporting TKD", text: "Un nouveau club de taekwondo à Akanda, aujourd'hui en préparation.", status: "En préparation" },
  { name: "Gabao TKD", text: "Informations à venir.", status: "À venir" },
  { name: "Club de football", text: "Un club axé sur l'esprit d'équipe, la détection de talents et les parcours de carrière. Une affiche existe déjà. Lieu, tarifs et date : à annoncer.", status: "En préparation" },
  { name: "Owendo et PK12", text: "Le taekwondo arrive dans deux nouvelles zones du Grand Libreville. Écrivez-nous pour être informé de l'ouverture des inscriptions.", status: "Annoncé" },
];

export default function Page() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "SportsActivityLocation", "@id": `${SITE_URL}/clubs#big-man-tkd`,
        name: "Big Man TKD, un club Sporting 241", description: "Club de taekwondo pour enfants et adultes dès 16 ans.",
        url: `${SITE_URL}/clubs`, telephone: `+${contact.phoneIntl}`, email: contact.email,
        address: { "@type": "PostalAddress", addressLocality: "Libreville", addressRegion: "Estuaire", addressCountry: "GA" },
      }} />
      <PageHero path="/clubs" crumb="Clubs" title="Nos" accent="clubs" intro="Big Man TKD, notre premier club, est ouvert à Nzeng Ayong. D'autres clubs arrivent." chips={["Club ouvert", "Nzeng Ayong", "Enfants et adultes"]} image={{ src: "/images/affiche-big-man-enfants.jpg", w: 1132, h: 1412, alt: "Affiche Big Man TKD : inscriptions ouvertes pour les enfants" }} />
      <section className="bg-navy/60 py-14 md:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start`}>
          <div>
            <div className="flex items-center gap-4">
              <Image src="/images/logo-big-man-tkd.jpg" alt="Logo Big Man TKD, emblème du phénix" width={72} height={72} className="size-16 rounded-full bg-white" />
              <span className="rounded-full bg-brand-green px-3 py-1 text-xs font-bold">Club ouvert</span>
            </div>
            <h2 className={`${h2} mt-4`}>Big Man <span className="shimmer">TKD</span></h2>
            <p className="mt-3 text-white/90">Le taekwondo à Nzeng Ayong, pour les enfants et les adultes. <strong className="text-gold">Discipline. Focus. Action.</strong></p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="glass spot p-5"><h3 className="text-lg font-bold text-gold">Section enfants</h3><ul className="mt-2 space-y-1 text-sm"><li>Inscription : {bigMan.kids.reg}</li><li>{bigMan.kids.places}</li><li>{bigMan.kids.goal}</li><li className="text-white/75">Mensualité et horaires : communiqués sur demande</li></ul></div>
              <div className="glass spot p-5"><h3 className="text-lg font-bold text-gold">Cours adultes dès 16 ans</h3><ul className="mt-2 space-y-1 text-sm"><li>Inscription : {bigMan.adults.reg}</li><li>{bigMan.adults.monthly}</li><li>{bigMan.adults.hours}</li><li>{bigMan.adults.goal}</li><li className="font-bold text-cta">{bigMan.adults.welcome}</li></ul></div>
            </div>
            <p className="mt-5 flex items-start gap-2"><span aria-hidden="true">📍</span> <span>{bigMan.address}</span></p>
            <ul className="mt-4 space-y-2">{bigMan.perks.map((t, i) => <li key={t} className="flex items-center gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-cta text-sm font-bold text-navy" aria-hidden="true">{i + 1}</span>{t}</li>)}</ul>
            <a href={`https://wa.me/${contact.phoneIntl}?text=${encodeURIComponent(WA_ENROL)}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full sm:w-auto">Inscrire mon enfant</a>
          </div>
          <div className="rail -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:px-0" tabIndex={0} role="group" aria-label="Affiches du club">
            {posters.map((p, i) => <Reveal key={p.src} mask delay={i * 80} className="shrink-0"><div data-tilt className="tilt"><Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="260px" loading="lazy" className="h-[380px] w-auto rounded-card ring-1 ring-white/15" /></div></Reveal>)}
          </div>
        </div>
      </section>
      <Wave />
      <section className="on-light bg-mist py-14 text-navy md:py-20">
        <div className={wrap}>
          <Eyebrow n="02" light>La suite</Eyebrow>
          <h2 className={`${h2} text-royal`}>Les prochains clubs</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.name} className="spot rounded-card bg-white p-5 shadow-sm ring-1 ring-navy/10 transition-transform hover:-translate-y-1">
                <span className="rounded-full bg-royal px-3 py-1 text-xs font-bold text-white">{o.status}</span>
                <h3 className="mt-3 text-lg font-bold text-royal">{o.name}</h3>
                <p className="mt-1 text-navy/80">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Wave flip />
      <CtaBand title="Rejoignez le club" text="Premier entraînement gratuit le premier jour." wa={WA_ENROL} waText="Inscrire mon enfant" />
    </>
  );
}
