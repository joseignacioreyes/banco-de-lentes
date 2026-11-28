"use client";

import { useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import { glasses } from "@/data/glasses";
import { categories } from "@/data/categories";
import type { Glass, GlassCategory } from "@/types/glass";
import { shapeLabel } from "@/utils/glass";
import { normalize } from "@/utils/text";
import { cn } from "@/utils/cn";
import { CategoryBanner } from "./CategoryBanner";
import { GlassCard } from "./GlassCard";
import { RequestModal } from "./RequestModal";

type Filter = "Todos" | GlassCategory;

// Solo se ofrecen las categorías que tienen marcos.
const activeCategories = categories.filter((c) => glasses.some((g) => g.categoria === c.id));
const filters: Filter[] = ["Todos", ...activeCategories.map((c) => c.id)];
const countOf = (f: Filter) => (f === "Todos" ? glasses.length : glasses.filter((g) => g.categoria === f).length);

function matches(g: Glass, filter: Filter, query: string): boolean {
  if (filter !== "Todos" && g.categoria !== filter) return false;
  const q = normalize(query);
  return !q || normalize(`${g.codigo} ${shapeLabel[g.forma]} ${g.forma} ${g.color.nombre} ${g.categoria}`).includes(q);
}

export function Catalog() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Glass | null>(null);

  const results = glasses.filter((g) => matches(g, filter, query));

  const reset = () => {
    setFilter("Todos");
    setQuery("");
  };

  return (
    <section id="catalogo" aria-labelledby="catalogo-titulo" className="bg-white pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <p className="text-sm font-semibold tracking-widest text-emerald-brand-700 uppercase">La bóveda</p>
        <h2 id="catalogo-titulo" className="mt-2 text-3xl font-semibold sm:text-4xl">
          Catálogo disponible
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">
          Busca por código, forma o color, o filtra por categoría. Todos los marcos son gratuitos.
        </p>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "min-h-11 rounded-full border-2 px-4 text-base font-semibold transition-colors",
                  filter === f
                    ? "border-[#1F1A17] bg-[#1F1A17] text-white"
                    : "border-gray-200 bg-white text-navy-900 hover:border-gray-800",
                )}
              >
                {f} <span className={filter === f ? "text-gray-300" : "text-gray-600"}>({countOf(f)})</span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="buscar-marco" className="sr-only">
              Buscar marco por código, forma o color
            </label>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-ink-soft" />
            <input
              id="buscar-marco"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar: DLJ0049, gato, rosa…"
              autoComplete="off"
              className="min-h-12 w-full rounded-lg border-2 border-gray-200 bg-white pr-11 pl-11 text-base text-ink placeholder:text-ink-soft/80 hover:border-gray-800 focus:border-emerald-brand-700 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Borrar búsqueda"
                className="absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center rounded-md text-ink-soft hover:bg-gray-100 hover:text-navy-900"
              >
                <X aria-hidden className="size-5" />
              </button>
            )}
          </div>
        </div>

        <p role="status" aria-live="polite" className="mt-5 text-base text-ink-soft">
          {results.length === 1 ? "1 marco encontrado" : `${results.length} marcos encontrados`}
        </p>
      </div>

      {results.length > 0 ? (
        activeCategories.map((cat) => {
          const items = results.filter((g) => g.categoria === cat.id);
          if (items.length === 0) return null;
          return (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`} className="mt-10">
              <CategoryBanner category={cat} />
              <ul className="mx-auto grid max-w-6xl gap-x-8 gap-y-14 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:gap-x-10">
                {items.map((g) => (
                  <li key={g.id}>
                    <GlassCard glass={g} onRequest={setSelected} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      ) : (
        <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl border-2 border-dashed border-gray-200 px-6 py-14 text-center">
            <SearchX aria-hidden className="mx-auto size-10 text-navy-600" />
            <h3 className="mt-3 text-xl font-semibold">No encontramos marcos con esa búsqueda</h3>
            <p className="mt-2 text-ink-soft">Prueba con otro código, forma o color, o quita los filtros.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-[#1F1A17] px-5 font-semibold text-white hover:bg-navy-800"
            >
              Ver todos los marcos
            </button>
          </div>
        </div>
      )}

      {selected && <RequestModal key={selected.id} glass={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
