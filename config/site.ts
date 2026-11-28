/**
 * Configuración central de "Banco de Lentes".
 * Todo dato institucional (nombre, contacto, enlaces) vive aquí
 * para que cambiarlo en un solo lugar actualice toda la web.
 */

export const siteConfig = {
  name: "Banco de Lentes",
  shortName: "BdL",
  tagline: "Marcos ópticos que vuelven a dar una oportunidad para ver",
  description:
    "Plataforma solidaria donde puedes donar marcos de lentes ópticos en desuso o solicitar uno de forma gratuita. Coordinamos todo por WhatsApp.",
  locale: "es-CL",
  country: "Chile",

  /** Dirección pública. Si cambias de dominio, define NEXT_PUBLIC_SITE_URL en Vercel. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://banco-de-lentes.vercel.app",

  contact: {
    /** Número oficial en formato internacional, sin "+" ni espacios. */
    whatsappNumber: "56978041125",
    /** Versión legible para mostrar en pantalla. */
    whatsappDisplay: "+56 9 7804 1125",
  },

  /** Rutas internas / anclas de la página principal. */
  nav: [
    { label: "Catálogo Disponible", href: "/#catalogo" },
    { label: "Cómo Funciona", href: "/#como-funciona" },
    { label: "Donar Marcos", href: "/#donar" },
  ],

  /** Prefijo de los códigos únicos de cada marco (BL-001, BL-002…). */
  codePrefix: "BL",
} as const;

export type SiteConfig = typeof siteConfig;
