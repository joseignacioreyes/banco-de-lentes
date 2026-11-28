import type { Glass } from "@/types/glass";

/**
 * Inventario del Banco de Lentes ("la bóveda").
 *
 * Para agregar un marco: copia una ficha, cambia el código (BL-011, BL-012…),
 * sube su foto a /public/glasses/ y apunta `imagen` a ese archivo.
 * (En la Fase 5, /admin genera la ficha lista para pegar aquí.)
 *
 * Las imágenes actuales son ilustraciones de ejemplo: reemplázalas por fotos reales.
 */
export const glasses: Glass[] = [
  {
    id: "bl-001",
    codigo: "BL-001",
    nombre: "Clásico Redondo",
    categoria: "Unisex",
    medidas: { ancho: 49, puente: 21, varilla: 145 },
    estado: "Disponible",
    descripcion: "Marco redondo color carey, liviano y cómodo. Un estilo atemporal.",
    imagen: "/glasses/bl-001.svg",
  },
  {
    id: "bl-002",
    codigo: "BL-002",
    nombre: "Ejecutivo Rectangular",
    categoria: "Hombre",
    medidas: { ancho: 54, puente: 18, varilla: 140 },
    estado: "Disponible",
    descripcion: "Marco negro rectangular, sobrio y resistente. Ideal para el trabajo diario.",
    imagen: "/glasses/bl-002.svg",
  },
  {
    id: "bl-003",
    codigo: "BL-003",
    nombre: "Cat-Eye Rosa",
    categoria: "Mujer",
    medidas: { ancho: 52, puente: 17, varilla: 140 },
    estado: "Disponible",
    descripcion: "Marco estilo gato en tono rosa intenso, con bisagras firmes.",
    imagen: "/glasses/bl-003.svg",
  },
  {
    id: "bl-004",
    codigo: "BL-004",
    nombre: "Aviador Dorado",
    categoria: "Unisex",
    medidas: { ancho: 56, puente: 16, varilla: 145 },
    estado: "Disponible",
    descripcion: "Marco metálico dorado de forma aviador, con plaquetas ajustables.",
    imagen: "/glasses/bl-004.svg",
  },
  {
    id: "bl-005",
    codigo: "BL-005",
    nombre: "Mini Aventura",
    categoria: "Niño/a",
    medidas: { ancho: 44, puente: 16, varilla: 125 },
    estado: "Disponible",
    descripcion: "Marco azul flexible y resistente a golpes, pensado para los más activos.",
    imagen: "/glasses/bl-005.svg",
  },
  {
    id: "bl-006",
    codigo: "BL-006",
    nombre: "Oval Vintage",
    categoria: "Mujer",
    medidas: { ancho: 51, puente: 19, varilla: 140 },
    estado: "Reservado",
    descripcion: "Marco ovalado burdeo de inspiración retro, muy liviano.",
    imagen: "/glasses/bl-006.svg",
  },
  {
    id: "bl-007",
    codigo: "BL-007",
    nombre: "Semi-Aro Profesional",
    categoria: "Hombre",
    medidas: { ancho: 53, puente: 19, varilla: 145 },
    estado: "Disponible",
    descripcion: "Marco gris con parte superior reforzada, elegante y discreto.",
    imagen: "/glasses/bl-007.svg",
  },
  {
    id: "bl-008",
    codigo: "BL-008",
    nombre: "Cuadrado Moderno",
    categoria: "Unisex",
    medidas: { ancho: 52, puente: 20, varilla: 142 },
    estado: "Disponible",
    descripcion: "Marco cuadrado verde azulado, de líneas simples y actuales.",
    imagen: "/glasses/bl-008.svg",
  },
  {
    id: "bl-009",
    codigo: "BL-009",
    nombre: "Dino Verde",
    categoria: "Niño/a",
    medidas: { ancho: 46, puente: 15, varilla: 130 },
    estado: "Reservado",
    descripcion: "Marco verde divertido y flexible, con varillas suaves para uso infantil.",
    imagen: "/glasses/bl-009.svg",
  },
  {
    id: "bl-010",
    codigo: "BL-010",
    nombre: "Oval Terracota",
    categoria: "Mujer",
    medidas: { ancho: 50, puente: 18, varilla: 138 },
    estado: "Disponible",
    descripcion: "Marco ovalado en color terracota, cálido y fácil de combinar.",
    imagen: "/glasses/bl-010.svg",
  },
];

export const availableCount = glasses.filter((g) => g.estado === "Disponible").length;
