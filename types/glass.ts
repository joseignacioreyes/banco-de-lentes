export type GlassCategory = "Para ellas" | "Para ellos" | "Infantil" | "Unisex";

export type GlassShape = "rectangulo" | "gato" | "circulo" | "mariposa";

export type GlassStatus = "Disponible" | "Reservado";

export interface GlassColor {
  /** Nombre visible, ej: "Carey Dorado". */
  nombre: string;
  /** Color principal (hex). */
  desde: string;
  /** Segundo color (hex) si el armazón es degradado. */
  hasta?: string;
}

export interface Glass {
  id: string;
  /** Código único visible, ej: "DLJ0049 C-1". */
  codigo: string;
  categoria: GlassCategory;
  forma: GlassShape;
  /** Medidas ópticas estándar: ancho del lente - puente - varilla, en mm. */
  tamano: string;
  color: GlassColor;
  estado: GlassStatus;
  imagen: string;
}
