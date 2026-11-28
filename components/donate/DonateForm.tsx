"use client";

import { useState, type FormEvent } from "react";
import { Check, CircleCheck, MessageCircle } from "lucide-react";
import { quantityOptions, typeOptions } from "@/data/donation";
import { buildDonationMessage, buildWhatsAppUrl } from "@/utils/whatsapp";
import { cn } from "@/utils/cn";

const field =
  "mt-1.5 min-h-12 w-full rounded-lg border-2 bg-white px-3.5 text-base text-ink placeholder:text-ink-soft/80 hover:border-navy-600 focus:border-emerald-brand-700 focus:outline-none";

type Errors = Partial<Record<"nombre" | "comuna" | "cantidad" | "tipo", string>>;

function RadioCards({
  name,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-base font-medium text-navy-900">{legend}</legend>
      <div className="mt-1.5 grid grid-cols-3 gap-2 sm:gap-3">
        {options.map((o, i) => {
          const id = `${name}-${i}`;
          return (
            <div key={o.value}>
              <input
                id={id}
                type="radio"
                name={name}
                value={o.value}
                checked={value === o.value}
                onChange={() => onChange(o.value)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className="flex min-h-14 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-white px-2 text-center text-base font-semibold text-navy-900 transition-colors hover:border-navy-600 peer-checked:border-emerald-brand-700 peer-checked:bg-emerald-brand-50 peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-emerald-brand-600 [&>svg]:hidden peer-checked:[&>svg]:block"
              >
                <Check aria-hidden className="size-4 shrink-0 text-emerald-brand-700" strokeWidth={3} />
                {o.label}
              </label>
            </div>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-base font-medium text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function DonateForm() {
  const [nombre, setNombre] = useState("");
  const [comuna, setComuna] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [tipo, setTipo] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!nombre.trim()) next.nombre = "Escribe tu nombre.";
    if (!comuna.trim()) next.comuna = "Escribe tu comuna.";
    if (!cantidad) next.cantidad = "Elige una cantidad aproximada.";
    if (!tipo) next.tipo = "Elige el tipo de marcos.";
    setErrors(next);

    const firstInvalid = (["nombre", "comuna", "cantidad", "tipo"] as const).find((k) => next[k]);
    if (firstInvalid) {
      const id = firstInvalid === "cantidad" ? "cantidad-0" : firstInvalid === "tipo" ? "tipo-0" : firstInvalid;
      document.getElementById(id)?.focus();
      return;
    }

    const phrase = quantityOptions.find((q) => q.value === cantidad)?.phrase ?? cantidad;
    const url = buildWhatsAppUrl(buildDonationMessage({ nombre, comuna, cantidad: phrase, tipo }));
    setSentUrl(url);
    // El envío es un gesto del usuario, así que el navegador permite abrir la pestaña.
    // (Con "noopener" window.open siempre devuelve null, por eso se corta el vínculo a mano.)
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
  };

  const clear = (key: keyof Errors) => setErrors((prev) => ({ ...prev, [key]: undefined }));

  const reset = () => {
    setNombre("");
    setComuna("");
    setCantidad("");
    setTipo("");
    setErrors({});
    setSentUrl(null);
  };

  if (sentUrl) {
    return (
      <div role="status" className="animate-fade-up rounded-2xl border border-line bg-surface p-6 text-center shadow-card sm:p-8">
        <CircleCheck aria-hidden className="mx-auto size-14 text-emerald-brand-700" />
        <h3 className="mt-3 text-2xl font-semibold">¡Gracias por donar!</h3>
        <p className="mt-2 text-lg text-ink-soft">
          Abrimos WhatsApp con tu mensaje listo. Solo falta que lo envíes y te responderemos para
          coordinar.
        </p>
        <a
          href={sentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0f766b] px-5 font-semibold text-white hover:bg-[#0b5f58]"
        >
          <MessageCircle aria-hidden className="size-5" /> ¿No se abrió? Toca aquí
        </a>
        <button
          type="button"
          onClick={reset}
          className="mt-3 block min-h-12 w-full rounded-lg font-semibold text-navy-900 underline underline-offset-4 hover:bg-navy-50"
        >
          Hacer otra donación
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="form-donar-titulo"
      className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8"
    >
      <h3 id="form-donar-titulo" className="text-2xl font-semibold">
        Quiero donar
      </h3>
      <p className="mt-1 text-base text-ink-soft">Toma menos de un minuto. Todos los datos son necesarios.</p>

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="nombre" className="text-base font-medium text-navy-900">
              Tu nombre
            </label>
            <input
              id="nombre"
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                clear("nombre");
              }}
              autoComplete="given-name"
              placeholder="Ej: María"
              aria-invalid={!!errors.nombre}
              aria-describedby={errors.nombre ? "nombre-error" : undefined}
              className={cn(field, errors.nombre ? "border-red-600" : "border-line")}
            />
            {errors.nombre && (
              <p id="nombre-error" className="mt-1.5 text-base font-medium text-red-700">
                {errors.nombre}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="comuna" className="text-base font-medium text-navy-900">
              Tu comuna
            </label>
            <input
              id="comuna"
              value={comuna}
              onChange={(e) => {
                setComuna(e.target.value);
                clear("comuna");
              }}
              autoComplete="address-level2"
              placeholder="Ej: Maipú"
              aria-invalid={!!errors.comuna}
              aria-describedby={errors.comuna ? "comuna-error" : undefined}
              className={cn(field, errors.comuna ? "border-red-600" : "border-line")}
            />
            {errors.comuna && (
              <p id="comuna-error" className="mt-1.5 text-base font-medium text-red-700">
                {errors.comuna}
              </p>
            )}
          </div>
        </div>

        <RadioCards
          name="cantidad"
          legend="¿Cuántos marcos aproximadamente?"
          options={quantityOptions}
          value={cantidad}
          onChange={(v) => {
            setCantidad(v);
            clear("cantidad");
          }}
          error={errors.cantidad}
        />
        <RadioCards
          name="tipo"
          legend="¿Qué tipo de marcos son?"
          options={typeOptions}
          value={tipo}
          onChange={(v) => {
            setTipo(v);
            clear("tipo");
          }}
          error={errors.tipo}
        />
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-[#0f766b] px-6 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-[#0b5f58]"
      >
        <MessageCircle aria-hidden className="size-6" /> Coordinar por WhatsApp
      </button>
      <p className="mt-3 text-center text-sm text-ink-soft">
        Se abrirá WhatsApp con el mensaje listo. Tú decides si lo envías.
      </p>
    </form>
  );
}
