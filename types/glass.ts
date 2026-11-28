export type GlassCategory = "Mujer" | "Hombre" | "Niño/a" | "Unisex";

export type GlassStatus = "Disponible" | "Reservado";

export interface GlassMeasures {
  /** Ancho del lente, en mm (el primer número de "52-18-140"). */
  ancho: number;
  /** Ancho del puente, en mm. */
  puente: number;
  /** Largo de la varilla, en mm. */
  varilla: number;
}

export interface Glass {
  id: string;
  /** Código único visible, ej: "BL-001". */
  codigo: string;
  nombre: string;
  categoria: GlassCategory;
  medidas: GlassMeasures;
  estado: GlassStatus;
  descripcion: string;
  imagen: string;
}
