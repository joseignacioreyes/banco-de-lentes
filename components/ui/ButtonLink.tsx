import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "outline" | "whatsapp";

const variants: Record<Variant, string> = {
  primary: "bg-emerald-brand-700 text-white hover:bg-emerald-brand-600",
  secondary: "bg-navy-900 text-white hover:bg-navy-800",
  outline: "border-2 border-navy-900 bg-transparent text-navy-900 hover:bg-navy-50",
  whatsapp: "bg-[#128C7E] text-white hover:bg-[#0f766b]",
};

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  size?: "md" | "lg";
}

/** Enlace con apariencia de botón. Área táctil mínima de 48 px. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap font-semibold shadow-sm transition-colors duration-200",
        size === "md" ? "min-h-12 px-5 text-base" : "min-h-14 px-7 text-lg",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
