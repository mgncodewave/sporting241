import { Eyebrow } from "@/components/ui/Decor";

// Contenu juridique : lisibilité d'abord, sur une carte claire, sous un en-tête de marque.
export function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-10 pt-32 md:pt-40">
        <div aria-hidden="true" className="disc pointer-events-none absolute -z-10 top-16 aspect-square w-[110vw] max-w-[640px] !left-[80%]"><div className="disc-ring" /></div>
        <div className="mx-auto max-w-[720px] px-5">
          <Eyebrow>Informations légales</Eyebrow>
          <h1 className="display text-3xl sm:text-5xl">{title}</h1>
          <span className="tricolor mt-5 block w-24" aria-hidden="true" />
        </div>
      </section>
      <section className="pb-20">
        <article className="on-light mx-auto max-w-[720px] rounded-card bg-white p-6 text-navy shadow-2xl md:p-10">
          <div className="space-y-4 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-royal">{children}</div>
        </article>
      </section>
    </>
  );
}
