import { BadgeCheck, Check } from "lucide-react";
import { requirements } from "@/data/donation";

export function DonateRequirements() {
  return (
    <div>
      <p className="text-sm font-semibold tracking-widest text-emerald-brand-700 uppercase">Dona un marco</p>
      <h2 id="donar-titulo" className="mt-2 text-3xl font-semibold sm:text-4xl">
        Tus marcos guardados pueden darle una nueva vista a alguien
      </h2>
      <p className="mt-4 text-lg text-ink-soft">
        Si tienes marcos ópticos en desuso en un cajón, nosotros los recibimos y los entregamos
        gratis a quienes los necesitan. Completa el formulario y coordinamos todo por WhatsApp.
      </p>

      <h3 className="mt-8 text-xl font-semibold">¿Qué marcos recibimos?</h3>
      <ul className="mt-4 space-y-3">
        {requirements.map((r) => (
          <li key={r.title} className="flex gap-4 rounded-xl border border-line bg-surface p-4 shadow-card">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald-brand-100 text-emerald-brand-700">
              <Check aria-hidden className="size-6" strokeWidth={3} />
            </span>
            <div>
              <p className="text-lg font-semibold text-navy-900">{r.title}</p>
              <p className="text-base text-ink-soft">{r.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-start gap-2 text-base text-ink-soft">
        <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-emerald-brand-700" />
        ¿Dudas sobre si tu marco sirve? Escríbenos igual y lo revisamos juntos.
      </p>
    </div>
  );
}
