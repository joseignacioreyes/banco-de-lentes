import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GlassGenerator } from "@/components/admin/GlassGenerator";

export const metadata: Metadata = {
  title: "Administración",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-medium text-navy-700 hover:text-navy-900">
        <ArrowLeft aria-hidden className="size-5" /> Volver al sitio
      </Link>
      <p className="mt-4 text-sm font-semibold tracking-widest text-emerald-brand-700 uppercase">Administración</p>
      <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Generador de fichas de marcos</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">
        Llena los datos del marco nuevo, revisa cómo se verá en el catálogo y copia la ficha para pegarla en el inventario.
        No necesitas saber programar.
      </p>
      <div className="mt-10">
        <GlassGenerator />
      </div>
    </main>
  );
}
