"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { contact, waLink, WA_INFO } from "@/content/site";

// Barre fixe mobile : apparaît après le bloc d'introduction (F-11), masquée dès md.
export function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.85);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const item = "flex min-h-14 flex-1 items-center justify-center text-sm font-bold";
  return (
    <div
      aria-label="Actions rapides"
      className={`fixed inset-x-0 bottom-0 z-40 flex border-t border-white/15 bg-navy/95 pb-[env(safe-area-inset-bottom)] backdrop-blur transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      inert={!show}
    >
      <a href={`tel:+${contact.phoneIntl}`} className={item} data-cta="phone_click">Appeler</a>
      <a href={waLink(WA_INFO)} target="_blank" rel="noopener noreferrer" className={`${item} bg-brand-green`} data-cta="whatsapp_click">WhatsApp</a>
      <Link href="/contact" className={`${item} bg-cta text-navy`}>Contact</Link>
    </div>
  );
}
