import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { wrap } from "@/components/ui/styles";
import { bigMan, contact, waLink, WA_INFO } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact et inscriptions | Sporting 241 à Libreville", "Écrivez-nous par formulaire, WhatsApp ou téléphone pour inscrire votre enfant ou proposer un partenariat. Réponse sous 24 h ouvrées.", "/contact");

export default function Page() {
  return (
    <>
      <PageHero path="/contact" crumb="Contact" title="Parlons de votre" accent="projet" intro="Inscription, question ou partenariat : choisissez le moyen le plus simple. Réponse sous 24 h ouvrées, plus rapide sur WhatsApp." />
      <section className="bg-navy/60 py-14 md:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.3fr_1fr]`}>
          <ContactForm />
          <aside className="space-y-4" aria-label="Autres moyens de contact">
            <a href={waLink(WA_INFO)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">Écrire sur WhatsApp</a>
            <div className="glass space-y-3 p-5">
              <p><span className="block text-sm text-white/70">Téléphone</span><a className="font-bold" href={`tel:+${contact.phoneIntl}`}>{contact.phoneDisplay}</a></p>
              <p><span className="block text-sm text-white/70">E-mail</span><a className="break-all font-bold" href={`mailto:${contact.email}`}>{contact.email}</a></p>
              <p><span className="block text-sm text-white/70">Lieu</span><span className="font-bold">{contact.city}</span></p>
            </div>
            <div className="glass space-y-3 p-5">
              <h2 className="font-bold text-gold">Big Man TKD</h2>
              <p><span className="block text-sm text-white/70">Adresse</span><span className="font-bold">{bigMan.address}</span></p>
              <p><span className="block text-sm text-white/70">Cours adultes</span><span className="font-bold">{bigMan.adults.hours}</span></p>
            </div>
            <p className="px-1 text-sm text-white/80">Nos comptes officiels sur les réseaux sociaux seront bientôt en ligne. Vos données servent uniquement à vous répondre.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
