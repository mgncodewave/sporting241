import Image from "next/image";
import Link from "next/link";
import { contact, nav, poles, values, waLink, WA_INFO } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy/85 pb-24 pt-14 md:pb-10">
      <span aria-hidden="true" className="display outline pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[19vw] leading-none opacity-[0.12]">Sporting 241</span>
      <div className="tricolor mb-12" />
      <div className="relative mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 md:grid-cols-[1.1fr_0.7fr_1fr_1.4fr] lg:px-10">
        <div className="md:col-span-1">
          <Image src="/images/logo-sporting241.jpg" alt="Sporting 241" width={80} height={80} loading="lazy" className="size-20 rounded-full" />
          <p className="mt-4 text-white/80">Entreprise gabonaise de développement par le sport. Clubs, talents et opportunités, depuis le Gabon.</p>
          <p className="mt-3 text-sm font-bold text-gold">{values.join(" · ")}</p>
          <p className="mt-3 text-sm text-white/75">Nos comptes officiels seront bientôt en ligne.</p>
        </div>
        <nav aria-label="Pied de page, le site">
          <h2 className="font-bold">Le site</h2>
          <ul className="mt-3 space-y-1 text-white/80">
            {[...nav, { href: "/equipe", label: "Équipe" }, { href: "/realisations", label: "Réalisations" }, { href: "/contact", label: "Contact" }].map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-block min-h-11 py-2 hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-bold">Nos pôles</h2>
          <ul className="mt-3 space-y-1 text-sm text-white/80">
            {poles.map((p) => <li key={p.n} className="py-1">{p.name}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-bold">Contact</h2>
          <ul className="mt-3 space-y-1 text-white/80">
            <li>{contact.city}</li>
            <li><a className="inline-block min-h-11 py-2 hover:text-white" href={`tel:+${contact.phoneIntl}`}>{contact.phoneDisplay}</a></li>
            <li><a className="inline-block min-h-11 py-2 text-[15px] hover:text-white" href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a className="btn btn-ghost mt-2 !min-h-11 text-sm" href={waLink(WA_INFO)} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="relative mx-auto mt-12 flex max-w-[1200px] flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 pt-6 text-xs text-white/70 sm:px-8 lg:px-10">
        <p>© 2026 Sporting 241 SARL. Tous droits réservés.</p>
        <p className="flex gap-4">
          <Link href="/mentions-legales" className="py-2 hover:text-white">Mentions légales</Link>
          <Link href="/confidentialite" className="py-2 hover:text-white">Confidentialité</Link>
        </p>
      </div>
    </footer>
  );
}
