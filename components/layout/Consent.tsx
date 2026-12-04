"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID; // ex. G-XXXXXXXXXX ; absent = aucune mesure, bannière masquée
const KEY = "s241-consent";

type Gtag = (...a: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

function startAnalytics() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer!.push(arguments); } as Gtag;
  window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

function track(name: string, params: Record<string, string> = {}) {
  window.gtag?.("event", name, params);
}

// Bannière de consentement : refuser est aussi simple qu'accepter. Rien n'est chargé avant l'accord.
export function Consent() {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const v = localStorage.getItem(KEY);
    if (v === "granted") startAnalytics();
    else if (v === null) setAsk(true);
  }, []);

  // Événements : WhatsApp, appel, boutons d'action, ouverture de FAQ, page de remerciement
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const a = t.closest<HTMLAnchorElement>("a[href]");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page: location.pathname });
      else if (href.startsWith("tel:")) track("phone_click", { page: location.pathname });
      const cta = t.closest<HTMLElement>("[data-cta]");
      if (cta) track("cta_click", { cta: cta.dataset.cta ?? "" });
      const b = t.closest<HTMLButtonElement>("button[aria-expanded='false'][aria-controls]");
      if (b) track("faq_open", { question: (b.textContent ?? "").slice(0, 80) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (GA_ID && location.pathname === "/merci") track("generate_lead", { method: "formulaire" });
  }, []);

  const choose = useCallback((v: "granted" | "denied") => {
    localStorage.setItem(KEY, v);
    setAsk(false);
    if (v === "granted") startAnalytics();
  }, []);

  if (!ask) return null;
  return (
    <div role="dialog" aria-label="Mesure d'audience" className="fixed inset-x-3 bottom-20 z-[70] mx-auto max-w-xl rounded-card border border-white/20 bg-[#0a1741] p-5 shadow-2xl md:bottom-6">
      <p className="text-sm text-white/90">
        Nous mesurons l'audience du site de façon anonyme pour l'améliorer. Rien n'est enregistré sans votre accord.{" "}
        <Link href="/confidentialite" className="underline">En savoir plus</Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => choose("denied")} className="btn btn-ghost !min-h-12">Refuser</button>
        <button type="button" onClick={() => choose("granted")} className="btn btn-ghost !min-h-12">Accepter</button>
      </div>
    </div>
  );
}
