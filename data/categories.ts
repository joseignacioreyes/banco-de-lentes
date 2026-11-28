import type { GlassCategory } from "@/types/glass";

export type Silhouette = "gato" | "rectangulo" | "circulo" | "panto";

export interface CategoryConfig {
  id: GlassCategory;
  /** Texto del banner (en mayúsculas). */
  titulo: string;
  /** Degradado de izquierda a derecha del banner. */
  degradado: [string, string];
  silueta: Silhouette;
}

/** Orden en que aparecen las secciones del catálogo. Las categorías sin marcos se ocultan solas. */
export const categories: CategoryConfig[] = [
  { id: "Para ellas", titulo: "PARA ELLAS", degradado: ["#4F6EF7", "#F442B0"], silueta: "gato" },
  { id: "Para ellos", titulo: "PARA ELLOS", degradado: ["#4F6EF7", "#06B6D4"], silueta: "rectangulo" },
  { id: "Infantil", titulo: "INFANTIL", degradado: ["#FACC15", "#F442B0"], silueta: "circulo" },
  { id: "Unisex", titulo: "UNISEX", degradado: ["#7C3AED", "#10B981"], silueta: "panto" },
];
