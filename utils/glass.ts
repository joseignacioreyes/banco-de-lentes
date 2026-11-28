import type { GlassColor, GlassShape } from "@/types/glass";

/** CSS para pintar la muestra de color (sólido o degradado). */
export function colorBackground({ desde, hasta }: GlassColor): string {
  return hasta && hasta !== desde ? `linear-gradient(135deg, ${desde}, ${hasta})` : desde;
}

export const shapeLabel: Record<GlassShape, string> = {
  rectangulo: "Rectangular",
  gato: "Gato (cat-eye)",
  circulo: "Redondo",
  mariposa: "Mariposa",
};
