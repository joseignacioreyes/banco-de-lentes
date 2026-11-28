import { Banknote, Glasses, HandHeart } from "lucide-react";
import { impactStats } from "@/data/impact";
import { availableCount } from "@/data/glasses";

const stats = [
  {
    label: "Marcos disponibles en bóveda",
    value: availableCount,
    hint: "Listos para ser solicitados",
    icon: Glasses,
  },
  {
    label: "Marcos entregados",
    value: impactStats.entregados,
    hint: "Personas que ya vuelven a ver mejor",
    icon: HandHeart,
  },
  {
    label: "Costo para el beneficiario",
    value: impactStats.costoBeneficiario,
    hint: "Siempre gratuito, sin letra chica",
    icon: Banknote,
  },
];

export function Impact() {
  return (
    <section aria-labelledby="impacto-titulo" className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <h2 id="impacto-titulo" className="sr-only">
        Indicadores de impacto
      </h2>
      <dl className="-mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
        {stats.map(({ label, value, hint, icon: Icon }) => (
          <div
            key={label}
            className="relative rounded-2xl border border-line bg-surface p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
          >
            <span className="absolute top-0 left-6 h-1 w-12 rounded-b bg-emerald-brand-600" aria-hidden />
            <Icon aria-hidden className="absolute top-6 right-6 size-6 text-navy-600" />
            <dt className="pr-10 text-sm font-semibold tracking-wide text-ink-soft uppercase">{label}</dt>
            <dd className="mt-3">
              <span className="font-display text-5xl font-bold text-navy-900 tabular-nums">{value}</span>
              <span className="mt-1 block text-base text-ink-soft">{hint}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
