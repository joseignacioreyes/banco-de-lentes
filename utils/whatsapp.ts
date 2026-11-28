import { siteConfig } from "@/config/site";

/**
 * Construye un enlace wa.me con el mensaje ya codificado.
 * Sin mensaje, abre el chat directo con el número oficial.
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

interface RequestMessageInput {
  codigo: string;
  tamano: string;
  color: string;
  nombre?: string;
  comuna?: string;
}

/** Mensaje prellenado para solicitar un marco. Nombre y comuna son opcionales. */
export function buildRequestMessage({ codigo, tamano, color, nombre, comuna }: RequestMessageInput): string {
  const n = nombre?.trim();
  const c = comuna?.trim();
  let who = "";
  if (n && c) who = ` Mi nombre es ${n} de ${c}.`;
  else if (n) who = ` Mi nombre es ${n}.`;
  else if (c) who = ` Soy de ${c}.`;

  return (
    `Hola Banco de Lentes 👋, me gustaría solicitar el marco código *${codigo}* ` +
    `(tamaño ${tamano}, color ${color}) que vi disponible en su galería.${who} ` +
    `¿Cómo coordinamos la entrega?`
  );
}

/** Mensaje para consultas generales (botón flotante). */
export const generalInquiryMessage = "Hola Banco de Lentes 👋, tengo una consulta.";

interface DonationMessageInput {
  nombre: string;
  comuna: string;
  /** Frase ya redactada, ej: "2-3 marcos". */
  cantidad: string;
  tipo: string;
}

/** Mensaje prellenado para coordinar una donación. */
export function buildDonationMessage({ nombre, comuna, cantidad, tipo }: DonationMessageInput): string {
  return (
    `Hola Banco de Lentes 👋, soy ${nombre.trim()} de ${comuna.trim()}. ` +
    `Quiero donar ${cantidad} de tipo ${tipo}. ` +
    `¿Dónde o cómo los puedo hacer llegar?`
  );
}
