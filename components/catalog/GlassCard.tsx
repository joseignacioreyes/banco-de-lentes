import Image from "next/image";
import type { Glass } from "@/types/glass";
import { colorBackground } from "@/utils/glass";
import { ShapeIcon } from "./ShapeIcon";

interface GlassCardProps {
  glass: Glass;
  onRequest: (glass: Glass) => void;
}

const row = "flex min-h-11 items-center justify-between border-b border-gray-200 py-2";

export function GlassCard({ glass, onRequest }: GlassCardProps) {
  const available = glass.estado === "Disponible";

  return (
    <article className="flex h-full flex-col">
      <div className="flex justify-center">
        <span className="rounded-md bg-[#1F1A17] px-3.5 py-1.5 text-sm font-semibold tracking-wider text-white uppercase">
          {glass.codigo}
        </span>
      </div>

      <div className="relative mt-3 aspect-[16/9] w-full bg-white">
        <Image
          src={glass.imagen}
          alt={`Marco ${glass.codigo}, color ${glass.color.nombre}`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
          unoptimized={/\.svg$|^blob:|^data:/.test(glass.imagen)}
          className="object-contain"
        />
      </div>

      <dl className="mt-3 border-t border-gray-200 text-sm text-gray-700">
        <div className={row}>
          <dt>Modelo</dt>
          <dd className="m-0">
            <ShapeIcon shape={glass.forma} />
          </dd>
        </div>
        <div className={row}>
          <dt>Tamaño</dt>
          <dd className="m-0 font-semibold text-gray-900 tabular-nums">{glass.tamano}</dd>
        </div>
        <div className={row}>
          <dt>Colores</dt>
          <dd className="m-0">
            <span
              role="img"
              aria-label={glass.color.nombre}
              title={glass.color.nombre}
              className="block size-[18px] rounded-full border border-gray-800"
              style={{ background: colorBackground(glass.color) }}
            />
          </dd>
        </div>
      </dl>

      <button
        type="button"
        disabled={!available}
        onClick={() => onRequest(glass)}
        aria-label={
          available
            ? `Solicitar el marco ${glass.codigo}`
            : `Marco ${glass.codigo} reservado, no disponible por ahora`
        }
        className="mt-5 min-h-12 w-full rounded-md bg-[#1F1A17] px-4 text-base font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-600"
      >
        {available ? "Solicitar este marco" : "Reservado por ahora"}
      </button>
    </article>
  );
}
