import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { Glass } from "@/types/glass";
import { cn } from "@/utils/cn";

interface GlassCardProps {
  glass: Glass;
  /** Se conecta al modal de solicitud en la Fase 3. */
  onRequest?: (glass: Glass) => void;
}

export function GlassCard({ glass, onRequest }: GlassCardProps) {
  const available = glass.estado === "Disponible";
  const { ancho, puente, varilla } = glass.medidas;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy-50">
        <Image
          src={glass.imagen}
          alt={`Marco ${glass.nombre}, código ${glass.codigo}`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
          unoptimized={glass.imagen.endsWith(".svg")}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={cn(
            "absolute top-3 left-3 rounded-full px-3 py-1 text-sm font-bold shadow-sm",
            available ? "bg-emerald-brand-100 text-emerald-brand-700" : "bg-warn-bg text-warn-ink",
          )}
        >
          {glass.estado}
        </span>
        <span className="absolute top-3 right-3 rounded-md bg-navy-900 px-2.5 py-1 font-mono text-sm font-semibold tracking-wider text-white">
          {glass.codigo}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold tracking-wide text-emerald-brand-700 uppercase">
          {glass.categoria}
        </p>
        <h3 className="mt-1 text-xl font-semibold">{glass.nombre}</h3>
        <p className="mt-2 text-base text-ink-soft">{glass.descripcion}</p>

        <dl className="mt-4 grid grid-cols-3 divide-x divide-line rounded-lg bg-canvas py-2.5 text-center">
          {[
            ["Ancho", ancho],
            ["Puente", puente],
            ["Varilla", varilla],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-semibold tracking-wide text-ink-soft uppercase">{label}</dt>
              <dd className="font-mono text-base font-semibold text-navy-900">{value} mm</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          disabled={!available}
          onClick={() => onRequest?.(glass)}
          aria-label={
            available
              ? `Solicitar el marco ${glass.codigo}, ${glass.nombre}`
              : `Marco ${glass.codigo} reservado, no disponible por ahora`
          }
          className={cn(
            "mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 text-base font-semibold transition-colors",
            available
              ? "bg-emerald-brand-700 text-white hover:bg-emerald-brand-600"
              : "cursor-not-allowed bg-navy-50 text-ink-soft",
          )}
        >
          <MessageCircle aria-hidden className="size-5" />
          {available ? "Solicitar este marco" : "Reservado por ahora"}
        </button>
      </div>
    </article>
  );
}
