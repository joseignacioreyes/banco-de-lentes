"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Glasses, Heart, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Navbar() {
  const [open, setOpen] = useState(false);

  // Cerrar el menú móvil con la tecla Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-20"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 text-navy-900"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-10 place-items-center rounded-lg bg-navy-900 text-white">
            <Glasses aria-hidden className="size-6" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">{siteConfig.name}</span>
        </Link>

        {/* Escritorio */}
        <ul className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-medium text-ink-soft transition-colors hover:text-navy-900"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <ButtonLink href="/#donar">
              <Heart aria-hidden className="size-5" /> Donar marcos
            </ButtonLink>
          </li>
        </ul>

        {/* Móvil */}
        <button
          type="button"
          className="grid size-12 place-items-center rounded-lg text-navy-900 hover:bg-navy-50 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden className="size-7" /> : <Menu aria-hidden className="size-7" />}
        </button>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-line bg-surface lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-lg px-3 text-lg font-medium text-navy-900 hover:bg-navy-50"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <ButtonLink href="/#donar" className="w-full" onClick={() => setOpen(false)}>
                <Heart aria-hidden className="size-5" /> Donar marcos
              </ButtonLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
