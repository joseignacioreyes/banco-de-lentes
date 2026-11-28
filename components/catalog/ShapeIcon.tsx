import type { GlassShape } from "@/types/glass";
import { shapeLabel } from "@/utils/glass";

/** Íconos lineales de 1 px que indican la forma del marco. */
export function ShapeIcon({ shape }: { shape: GlassShape }) {
  return (
    <svg
      viewBox="0 0 56 24"
      role="img"
      aria-label={`Forma: ${shapeLabel[shape]}`}
      className="h-6 w-14 text-black"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>{shapeLabel[shape]}</title>
      {shape === "rectangulo" && <rect x="6" y="5" width="44" height="14" rx="2" vectorEffect="non-scaling-stroke" />}
      {shape === "circulo" && <circle cx="28" cy="12" r="9.5" vectorEffect="non-scaling-stroke" />}
      {shape === "gato" && (
        <g vectorEffect="non-scaling-stroke">
          <path d="M18 12 C18 7 22 6 28 6 C34 6 38 7 38 12 C38 18 33 21 28 21 C23 21 18 18 18 12Z" vectorEffect="non-scaling-stroke" />
          <path d="M20.5 7.5 L19 1.5 L25 5.5 M35.5 7.5 L37 1.5 L31 5.5" vectorEffect="non-scaling-stroke" />
          <path d="M27 15 L29 15 L28 16.2Z M14 13 L19 14 M14 17 L19 16 M42 13 L37 14 M42 17 L37 16" vectorEffect="non-scaling-stroke" />
          <circle cx="24" cy="12" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="32" cy="12" r="0.9" fill="currentColor" stroke="none" />
        </g>
      )}
      {shape === "mariposa" && (
        <g vectorEffect="non-scaling-stroke">
          {[false, true].map((mirror) => (
            <g key={String(mirror)} transform={mirror ? "translate(56 0) scale(-1 1)" : undefined}>
              <path d="M27 11 C22 1 10 2 12 9 C13 13 21 13 27 11Z" vectorEffect="non-scaling-stroke" />
              <path d="M27 13 C22 14 15 15 16 19 C18 23 25 19 27 13Z" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
          <path d="M28 7 V19 M28 8 Q26 3 24 3 M28 8 Q30 3 32 3" vectorEffect="non-scaling-stroke" />
        </g>
      )}
    </svg>
  );
}
