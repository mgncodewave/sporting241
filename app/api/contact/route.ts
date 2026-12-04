import { NextResponse } from "next/server";
import { contactSchema, profileLabels } from "@/lib/validation";

export const runtime = "nodejs";

// Limitation de débit en mémoire : 5 demandes par IP et par heure.
// shortcut: compteur par instance serverless, à remplacer par Upstash/KV avant la mise en ligne.
const hits = new Map<string, { n: number; t: number }>();
const WINDOW = 60 * 60 * 1000;
const MAX = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > WINDOW) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > MAX;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ error: "Requête refusée." }, { status: 403 });
  }
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return NextResponse.json({ error: "Trop de demandes. Réessayez plus tard ou écrivez-nous sur WhatsApp." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0] ?? "form")] ??= i.message;
    return NextResponse.json({ error: "Formulaire incomplet.", fields }, { status: 400 });
  }
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true }); // robot : on fait semblant

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Envoi indisponible. Écrivez-nous sur WhatsApp." }, { status: 503 });
    }
    // Développement uniquement : journal minimal, sans le contenu du message
    console.info("[contact] reçu (e-mail non configuré)", { profile: d.profile });
    return NextResponse.json({ ok: true });
  }

  const html = `<p><b>Nom :</b> ${esc(d.name)}</p><p><b>Téléphone :</b> ${esc(d.phone)}</p><p><b>E-mail :</b> ${esc(d.email)}</p><p><b>Profil :</b> ${profileLabels[d.profile]}</p><p>${esc(d.message).replace(/\n/g, "<br>")}</p>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "Sporting 241 <onboarding@resend.dev>", to: [to], subject: `Nouveau message (${profileLabels[d.profile]})`, html }),
  });
  if (!res.ok) {
    console.error("[contact] échec Resend", res.status);
    return NextResponse.json({ error: "Envoi impossible pour le moment. Écrivez-nous sur WhatsApp." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
