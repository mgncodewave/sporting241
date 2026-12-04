import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/sections/Gallery";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroBackground } from "@/components/effects/HeroBackground";
import { h2, wrap } from "@/components/ui/styles";
import { bigMan, faq, gallery, journey, poles, posters, stats, statusStyle, values, waLink, weekendCup as wc, WA_ENROL, WA_INFO, WA_PARTNER } from "@/content/site";

const poleImg: Record<string, { src: string; alt: string }> = {
  "Gestion de clubs": { src: "/images/logo-big-man-tkd.jpg", alt: "Logo Big Man TKD, emblème du phénix" },
  "Baob Sport": { src: "/images/logo-baob-sport.jpg", alt: "Logo Baob Sport" },
  "Événementiel sportif": { src: "/images/affiche-weekend-cup.webp", alt: "Affiche de la Weekend Cup 2026" },
};
const bentoSpan = ["lg:col-span-2 lg:row-span-2", "", "", "lg:col-span-2", "", "", "", ""];

function Underline() {
  return (
    <svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2 left-0 h-2.5 w-full text-gold sm:h-3">
      <path d="M2 10 C 60 2, 150 2, 298 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Eyebrow({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] ${light ? "text-royal" : "text-gold"}`}>
      <span className="tricolor w-10" aria-hidden="true" />
      {n} / {children}
    </p>
  );
}

// Séparateur courbe entre deux sections : la couleur suit currentColor
function Wave() {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className="block h-10 w-full md:h-14">
      <path d="M0 60V28C240 -8 480 -8 720 24s480 36 720 4v32z" fill="currentColor" />
    </svg>
  );
}

const pt = (i: number, n: number, r: number) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  return { x: 80 + r * Math.cos(a), y: 80 + r * Math.sin(a) };
};

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      {/* 1. Introduction : disque lumineux, profondeur, traits de vitesse */}
      <section className="relative isolate overflow-hidden pt-[104px] md:pt-36">
        <div aria-hidden="true" className="disc pointer-events-none absolute -z-10 aspect-square w-[150vw] max-w-[1050px] top-14 md:top-2">
          <div className="disc-ring" />
          <div className="absolute inset-[16%] rounded-full border border-white/15" />
          <div className="absolute inset-[30%] rounded-full border border-white/10" />
        </div>
        <div aria-hidden="true" className="beam beam-l -z-10" />
        <div aria-hidden="true" className="beam beam-r -z-10" />
        <div className="absolute inset-0 -z-10"><HeroBackground /></div>

        <div className={`${wrap} text-center`}>
          <p className="glass mx-auto inline-block !rounded-full px-3 py-1.5 text-xs sm:px-4 sm:text-[13px]">Le sport au service de la jeunesse gabonaise</p>

          <h1 className="display mx-auto mt-4 max-w-[17ch] text-[32px] leading-none sm:text-5xl md:mt-6 md:max-w-[21ch] md:text-6xl lg:text-[76px]">
            Le sport qui construit des hommes, des carrières et{" "}
            <span className="shimmer relative inline-block">un continent<Underline /></span>
          </h1>

          <p className="mx-auto mt-5 max-w-[34rem] text-base text-white/85 md:text-lg">
            Des clubs, des talents et des opportunités par le sport, depuis le Gabon.
          </p>

          <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <a href={waLink(WA_ENROL)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto" data-cta="hero_enrol">Inscrire mon enfant</a>
            <a href={waLink(WA_INFO)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full sm:w-auto" data-cta="hero_whatsapp">Écrire sur WhatsApp</a>
          </div>
          <p className="mt-3 text-[13px] text-white/75">Réponse sous 24 h ouvrées, plus rapide sur WhatsApp.</p>
        </div>

        {/* Trois cartes en verre avec mini-graphiques, estompées vers le bas pour inviter au défilement */}
        <div className={`${wrap} mt-10 grid items-end gap-4 pb-6 md:mt-16 md:grid-cols-[1fr_1.2fr_1fr]`} style={{ WebkitMaskImage: "linear-gradient(#000 78%, transparent)", maskImage: "linear-gradient(#000 78%, transparent)" }}>
          <Reveal>
            <Link href="/poles" data-tilt className="glass spot tilt block p-5">
              <div className="flex items-center gap-4">
                <svg viewBox="0 0 160 160" className="size-28 shrink-0" aria-hidden="true">
                  {[70, 48, 26].map((r) => <circle key={r} cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,.22)" />)}
                  {Array.from({ length: 8 }, (_, i) => { const p = pt(i, 8, 70); return <circle key={i} className="pop" style={{ "--pd": `${0.4 + i * 0.08}s` } as React.CSSProperties} cx={p.x} cy={p.y} r="7" fill={["#00873a", "#fcab0a", "#4f7bff"][i % 3]} />; })}
                  <circle cx="80" cy="80" r="12" fill="#fcab0a" />
                </svg>
                <div><h2 className="text-lg font-bold">Huit pôles</h2><p className="mt-1 text-sm text-white/80">Un écosystème complet autour du sport.</p></div>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <Link href="/weekend-cup" data-tilt className="glass spot tilt float block p-6 md:p-7" style={{ background: "linear-gradient(160deg, rgba(0,135,58,.35), rgba(255,255,255,.08))" }}>
              <div className="flex items-start justify-between gap-3">
                <div><span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">Événement</span><h2 className="mt-3 text-2xl font-bold">Weekend Cup 2026</h2></div>
                <p className="text-right"><span className="display bigcount text-5xl">3</span><span className="block text-xs text-white/80">week-ends</span></p>
              </div>
              <p className="mt-2 text-sm text-white/85">Football amateur, du 12 au 27 décembre. Catégories U7 à U15 et U16 à U23.</p>
              <svg viewBox="0 0 320 96" className="mt-3 w-full" aria-hidden="true">
                <defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stopColor="#00873a" /><stop offset=".5" stopColor="#fcab0a" /><stop offset="1" stopColor="#4f7bff" /></linearGradient></defs>
                <path d="M20 82 C 80 78, 100 50, 160 46 S 250 18, 300 10" fill="none" stroke="url(#g1)" strokeWidth="4" strokeLinecap="round" pathLength="1" className="draw" />
                <g className="pop"><circle cx="20" cy="82" r="6" fill="#fff" /><text x="18" y="70" fontSize="11" fill="#fff" fontWeight="700">12-13 déc.</text></g>
                <g className="pop"><circle cx="160" cy="46" r="6" fill="#fff" /><text x="130" y="34" fontSize="11" fill="#fff" fontWeight="700">19-20 déc.</text></g>
                <g className="pop"><circle cx="300" cy="10" r="6" fill="#fff" /><text x="236" y="32" fontSize="11" fill="#fff" fontWeight="700">26-27 déc.</text></g>
              </svg>
            </Link>
          </Reveal>
          <Reveal delay={160}>
            <Link href="/contact" data-tilt className="glass spot tilt block p-5">
              <h2 className="text-lg font-bold">Devenir partenaire</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {["Sponsors", "Institutions", "Partenaires techniques"].map((t) => (
                  <li key={t} className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-royal" aria-hidden="true"><svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></span>{t}</li>
                ))}
              </ul>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 2. Devise en défilement */}
      <section aria-label="Nos valeurs" className="overflow-hidden bg-navy/70 py-6">
        <div className="tricolor mb-6" />
        <ul className="marquee flex w-max list-none gap-12 whitespace-nowrap">
          {[...values, ...values, ...values, ...values].map((v, i) => (
            <li key={i} className={`display text-3xl sm:text-5xl ${i % 2 ? "outline" : "text-white/90"}`} aria-hidden={i >= values.length}>
              {v} <span className="ml-12 text-gold" aria-hidden="true">/</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Weekend Cup à la une */}
      <section className="sec-grad py-16 md:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center`}>
          <div>
            <Reveal>
              <Eyebrow n="01">À l'affiche</Eyebrow>
              <h2 className={h2}>Weekend Cup <span className="shimmer">2026</span></h2>
              <p className="mt-4 max-w-xl text-lg text-white/90">Le football amateur comme terrain de progression, de détection et d'opportunités. Trois week-ends, 30 équipes, deux catégories.</p>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {wc.weekends.map((w, i) => (
                <li key={w.n}><Reveal delay={i * 80} className="h-full"><div className={`h-full rounded-card p-4 ${w.cls}`}><p className="display text-4xl">{w.n}</p><p className="font-bold">{w.date}</p></div></Reveal></li>
              ))}
            </ul>
            <p className="mt-6 font-bold">{wc.place} · 9h00 à 15h00 · U7 à U15 et U16 à U23</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={wc.form} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto" data-cta="home_wc_form">S'inscrire en ligne</a>
              <Link href="/weekend-cup" className="btn btn-ghost w-full sm:w-auto">Tout savoir</Link>
            </div>
          </div>
          <Reveal mask>
            <div data-tilt className="tilt mx-auto max-w-sm">
              <Image src="/images/affiche-weekend-cup.webp" alt="Affiche de la Weekend Cup 2026 : un joueur de football et le trophée" width={800} height={998} sizes="(min-width:1024px) 400px, 90vw" loading="lazy" className="w-full rounded-card shadow-2xl ring-1 ring-white/20" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Mission */}
      <section className="bg-navy/60 py-16 md:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-center`}>
          <div>
            <Reveal><Eyebrow n="02">Mission</Eyebrow><h2 className={h2}>Le sport comme <span className="text-gold">école de la vie</span></h2></Reveal>
            <div className="mt-8 space-y-4">
              {[
                ["1", "Pour les enfants", "Utiliser le sport comme un outil pour développer la mentalité des enfants sur le long terme, afin qu'ils s'épanouissent et qu'ils construisent le continent."],
                ["2", "Pour les athlètes", "Ouvrir plus facilement aux athlètes les portes de l'autonomie financière en Afrique, en tirant parti des opportunités économiques du sport, sans passer forcément par le très haut niveau."],
                ["3", "Pour la société", "Exploiter le sport pour un développement durable et social."],
              ].map(([n, t, d], i) => (
                <Reveal key={n} delay={i * 80}>
                  <div className="spot flex gap-4 rounded-card bg-[#0a1741]/90 p-5 ring-1 ring-white/10">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cta font-bold text-navy" aria-hidden="true">{n}</span>
                    <div><h3 className="text-lg font-bold text-gold">{t}</h3><p className="mt-1 text-white/85">{d}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal mask>
            <figure className="overflow-hidden rounded-card ring-1 ring-white/15">
              <Image src="/images/photo-cours-taekwondo.jpg" alt="Photo réelle d'un cours de taekwondo : des enfants en dobok alignés face à leur entraîneur" width={780} height={1040} sizes="(min-width:1024px) 560px, 100vw" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="bg-[#0a1741] px-5 py-3 text-sm text-white/80">Sur le tatami : un cours de taekwondo Sporting 241</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 5. En chiffres */}
      <section className="sec-grad py-16 md:py-24">
        <div className={wrap}>
          <Reveal>
            <Eyebrow n="03">En chiffres</Eyebrow>
            <h2 className={h2}>Des débuts concrets, <span className="text-gold">une ambition claire</span></h2>
            <p className="mt-3 max-w-xl text-white/85">Uniquement des chiffres réels, qui évolueront à chaque nouvelle étape.</p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s, i) => (
              <li key={s.label}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="glass spot h-full p-5">
                    <p className="display bigcount text-6xl md:text-7xl"><Counter value={s.value} /></p>
                    <p className="mt-1 text-sm text-white/85">{s.label}</p>
                    {s.hint && <p className="mt-1 text-sm font-bold">{s.hint}</p>}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Huit pôles en bento */}
      <section className="bg-navy/60 py-16 md:py-24">
        <div className={wrap}>
          <Reveal>
            <Eyebrow n="04">Nos pôles</Eyebrow>
            <h2 className={h2}>Huit pôles, <span className="text-gold">un même projet</span></h2>
            <p className="mt-3 max-w-2xl text-white/85">Clubs, événements, éducation, média, commerce et solutions digitales : un écosystème complet autour du sport.</p>
          </Reveal>
          <ul className="mt-10 grid auto-rows-[minmax(190px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {poles.map((p, i) => {
              const img = poleImg[p.name];
              return (
                <li key={p.n} className={bentoSpan[i]}>
                  <Reveal delay={(i % 4) * 70} className="h-full">
                    <article className="glass spot relative flex h-full flex-col justify-between overflow-hidden p-5">
                      <span aria-hidden="true" className="display outline pointer-events-none absolute -right-2 -top-4 text-[110px] leading-none opacity-40">{p.n}</span>
                      <div className="relative flex items-center gap-3">
                        {img && <Image src={img.src} alt={img.alt} width={56} height={56} loading="lazy" className="size-14 rounded-full object-cover ring-2 ring-white/30" />}
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle[p.status]}`}>{p.status}</span>
                      </div>
                      <div className="relative mt-6">
                        <h3 className="text-xl font-bold">{p.name}</h3>
                        <p className="mt-1 text-white/85">{p.text}</p>
                        {i === 0 && <p className="mt-3 hidden text-sm text-white/75 lg:block">{p.detail}</p>}
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <div className="mt-8"><Link href="/poles" className="btn btn-ghost">Voir le détail des pôles</Link></div>
        </div>
      </section>

      <div className="-mb-px text-mist" aria-hidden="true"><Wave /></div>

      {/* 7. Parcours : section claire, la ligne se remplit au défilement */}
      <section className="on-light bg-mist py-16 text-navy md:py-24">
        <div className={wrap}>
          <Reveal>
            <Eyebrow n="05" light>Parcours</Eyebrow>
            <h2 className={`${h2} text-royal`}>Pas à pas, sur le terrain</h2>
            <p className="mt-3 text-navy/80">Chaque étape est réelle. Les prochaines sont annoncées clairement.</p>
          </Reveal>
          <ol className="relative mt-10 max-w-2xl pl-8">
            <span className="tl-track" aria-hidden="true"><span className="tl-line" /></span>
            {journey.map((j, i) => (
              <li key={j.title} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[47px] grid size-8 place-items-center rounded-full bg-cta font-bold text-navy ring-4 ring-mist" aria-hidden="true">{i + 1}</span>
                <Reveal>
                  <p className="text-sm font-bold text-royal">{j.date}</p>
                  <h3 className="text-xl font-bold">{j.title}</h3>
                  <p className="mt-1 text-navy/80">{j.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="-mt-px rotate-180 text-mist" aria-hidden="true"><Wave /></div>

      {/* 8. Club à la une */}
      <section className="sec-grad py-16 md:py-24">
        <div className={wrap}>
          <Reveal>
            <Eyebrow n="06">Club à la une</Eyebrow>
            <div className="flex items-center gap-4">
              <Image src="/images/logo-big-man-tkd.jpg" alt="Logo Big Man TKD, emblème du phénix" width={72} height={72} loading="lazy" className="size-16 rounded-full bg-white" />
              <p className="text-sm font-bold text-gold">Un club Sporting 241 · Discipline. Focus. Action.</p>
            </div>
            <h2 className={`${h2} mt-4`}>Big Man TKD</h2>
            <p className="mt-3 max-w-xl text-white/90">Le taekwondo à Nzeng Ayong, pour les enfants et les adultes. Notre premier club est ouvert.</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
              {[`Enfants : ${bigMan.kids.reg}`, bigMan.kids.places, `Adultes : ${bigMan.adults.monthly}`, bigMan.adults.hours, bigMan.adults.welcome].map((t) => (
                <li key={t} className="glass !rounded-full px-4 py-2">{t}</li>
              ))}
            </ul>
            <p className="mt-4 text-white/85">{bigMan.address}</p>
          </Reveal>

          <div className="rail -mx-5 mt-10 flex gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0" tabIndex={0} role="group" aria-label="Affiches du club">
            {posters.map((p) => (
              <div key={p.src} data-tilt className="tilt shrink-0">
                <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width:1024px) 300px, 70vw" loading="lazy" className="h-[420px] w-auto rounded-card ring-1 ring-white/15" />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(WA_ENROL)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto" data-cta="club_enrol">Inscrire mon enfant</a>
            <Link href="/clubs" className="btn btn-ghost w-full sm:w-auto">Découvrir le club</Link>
          </div>
        </div>
      </section>

      {/* 9. Galerie avec visionneuse */}
      <section className="bg-navy/60 py-16 md:py-24">
        <div className={wrap}>
          <Reveal>
            <Eyebrow n="07">Galerie</Eyebrow>
            <h2 className={h2}>Affiches et <span className="text-gold">moments forts</span></h2>
            <p className="mt-3 max-w-xl text-white/85">Touchez une image pour l'agrandir.</p>
          </Reveal>
          <div className="mt-8"><Gallery items={gallery} /></div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="sec-grad py-16 md:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr]`}>
          <Reveal>
            <Eyebrow n="08">FAQ</Eyebrow>
            <h2 className={h2}>Vos <span className="text-gold">questions</span></h2>
            <p className="mt-3 text-white/85">Une autre question ? Écrivez-nous, nous répondons sous 24 h ouvrées.</p>
            <Link href="/contact" className="btn btn-ghost mt-6">Nous contacter</Link>
          </Reveal>
          <Reveal><Accordion items={faq} /></Reveal>
        </div>
      </section>

      {/* 11. Appel final : un seul bandeau jaune */}
      <section className="bg-cta py-14 text-navy">
        <div className={`${wrap} flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left`}>
          <div>
            <h2 className="display text-3xl leading-tight sm:text-4xl">Parlons de votre projet</h2>
            <p className="mt-2 font-bold">Parents, écoles, sponsors, institutions ou athlètes : construisons ensemble le sport de demain.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/contact" className="btn w-full bg-navy text-white sm:w-auto" data-cta="final_contact">Nous contacter</Link>
            <a href={waLink(WA_PARTNER)} target="_blank" rel="noopener noreferrer" className="btn w-full border-2 border-navy sm:w-auto">Devenir partenaire</a>
          </div>
        </div>
      </section>
    </>
  );
}
