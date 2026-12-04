// Éléments décoratifs partagés par toutes les pages : surtitre numéroté et séparateur courbe.
export function Eyebrow({ n, children, light = false }: { n?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] ${light ? "text-royal" : "text-gold"}`}>
      <span className="tricolor w-10" aria-hidden="true" />
      {n ? `${n} / ` : ""}{children}
    </p>
  );
}

// La couleur suit currentColor ; rotate-180 pour la sortie de section
export function Wave({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`${flip ? "-mt-px rotate-180" : "-mb-px"} text-mist`} aria-hidden="true">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-10 w-full md:h-14">
        <path d="M0 60V28C240 -8 480 -8 720 24s480 36 720 4v32z" fill="currentColor" />
      </svg>
    </div>
  );
}
