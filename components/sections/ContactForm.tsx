"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { contactSchema, profileLabels, profiles } from "@/lib/validation";
import { waLink } from "@/content/site";

type Errors = Partial<Record<string, string>>;
const field = "mt-1 block min-h-12 w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-white placeholder:text-white/60";

export function ContactForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [draft, setDraft] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      name: fd.get("name"), phone: fd.get("phone") ?? "", email: fd.get("email") ?? "",
      profile: fd.get("profile"), message: fd.get("message"), consent: fd.get("consent") === "on", website: fd.get("website") ?? "",
    };
    setDraft(String(raw.message ?? ""));
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending"); // retour immédiat
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(j.error ?? "Erreur");
      }
      router.push("/merci?source=contact");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur");
      setStatus("error");
    }
  }

  const err = (k: string) => (errors[k] ? <p id={`e-${k}`} className="mt-1 text-sm font-bold text-cta" role="alert">{errors[k]}</p> : null);
  const a11y = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={status === "sending"}>
      <div>
        <label htmlFor="f-name" className="font-bold">Nom</label>
        <input id="f-name" name="name" autoComplete="name" required className={field} {...a11y("name")} />
        {err("name")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-phone" className="font-bold">Téléphone</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+241 …" className={field} {...a11y("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="f-email" className="font-bold">E-mail <span className="font-normal text-white/70">(ou téléphone)</span></label>
          <input id="f-email" name="email" type="email" autoComplete="email" className={field} {...a11y("email")} />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="f-profile" className="font-bold">Vous êtes</label>
        <select id="f-profile" name="profile" defaultValue="" className={`${field} [&>option]:text-navy`} {...a11y("profile")}>
          <option value="" disabled>Choisir…</option>
          {profiles.map((p) => <option key={p} value={p}>{profileLabels[p]}</option>)}
        </select>
        {err("profile")}
      </div>
      <div>
        <label htmlFor="f-message" className="font-bold">Message</label>
        <textarea id="f-message" name="message" rows={5} maxLength={1000} className={field} {...a11y("message")} />
        {err("message")}
      </div>
      {/* Champ piège : invisible pour les humains */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>Ne pas remplir <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-1 size-6 accent-[#ffc72c]" {...a11y("consent")} id="f-consent" />
          <span className="text-sm">J'accepte que mes informations soient utilisées pour me répondre. <a href="/confidentialite" className="underline">Politique de confidentialité</a></span>
        </label>
        {err("consent")}
      </div>
      <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-70">
        {status === "sending" ? "Envoi en cours…" : "Envoyer mon message"}
      </button>
      <p className="text-center text-sm text-white/80">Réponse sous 24 h ouvrées, plus rapide sur WhatsApp.</p>
      {status === "error" && (
        <div role="alert" className="glass p-4">
          <p className="font-bold">{serverError || "Envoi impossible."}</p>
          <a href={waLink(draft ? `Bonjour, ${draft}` : "Bonjour, je souhaite vous contacter.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-3 w-full">Écrire sur WhatsApp avec mon texte</a>
        </div>
      )}
    </form>
  );
}
