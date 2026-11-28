import { siteConfig } from "@/config/site";

/**
 * Construye un enlace wa.me con el mensaje ya codificado.
 * Sin mensaje, abre el chat directo con el número oficial.
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
