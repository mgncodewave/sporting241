"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const link = (href: string) =>
    `relative py-2 text-[15px] font-bold text-white/90 transition-colors hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 ${pathname === href ? "after:scale-x-100 text-white" : ""}`;

  return (
    <header ref={root} className="fixed inset-x-0 top-3 z-50 px-3 sm:px-5">
      <div className="glass mx-auto flex max-w-[1200px] items-center justify-between !rounded-full !bg-navy/80 py-2 pl-2 pr-3 sm:pr-3">
        <Link href="/" aria-label="Sporting 241, accueil" className="flex items-center gap-3 rounded-full">
          <Image src="/images/logo-sporting241.jpg" alt="Sporting 241" width={48} height={48} priority className="size-12 rounded-full" />
          <span className="display hidden text-lg sm:block">Sporting 241</span>
        </Link>

        <nav aria-label="Menu principal" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined} className={link(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden md:block">
            <Link href="/contact" className="btn btn-primary !min-h-11 !px-5 text-sm">Nous contacter</Link>
          </span>
          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="icon-swap relative size-12 rounded-full md:hidden"
          >
            <svg viewBox="0 0 24 24" className="m-auto size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" data-on={!open}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            <svg viewBox="0 0 24 24" className="m-auto size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" data-on={open}><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="glass mx-auto mt-2 max-w-[1200px] !bg-navy/95 p-4 md:hidden"
        style={{ background: "rgba(10,23,65,0.92)" }}
      >
        <nav aria-label="Menu mobile" className="flex flex-col">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined} className="flex min-h-12 items-center border-b border-white/10 text-lg font-bold">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn btn-primary mt-4 w-full">Nous contacter</Link>
      </div>
    </header>
  );
}
