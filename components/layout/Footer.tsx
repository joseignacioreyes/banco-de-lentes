import { Glasses } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-950 text-navy-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg bg-white/10 text-white">
            <Glasses aria-hidden className="size-6" />
          </span>
          <div>
            <p className="font-display text-lg font-bold text-white">{siteConfig.name}</p>
            <p className="text-sm">{siteConfig.tagline}</p>
          </div>
        </div>
        <div className="text-sm md:text-right">
          <p>
            Coordinación por WhatsApp:{" "}
            <span className="font-semibold text-white">{siteConfig.contact.whatsappDisplay}</span>
          </p>
          <p className="mt-1">© {siteConfig.name} · Iniciativa solidaria sin fines de lucro</p>
        </div>
      </div>
    </footer>
  );
}
