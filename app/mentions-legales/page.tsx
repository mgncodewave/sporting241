import { Legal } from "@/components/sections/Legal";
import { contact } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Mentions légales | Sporting 241", "Identité de l'éditeur du site, directeur de la publication et hébergeur du site officiel de Sporting 241, entreprise gabonaise.", "/mentions-legales");

export default function Page() {
  return (
    <Legal title="Mentions légales">
      <p>Version provisoire, à compléter par le gérant avant la mise en ligne.</p>
      <h2>Éditeur</h2>
      <p>Sporting 241 SARL (en cours de formalisation), Libreville, Gabon.<br />Adresse : [À COMPLÉTER]<br />Numéro d'immatriculation : [À COMPLÉTER]<br />Directeur de la publication : [À COMPLÉTER]</p>
      <h2>Contact</h2>
      <p>{contact.email}<br />{contact.phoneDisplay}</p>
      <h2>Hébergeur</h2>
      <p>Vercel Inc. [À COMPLÉTER : adresse]</p>
    </Legal>
  );
}
