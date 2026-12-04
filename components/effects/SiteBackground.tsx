import Image from "next/image";

// Fond fixe global, derrière tout le contenu : aurores qui dérivent, logo en rotation lente avec halo qui pulse.
// Animations CSS (transform/opacity), supprimées si "réduire les animations" est actif.
export function SiteBackground() {
  return (
    <div className="bg-fixed-layer" aria-hidden="true">
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />
      <div className="logo-wrap">
        <div className="logo-halo" />
        <Image src="/images/logo-disc.webp" alt="" width={640} height={640} sizes="(min-width:900px) 700px, 92vw" className="logo-spin" />
      </div>
    </div>
  );
}
