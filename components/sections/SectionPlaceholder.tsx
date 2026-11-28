import type { LucideIcon } from "lucide-react";

/** Marcador temporal: se reemplaza por la sección real en su fase. */
export function SectionPlaceholder({
  id,
  title,
  phase,
  icon: Icon,
}: {
  id: string;
  title: string;
  phase: string;
  icon: LucideIcon;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
      <div className="rounded-2xl border-2 border-dashed border-navy-100 bg-surface px-6 py-14 text-center">
        <Icon aria-hidden className="mx-auto size-10 text-navy-600" />
        <h2 id={`${id}-titulo`} className="mt-3 text-2xl font-semibold">
          {title}
        </h2>
        <p className="mt-2 text-ink-soft">Esta sección se construye en la {phase}.</p>
      </div>
    </section>
  );
}
