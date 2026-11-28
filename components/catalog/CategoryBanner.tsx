import type { CategoryConfig, Silhouette } from "@/data/categories";

/**
 * Siluetas sólidas (#111111) en un lienzo de 900×300.
 * Se dibuja el lente izquierdo y se espeja; un puente alto une ambos lados
 * para que el título blanco siempre quede sobre negro.
 */
const lensPath: Record<Silhouette, string> = {
  gato: "M58 80 L38 22 Q190 34 330 62 Q438 84 436 150 Q432 244 330 258 Q196 270 118 214 Q58 172 58 80Z",
  rectangulo: "M50 92 Q50 52 92 52 H430 Q440 52 440 62 V212 Q440 262 390 262 H100 Q50 262 50 212Z",
  circulo: "M290 28 A122 122 0 1 1 289.9 28Z",
  panto: "M60 112 Q60 52 122 52 H380 Q440 52 440 112 V192 Q440 262 360 262 H140 Q60 262 60 192Z",
};

export function CategoryBanner({ category }: { category: CategoryConfig }) {
  const [from, to] = category.degradado;
  const half = (
    <>
      <path d={lensPath[category.silueta]} fill="#111111" />
      <path
        d="M112 112 Q150 84 214 82"
        stroke="#fff"
        strokeOpacity="0.14"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ backgroundImage: `linear-gradient(to right, ${from}, ${to})` }}
    >
      <h3 id={`cat-${category.id}`} className="m-0">
        <svg
          viewBox="0 0 900 300"
          role="img"
          aria-label={category.titulo}
          className="mx-auto -mt-[1.2%] block h-auto w-[min(94%,860px)]"
        >
          {half}
          <g transform="translate(900 0) scale(-1 1)">{half}</g>
          {/* Puente */}
          <path d="M396 92 Q450 66 504 92 V208 Q450 230 396 208Z" fill="#111111" />
          <text
            x="450"
            y="154"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#FFFFFF"
            fontSize="124"
            fontWeight="800"
            letterSpacing="5"
            style={{ fontFamily: "var(--font-condensed), 'Arial Narrow', sans-serif" }}
          >
            {category.titulo}
          </text>
        </svg>
      </h3>
    </div>
  );
}
