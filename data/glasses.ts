import type { Glass } from "@/types/glass";

/**
 * Inventario del Banco de Lentes ("la bóveda").
 *
 * Para agregar un marco: copia una ficha, cambia código, forma, tamaño y color,
 * sube su foto a /public/glasses/ y apunta `imagen` a ese archivo.
 * La categoría decide bajo qué banner aparece (Para ellas / Para ellos / Infantil / Unisex).
 * (En la Fase 5, /admin genera la ficha lista para pegar aquí.)
 *
 * Las imágenes actuales son ilustraciones de ejemplo: reemplázalas por fotos reales.
 */
export const glasses: Glass[] = [
  {
    id: "dlj0049-c1",
    codigo: "DLJ0049 C-1",
    categoria: "Para ellos",
    forma: "rectangulo",
    tamano: "53-17-145",
    color: { nombre: "Carey Dorado", desde: "#B8860B", hasta: "#3E2723" },
    estado: "Disponible",
    imagen: "/glasses/dlj0049-c1.svg",
  },
  {
    id: "g60170-c20",
    codigo: "G60170 C-20",
    categoria: "Para ellas",
    forma: "gato",
    tamano: "55-16-142",
    color: { nombre: "Rosa Traslúcido", desde: "#FCE4EC", hasta: "#F8BBD0" },
    estado: "Disponible",
    imagen: "/glasses/g60170-c20.svg",
  },
  {
    id: "dlj0053-c4",
    codigo: "DLJ0053 C-4",
    categoria: "Para ellos",
    forma: "rectangulo",
    tamano: "54-16-140",
    color: { nombre: "Ámbar Violeta", desde: "#D97706", hasta: "#6D28D9" },
    estado: "Disponible",
    imagen: "/glasses/dlj0053-c4.svg",
  },
  {
    id: "fxj0029-c1",
    codigo: "FXJ0029 C-1",
    categoria: "Para ellos",
    forma: "rectangulo",
    tamano: "55-16-140",
    color: { nombre: "Negro Clásico", desde: "#111111" },
    estado: "Disponible",
    imagen: "/glasses/fxj0029-c1.svg",
  },
  {
    id: "fxj0028-c5",
    codigo: "FXJ0028 C-5",
    categoria: "Para ellas",
    forma: "mariposa",
    tamano: "54-18-148",
    color: { nombre: "Rosa Fucsia Pastel", desde: "#F472B6" },
    estado: "Disponible",
    imagen: "/glasses/fxj0028-c5.svg",
  },
  {
    id: "fxj0039-c1",
    codigo: "FXJ0039 C-1",
    categoria: "Para ellas",
    forma: "gato",
    tamano: "53-18-140",
    color: { nombre: "Coral Salmón", desde: "#FB7185" },
    estado: "Disponible",
    imagen: "/glasses/fxj0039-c1.svg",
  },
  {
    id: "g60112-c2",
    codigo: "G60112 C-2",
    categoria: "Unisex",
    forma: "circulo",
    tamano: "52-16-140",
    color: { nombre: "Verde Esmeralda", desde: "#10B981", hasta: "#064E3B" },
    estado: "Disponible",
    imagen: "/glasses/g60112-c2.svg",
  },
  {
    id: "g60169-c12",
    codigo: "G60169 C-12",
    categoria: "Unisex",
    forma: "rectangulo",
    tamano: "52-19-145",
    color: { nombre: "Lila Azul", desde: "#C084FC", hasta: "#2563EB" },
    estado: "Disponible",
    imagen: "/glasses/g60169-c12.svg",
  },
  {
    id: "rolett-2360-c7",
    codigo: "ROLETT 2360 C-7",
    categoria: "Unisex",
    forma: "gato",
    tamano: "53-17-140",
    color: { nombre: "Azul Noche", desde: "#1E3A8A", hasta: "#0F172A" },
    estado: "Disponible",
    imagen: "/glasses/rolett-2360-c7.svg",
  },
];

export const availableCount = glasses.filter((g) => g.estado === "Disponible").length;
