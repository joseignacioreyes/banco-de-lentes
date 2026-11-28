import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, generalInquiryMessage } from "@/utils/whatsapp";

/** Botón flotante discreto para consultas generales, presente en toda la web. */
export function WhatsAppFloat() {
  return (
    <aside aria-label="Consultas por WhatsApp">
      <a
        href={buildWhatsAppUrl(generalInquiryMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escribir por WhatsApp al ${siteConfig.contact.whatsappDisplay}`}
        className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-12 items-center gap-0 rounded-full bg-[#0f766b] px-3.5 sm:h-14 sm:px-4 text-white shadow-lg ring-1 ring-black/10 transition-all duration-300 hover:bg-[#0b5f58] focus-visible:gap-2 sm:right-6 sm:bottom-6 sm:hover:gap-2"
      >
        <MessageCircle aria-hidden className="size-6 shrink-0" />
        <span className="max-w-0 overflow-hidden text-base font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 group-focus-visible:max-w-40">
          ¿Tienes dudas?
        </span>
      </a>
    </aside>
  );
}
