"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/utils/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowRight } from "lucide-react";

const tabs = [
  {
    id: "necesito",
    label: "Necesito lentes",
    intro: "Solicitar un marco es gratis y toma pocos minutos.",
    cta: { label: "Explorar catálogo", href: "/#catalogo" },
    steps: [
      { title: "Explora la bóveda", text: "Mira los marcos disponibles y filtra por tipo o busca por código." },
      { title: "Solicita el que te guste", text: "Toca “Solicitar este marco”. Si quieres, déjanos tu nombre y comuna." },
      { title: "Conversamos por WhatsApp", text: "Se abre un mensaje ya escrito para que solo lo envíes." },
      { title: "Coordinamos la entrega", text: "Acordamos contigo dónde y cuándo retirarlo. Sin costo." },
    ],
  },
  {
    id: "dono",
    label: "Quiero donar",
    intro: "Tus marcos guardados pueden cambiarle el día a alguien.",
    cta: { label: "Quiero donar", href: "/#donar" },
    steps: [
      { title: "Revisa tus marcos", text: "Buscamos marcos completos y con bisagras que funcionen, con o sin cristales." },
      { title: "Cuéntanos qué tienes", text: "Completa un formulario corto con tu comuna y la cantidad aproximada." },
      { title: "Te escribimos por WhatsApp", text: "Coordinamos de forma directa cómo y dónde recibirlos." },
      { title: "Los publicamos en la bóveda", text: "Cada marco recibe un código y queda disponible para quien lo necesite." },
    ],
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  // Navegación por teclado entre pestañas (flechas, Inicio, Fin).
  const onKeyDown = (e: KeyboardEvent) => {
    const last = tabs.length - 1;
    let next = active;
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  const current = tabs[active];

  return (
    <section id="como-funciona" aria-labelledby="como-titulo" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-widest text-emerald-brand-700 uppercase">Paso a paso</p>
        <h2 id="como-titulo" className="mt-2 text-3xl font-semibold sm:text-4xl">
          Cómo funciona
        </h2>
        <p className="mt-3 text-lg text-ink-soft">Elige tu caso y mira lo simple que es.</p>
      </div>

      <div
        role="tablist"
        aria-label="Elige cómo quieres participar"
        onKeyDown={onKeyDown}
        className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-1 rounded-xl bg-navy-50 p-1"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${tab.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-12 rounded-lg px-3 text-base font-semibold transition-colors sm:text-lg",
              active === i ? "bg-navy-900 text-white shadow" : "text-navy-900 hover:bg-white",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        tabIndex={0}
        key={current.id}
        className="animate-fade-up mt-10"
      >
        <p className="text-center text-lg font-medium text-navy-900">{current.intro}</p>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {current.steps.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-line bg-surface p-6 shadow-card">
              <span className="grid size-11 place-items-center rounded-full bg-emerald-brand-700 font-display text-xl font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-base text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex justify-center">
          <ButtonLink href={current.cta.href} size="lg">
            {current.cta.label} <ArrowRight aria-hidden className="size-5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
