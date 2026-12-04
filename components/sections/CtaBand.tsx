import Link from "next/link";
import { waLink } from "@/content/site";
import { wrap } from "@/components/ui/styles";

export function CtaBand({ title = "Parlons de votre projet", text, wa, waText }: { title?: string; text: string; wa: string; waText: string }) {
  return (
    <section className="bg-cta py-12 text-navy">
      <div className={`${wrap} flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left`}>
        <div>
          <h2 className="display text-3xl leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-2 font-bold">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={waLink(wa)} target="_blank" rel="noopener noreferrer" className="btn w-full bg-navy text-white sm:w-auto">{waText}</a>
          <Link href="/contact" className="btn w-full border-2 border-navy sm:w-auto">Nous contacter</Link>
        </div>
      </div>
    </section>
  );
}
