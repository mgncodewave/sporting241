import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/content/site";
import { wrap } from "@/components/ui/styles";
import { HeroBackground } from "@/components/effects/HeroBackground";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  title: string;
  intro?: string;
  path: string;
  crumb: string;
  accent?: string; // mot mis en valeur (or, brillance) à la fin du titre
  image?: { src: string; w: number; h: number; alt: string };
  chips?: string[];
};

// En-tête commun : disque lumineux, traits tricolores, particules, filigrane, image révélée par masque.
export function PageHero({ title, intro, path, crumb, accent, image, chips }: Props) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: crumb, item: `${SITE_URL}${path}` },
    ],
  };
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <div aria-hidden="true" className="disc pointer-events-none absolute -z-10 aspect-square w-[120vw] max-w-[760px] top-24 !left-[78%] md:top-10 md:!left-[80%]">
        <div className="disc-ring" />
        <div className="absolute inset-[18%] rounded-full border border-white/15" />
      </div>
      <div aria-hidden="true" className="beam beam-l -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10"><HeroBackground /></div>
      <span aria-hidden="true" className="display outline pointer-events-none absolute -bottom-6 left-3 -z-10 select-none whitespace-nowrap text-[22vw] leading-none opacity-[0.14] md:text-[14vw]">{crumb}</span>

      <div className={`${wrap} grid items-center gap-10 ${image ? "lg:grid-cols-[1.2fr_0.8fr]" : ""}`}>
        <div>
          <nav aria-label="Fil d'Ariane" className="text-sm text-white/80">
            <Link href="/" className="underline-offset-4 hover:underline">Accueil</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="font-bold text-white">{crumb}</span>
          </nav>
          <h1 className="display mt-4 max-w-3xl text-[34px] leading-[1.05] sm:text-5xl lg:text-6xl">
            {title}{accent && <> <span className="shimmer">{accent}</span></>}
          </h1>
          <span className="tricolor mt-5 block w-24" aria-hidden="true" />
          {intro && <p className="mt-5 max-w-2xl text-base text-white/90 md:text-lg">{intro}</p>}
          {chips && <ul className="mt-5 flex flex-wrap gap-2 text-sm font-bold">{chips.map((c) => <li key={c} className="glass !rounded-full px-4 py-1.5">{c}</li>)}</ul>}
        </div>
        {image && (
          <Reveal mask>
            <div data-tilt className="tilt mx-auto max-w-[17rem] lg:max-w-xs">
              <Image src={image.src} alt={image.alt} width={image.w} height={image.h} priority sizes="(min-width:1024px) 320px, 70vw" className="w-full rounded-card shadow-2xl ring-1 ring-white/25" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
