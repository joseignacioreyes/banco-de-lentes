"use client";

import { useMemo, useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import { glasses } from "@/data/glasses";
import type { GlassCategory } from "@/types/glass";
import { normalize } from "@/utils/text";
import { cn } from "@/utils/cn";
import { GlassCard } from "./GlassCard";

type Filter = "Todos" | GlassCategory;
const filters: Filter[] = ["Todos", "Hombre", "Mujer", "Niño/a", "Unisex"];

export function Catalog() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = { Todos: glasses.length };
    for (const g of glasses) map[g.categoria] = (map[g.categoria] ?? 0) + 1;
    return map;
  }, []);

  const results = useMemo(() => {
    const q = normalize(query);
    return glasses.filter(
      (g) =>
        (filter === "Todos" || g.categoria === filter) &&
        (!q || normalize(`${g.codigo} ${g.nombre}`).includes(q)),
    );
  }, [filter, query]);

  const reset = () => {
    setFilter("Todos");
    setQuery("");
  };

  return (
    <section id="catalogo" aria-labelledby="catalogo-titulo" className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-widest text-emerald-brand-700 uppercase">La bóveda</p>
        <h2 id="catalogo-titulo" className="mt-2 text-3xl font-semibold sm:text-4xl">
          Catálogo disponible
        </h2>
        <p className="mt-3 text-lg text-ink-soft">
          Busca por código o por estilo, o filtra por categoría. Todos los marcos son gratuitos.
        </p>
      </div>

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
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-line bg-surface text-navy-900 hover:border-navy-600",
              )}
            >
              {f} <span className={filter === f ? "text-navy-100" : "text-ink-soft"}>({counts[f] ?? 0})</span>
            </button>
          ))}
        </div>

        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="buscar-marco" className="sr-only">
            Buscar marco por código o estilo
          </label>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-ink-soft" />
          <input
            id="buscar-marco"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar: BL-004, aviador, redondo…"
            autoComplete="off"
            className="min-h-12 w-full rounded-lg border-2 border-line bg-surface pr-11 pl-11 text-base text-ink placeholder:text-ink-soft/80 hover:border-navy-600 focus:border-emerald-brand-700 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Borrar búsqueda"
              className="absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center rounded-md text-ink-soft hover:bg-navy-50 hover:text-navy-900"
            >
              <X aria-hidden className="size-5" />
            </button>
          )}
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-5 text-base text-ink-soft">
        {results.length === 1 ? "1 marco encontrado" : `${results.length} marcos encontrados`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((g) => (
            <li key={g.id}>
              <GlassCard glass={g} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl border-2 border-dashed border-navy-100 bg-surface px-6 py-14 text-center">
          <SearchX aria-hidden className="mx-auto size-10 text-navy-600" />
          <h3 className="mt-3 text-xl font-semibold">No encontramos marcos con esa búsqueda</h3>
          <p className="mt-2 text-ink-soft">Prueba con otro código o estilo, o quita los filtros.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-navy-900 px-5 font-semibold text-white hover:bg-navy-800"
          >
            Ver todos los marcos
          </button>
        </div>
      )}
    </section>
  );
}
