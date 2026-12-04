export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Données statiques du site uniquement ; "<" échappé pour éviter toute sortie de balise
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
