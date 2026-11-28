/** Ilustración decorativa de un marco de lentes (SVG, sin dependencias). */
export function GlassesIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 100"
      fill="none"
      aria-hidden="true"
      className={className}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="14" y="22" width="88" height="62" rx="26" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="7" />
      <rect x="138" y="22" width="88" height="62" rx="26" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="7" />
      <path d="M102 46c10-9 26-9 36 0" stroke="currentColor" strokeWidth="7" />
      <path d="M14 40 4 28M226 40l10-12" stroke="currentColor" strokeWidth="7" />
      <path d="M32 40c6-8 16-11 26-10" stroke="#fff" strokeOpacity="0.55" strokeWidth="4" />
      <path d="M156 40c6-8 16-11 26-10" stroke="#fff" strokeOpacity="0.55" strokeWidth="4" />
    </svg>
  );
}
