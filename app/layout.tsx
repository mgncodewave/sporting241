import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { SiteBackground } from "@/components/effects/SiteBackground";
import { PointerFx } from "@/components/effects/PointerFx";
import { Consent } from "@/components/layout/Consent";
import { JsonLd } from "@/components/ui/JsonLd";
import { contact, SITE_URL } from "@/content/site";
import "./globals.css";

// Seulement 400 et 700 (+ 700 italique pour les titres), sous-ensemble latin
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sporting 241 | Le sport au service de la jeunesse gabonaise",
  description: "Clubs, événements et opportunités par le sport à Libreville. Inscrivez votre enfant au taekwondo ou devenez partenaire.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "fr_GA", siteName: "Sporting 241" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000c30", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body>
        <a href="#contenu" className="fixed left-3 top-3 z-[60] -translate-y-20 rounded-full bg-cta px-5 py-3 font-bold text-navy focus:translate-y-0">
          Aller au contenu
        </a>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: "Sporting 241", url: SITE_URL, logo: `${SITE_URL}/icon-512.png`, email: contact.email, telephone: contact.phoneDisplay, areaServed: "Gabon", address: { "@type": "PostalAddress", addressLocality: "Libreville", addressCountry: "GA" } }} />
        <SiteBackground />
        <PointerFx />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <MobileBar />
        <Consent />
      </body>
    </html>
  );
}
