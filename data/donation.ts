export const quantityOptions = [
  { value: "1", label: "1 marco", phrase: "1 marco" },
  { value: "2-3", label: "2 a 3 marcos", phrase: "2-3 marcos" },
  { value: "mas-de-3", label: "Más de 3", phrase: "más de 3 marcos" },
] as const;

export const typeOptions = [
  { value: "Adulto", label: "Adulto" },
  { value: "Niño", label: "Niño/a" },
  { value: "Variados", label: "Variados" },
] as const;

export type QuantityValue = (typeof quantityOptions)[number]["value"];
export type TypeValue = (typeof typeOptions)[number]["value"];

/** Requisitos de los marcos que recibimos. */
export const requirements = [
  {
    title: "Marcos completos",
    text: "Con todas sus piezas: frente y las dos varillas.",
  },
  {
    title: "Bisagras que funcionen",
    text: "Las varillas deben abrir y cerrar sin soltarse.",
  },
  {
    title: "Con o sin cristales",
    text: "Los cristales no importan: recibimos el marco igual.",
  },
] as const;
