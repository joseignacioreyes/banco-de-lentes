/** Minúsculas y sin tildes, para búsquedas tolerantes ("nino" encuentra "Niño"). */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}
