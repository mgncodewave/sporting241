import { Legal } from "@/components/sections/Legal";
import { contact } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Politique de confidentialité | Sporting 241", "Quelles données Sporting 241 collecte, pourquoi, combien de temps, et comment exercer vos droits d'accès, de rectification et de suppression.", "/confidentialite");

export default function Page() {
  return (
    <Legal title="Politique de confidentialité">
      <p>Version provisoire, à valider par la direction avant la mise en ligne.</p>
      <h2>Données collectées</h2>
      <p>Via le formulaire de contact : nom, téléphone ou e-mail, profil et message. Nous ne collectons rien d'autre sans votre action.</p>
      <h2>Pourquoi</h2>
      <p>Uniquement pour répondre à votre demande (inscription, information, partenariat).</p>
      <h2>Mesure d'audience</h2>
      <p>Le site peut mesurer son audience avec Google Analytics, de façon anonymisée. La mesure ne démarre qu'après votre acceptation sur la bannière ; le refus est aussi simple que l'acceptation et votre choix est mémorisé sur votre appareil. Sont suivis : clics sur WhatsApp, appel et boutons d'action, ouverture d'une question de la FAQ, envoi du formulaire.</p>
      <h2>Durée de conservation</h2>
      <p>[À COMPLÉTER : durée, par exemple 12 mois après le dernier échange.]</p>
      <h2>Vos droits</h2>
      <p>Vous pouvez demander l'accès, la rectification ou la suppression de vos données en écrivant à <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
      <h2>Responsable du traitement</h2>
      <p>Sporting 241 SARL, [À COMPLÉTER : adresse et numéro d'immatriculation].</p>
    </Legal>
  );
}
