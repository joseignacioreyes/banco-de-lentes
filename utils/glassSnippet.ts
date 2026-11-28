import type { Glass } from "@/types/glass";
import { normalize } from "@/utils/text";

/** "DLJ0049 C-1" → "dlj0049-c-1" (se usa como id y nombre de archivo). */
export function slugify(text: string): string {
  return normalize(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const q = (value: string) => JSON.stringify(value);

/** Devuelve la ficha como texto, lista para pegar dentro del arreglo de data/glasses.ts. */
export function buildGlassSnippet(g: Glass): string {
  const color = [`nombre: ${q(g.color.nombre)}`, `desde: ${q(g.color.desde)}`];
  if (g.color.hasta && g.color.hasta !== g.color.desde) color.push(`hasta: ${q(g.color.hasta)}`);

  return [
    "  {",
    `    id: ${q(g.id)},`,
    `    codigo: ${q(g.codigo)},`,
    `    categoria: ${q(g.categoria)},`,
    `    forma: ${q(g.forma)},`,
    `    tamano: ${q(g.tamano)},`,
    `    color: { ${color.join(", ")} },`,
    `    estado: ${q(g.estado)},`,
    `    imagen: ${q(g.imagen)},`,
    "  },",
  ].join("\n");
}
