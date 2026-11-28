"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import type { Glass } from "@/types/glass";
import { colorBackground } from "@/utils/glass";
import { buildRequestMessage, buildWhatsAppUrl } from "@/utils/whatsapp";

interface RequestModalProps {
  glass: Glass;
  onClose: () => void;
}

const field =
  "mt-1.5 min-h-12 w-full rounded-lg border-2 border-line bg-white px-3.5 text-base text-ink placeholder:text-ink-soft/80 hover:border-navy-600 focus:border-emerald-brand-700 focus:outline-none";

/** Comprobante de solicitud. Usa <dialog> nativo: foco atrapado y cierre con Esc. */
export function RequestModal({ glass, onClose }: RequestModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [nombre, setNombre] = useState("");
  const [comuna, setComuna] = useState("");

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const url = buildWhatsAppUrl(
    buildRequestMessage({
      codigo: glass.codigo,
      tamano: glass.tamano,
      color: glass.color.nombre,
      nombre,
      comuna,
    }),
  );

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="modal-titulo"
      className="m-auto max-h-[92dvh] w-[min(94vw,30rem)] overflow-y-auto rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-navy-950/60 backdrop:backdrop-blur-sm open:animate-fade-up"
    >
      <div className="flex items-start justify-between gap-4 bg-navy-900 px-6 py-5 text-white">
        <div>
          <p className="text-sm font-semibold tracking-widest text-emerald-brand-100 uppercase">Comprobante</p>
          <h2 id="modal-titulo" className="mt-1 text-2xl font-semibold !text-white">
            Resumen de tu solicitud
          </h2>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar"
          className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-white/10"
        >
          <X aria-hidden className="size-6" />
        </button>
      </div>

      <div className="px-6 py-4">
        <div className="relative aspect-[3/1] w-full">
          <Image
            src={glass.imagen}
            alt={`Marco ${glass.codigo}`}
            fill
            sizes="480px"
            unoptimized={glass.imagen.endsWith(".svg")}
            className="object-contain"
          />
        </div>

        <dl className="mt-3 border-y-2 border-dashed border-line text-base">
          {[
            ["Código", <span key="c" className="font-mono font-semibold">{glass.codigo}</span>],
            ["Tamaño", <span key="t" className="font-semibold tabular-nums">{glass.tamano}</span>],
            [
              "Color",
              <span key="co" className="inline-flex items-center gap-2 font-semibold">
                {glass.color.nombre}
                <span
                  aria-hidden
                  className="size-[18px] rounded-full border border-gray-800"
                  style={{ background: colorBackground(glass.color) }}
                />
              </span>,
            ],
            ["Costo", <span key="k" className="font-bold text-emerald-brand-700">$0 · Gratuito</span>],
          ].map(([label, value], i) => (
            <div key={i} className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-ink-soft">{label}</dt>
              <dd className="m-0 text-right text-navy-900">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-5 text-sm font-semibold tracking-wide text-ink-soft uppercase">Opcional</p>
        <div className="mt-1 grid gap-3 sm:grid-cols-2">
          <label className="block text-base font-medium text-navy-900">
            Tu nombre
            <input
              className={field}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              autoComplete="given-name"
              placeholder="Ej: María"
            />
          </label>
          <label className="block text-base font-medium text-navy-900">
            Tu comuna
            <input
              className={field}
              value={comuna}
              onChange={(e) => setComuna(e.target.value)}
              autoComplete="address-level2"
              placeholder="Ej: Maipú"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={close}
            className="min-h-12 rounded-lg border-2 border-line px-5 font-semibold text-navy-900 hover:bg-navy-50"
          >
            Cancelar
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setTimeout(close, 0)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0f766b] px-5 font-semibold text-white hover:bg-[#0b5f58]"
          >
            <MessageCircle aria-hidden className="size-5" /> Continuar a WhatsApp
          </a>
        </div>
        <p className="mt-3 text-sm text-ink-soft">
          Se abrirá WhatsApp con el mensaje listo. Tú decides si lo envías.
        </p>
      </div>
    </dialog>
  );
}
