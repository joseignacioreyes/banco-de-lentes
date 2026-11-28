import { BadgeCheck, Eye, Gift } from "lucide-react";
import { siteConfig } from "@/config/site";
import { glasses } from "@/data/glasses";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GlassesIllustration } from "@/components/ui/GlassesIllustration";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-emerald-brand-600/20 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-emerald-brand-100">
            <BadgeCheck aria-hidden className="size-4" /> Iniciativa solidaria · 100% gratuita
          </p>
          <h1 className="mt-5 text-4xl font-semibold !text-white sm:text-5xl lg:text-6xl">
            Donde tus marcos en desuso se convierten en una nueva oportunidad para ver
          </h1>
          <p className="mt-5 max-w-xl text-lg text-navy-100 sm:text-xl">
            En {siteConfig.name} reunimos marcos ópticos en buen estado y los entregamos, sin costo,
            a personas que los necesitan. Todo se coordina de forma simple por WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/#catalogo" size="lg">
              <Eye aria-hidden className="size-6" /> Ver Lentes Disponibles
            </ButtonLink>
            <ButtonLink
              href="/#donar"
              size="lg"
              variant="outline"
              className="!border-white !text-white hover:!bg-white/10"
            >
              <Gift aria-hidden className="size-6" /> Quiero Donar Marcos
            </ButtonLink>
          </div>
        </div>

        {/* Tarjeta estilo "tarjeta bancaria" */}
        <div className="animate-fade-up [animation-delay:150ms]" aria-hidden>
          <div className="relative mx-auto aspect-[1.6] w-full max-w-md rotate-2 rounded-3xl bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950 p-6 shadow-2xl ring-1 ring-white/15 transition-transform duration-500 hover:rotate-0 sm:p-8">
            <div className="flex items-start justify-between">
              <p className="font-display text-lg font-bold">{siteConfig.name}</p>
              <span className="rounded-full bg-emerald-brand-100 px-3 py-1 text-xs font-bold text-emerald-brand-700">
                Disponible
              </span>
            </div>
            <GlassesIllustration className="mx-auto mt-4 w-3/5 text-white" />
            <div className="absolute inset-x-6 bottom-5 flex items-end justify-between sm:inset-x-8 sm:bottom-6">
              <div>
                <p className="text-[0.65rem] tracking-widest text-navy-100 uppercase">Código</p>
                <p className="font-mono text-lg font-semibold tracking-wider">{glasses[0].codigo}</p>
              </div>
              <div className="text-right">
                <p className="text-[0.65rem] tracking-widest text-navy-100 uppercase">Costo</p>
                <p className="font-mono text-xl font-semibold text-emerald-brand-100">$0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
