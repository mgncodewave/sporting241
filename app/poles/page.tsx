import { PageHero } from "@/components/sections/PageHero";
import { PolesGrid } from "@/components/sections/PolesGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { wrap } from "@/components/ui/styles";
import { WA_PARTNER } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Les huit pôles de Sporting 241 | Sport et développement", "Gestion de clubs, événementiel, éducation, média, commerce et solutions digitales : découvrez les huit pôles de Sporting 241 et leur statut.", "/poles");

export default function Page() {
  return (
    <>
      <PageHero path="/poles" crumb="Pôles" title="Huit pôles, un même" accent="projet" chips={["En activité", "En développement", "En préparation", "À venir"]} intro="Clubs, événements, éducation, média, commerce et solutions digitales : un écosystème complet autour du sport." />
      <section className="bg-navy/60 py-14 md:py-20"><div className={wrap}><PolesGrid /></div></section>
      <CtaBand text="Sponsors, institutions, partenaires techniques : construisons ensemble." wa={WA_PARTNER} waText="Proposer un partenariat" />
    </>
  );
}
