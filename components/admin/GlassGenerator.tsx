"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AlertTriangle, Check, ClipboardCopy } from "lucide-react";
import { glasses } from "@/data/glasses";
import { categories } from "@/data/categories";
import type { Glass, GlassCategory, GlassShape, GlassStatus } from "@/types/glass";
import { shapeLabel } from "@/utils/glass";
import { buildGlassSnippet, slugify } from "@/utils/glassSnippet";
import { GlassCard } from "@/components/catalog/GlassCard";

const input =
  "mt-1.5 min-h-12 w-full rounded-lg border-2 border-line bg-white px-3.5 text-base text-ink hover:border-navy-600 focus:border-emerald-brand-700 focus:outline-none";
const HEX = /^#[0-9a-fA-F]{6}$/;

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-base font-medium text-navy-900">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-sm text-ink-soft">{hint}</p>}
    </div>
  );
}

function ColorInput({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mt-1.5 flex items-center gap-3">
      <input
        type="color"
        aria-label="Elegir color"
        value={HEX.test(value) ? value : "#000000"}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        className="size-12 shrink-0 cursor-pointer rounded-lg border-2 border-line bg-white p-1"
      />
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={7}
        spellCheck={false}
        aria-invalid={!HEX.test(value)}
        className="min-h-12 w-full rounded-lg border-2 border-line bg-white px-3.5 font-mono text-base uppercase hover:border-navy-600 focus:border-emerald-brand-700 focus:outline-none"
      />
    </div>
  );
}

export function GlassGenerator() {
  const [codigo, setCodigo] = useState("");
  const [categoria, setCategoria] = useState<GlassCategory>("Para ellas");
  const [forma, setForma] = useState<GlassShape>("rectangulo");
  const [ancho, setAncho] = useState("52");
  const [puente, setPuente] = useState("17");
  const [varilla, setVarilla] = useState("140");
  const [colorNombre, setColorNombre] = useState("");
  const [desde, setDesde] = useState("#111111");
  const [conDegradado, setConDegradado] = useState(false);
  const [hasta, setHasta] = useState("#3E2723");
  const [estado, setEstado] = useState<GlassStatus>("Disponible");
  const [foto, setFoto] = useState<{ ext: string; preview: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Libera la vista previa de la foto al cambiarla o salir.
  useEffect(() => () => {
    if (foto) URL.revokeObjectURL(foto.preview);
  }, [foto]);

  const id = slugify(codigo);
  const tamano = `${ancho || "0"}-${puente || "0"}-${varilla || "0"}`;
  const imagenPath = `/glasses/${id || "codigo-del-marco"}.${foto?.ext ?? "jpg"}`;
  const duplicated = id !== "" && glasses.some((g) => g.id === id || g.codigo.toLowerCase() === codigo.trim().toLowerCase());
  const colorsOk = HEX.test(desde) && (!conDegradado || HEX.test(hasta));
  const ready = codigo.trim() !== "" && colorNombre.trim() !== "" && colorsOk && id !== "";

  const glass: Glass = {
    id,
    codigo: codigo.trim() || "CÓDIGO",
    categoria,
    forma,
    tamano,
    color: {
      nombre: colorNombre.trim() || "Color",
      desde: HEX.test(desde) ? desde.toUpperCase() : "#111111",
      ...(conDegradado && HEX.test(hasta) ? { hasta: hasta.toUpperCase() } : {}),
    },
    estado,
    imagen: imagenPath,
  };
  const snippet = buildGlassSnippet(glass);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Sin permiso de portapapeles: el texto sigue visible para copiarlo a mano.
    }
  };

  const onFile = (file: File | undefined) => {
    if (!file) return setFoto(null);
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    setFoto({ ext, preview: URL.createObjectURL(file) });
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-5 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
        <Field label="Código del marco" htmlFor="codigo" hint="Tal como está en el marco. Ej: DLJ0049 C-1">
          <input id="codigo" value={codigo} onChange={(e) => setCodigo(e.target.value)} className={input} placeholder="DLJ0049 C-1" />
        </Field>
        {duplicated && (
          <p role="alert" className="flex items-start gap-2 rounded-lg bg-warn-bg p-3 text-base font-medium text-warn-ink">
            <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0" />
            Ya existe un marco con este código en el catálogo. Cámbialo o edita la ficha existente.
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Categoría" htmlFor="categoria">
            <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value as GlassCategory)} className={input}>
              {categories.map((c) => (
                <option key={c.id}>{c.id}</option>
              ))}
            </select>
          </Field>
          <Field label="Forma" htmlFor="forma">
            <select id="forma" value={forma} onChange={(e) => setForma(e.target.value as GlassShape)} className={input}>
              {(Object.keys(shapeLabel) as GlassShape[]).map((s) => (
                <option key={s} value={s}>
                  {shapeLabel[s]}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <fieldset>
          <legend className="text-base font-medium text-navy-900">Tamaño en mm (ancho · puente · varilla)</legend>
          <div className="mt-1.5 grid grid-cols-3 gap-3">
            {[
              ["ancho", "Ancho", ancho, setAncho],
              ["puente", "Puente", puente, setPuente],
              ["varilla", "Varilla", varilla, setVarilla],
            ].map(([key, label, value, set]) => (
              <div key={key as string}>
                <label htmlFor={key as string} className="text-sm text-ink-soft">
                  {label as string}
                </label>
                <input
                  id={key as string}
                  type="number"
                  inputMode="numeric"
                  min={10}
                  max={200}
                  value={value as string}
                  onChange={(e) => (set as (v: string) => void)(e.target.value)}
                  className="min-h-12 w-full rounded-lg border-2 border-line bg-white px-3 text-base tabular-nums hover:border-navy-600 focus:border-emerald-brand-700 focus:outline-none"
                />
              </div>
            ))}
          </div>
          <p className="mt-1 text-sm text-ink-soft">
            Resultado: <span className="font-mono font-semibold text-navy-900">{tamano}</span>
          </p>
        </fieldset>

        <Field label="Nombre del color" htmlFor="color-nombre" hint="Ej: Carey Dorado, Negro Clásico, Rosa Pastel">
          <input id="color-nombre" value={colorNombre} onChange={(e) => setColorNombre(e.target.value)} className={input} />
        </Field>
        <Field label="Color principal" htmlFor="color-desde">
          <ColorInput id="color-desde" value={desde} onChange={setDesde} />
        </Field>
        <label className="flex min-h-12 cursor-pointer items-center gap-3 text-base font-medium text-navy-900">
          <input
            type="checkbox"
            checked={conDegradado}
            onChange={(e) => setConDegradado(e.target.checked)}
            className="size-6 accent-emerald-700"
          />
          El armazón tiene degradado (dos colores)
        </label>
        {conDegradado && (
          <Field label="Segundo color del degradado" htmlFor="color-hasta">
            <ColorInput id="color-hasta" value={hasta} onChange={setHasta} />
          </Field>
        )}

        <Field label="Estado" htmlFor="estado">
          <select id="estado" value={estado} onChange={(e) => setEstado(e.target.value as GlassStatus)} className={input}>
            <option>Disponible</option>
            <option>Reservado</option>
          </select>
        </Field>
        <Field label="Foto del marco (opcional)" htmlFor="foto" hint="Solo para ver cómo quedará y tomar el nombre del archivo.">
          <input
            id="foto"
            type="file"
            accept="image/*"
            onChange={(e) => onFile(e.target.files?.[0])}
            className="mt-1.5 block w-full rounded-lg border-2 border-dashed border-line bg-white p-2.5 text-base file:mr-3 file:rounded-md file:border-0 file:bg-navy-900 file:px-3 file:py-2 file:font-semibold file:text-white"
          />
        </Field>
      </form>

      <div className="space-y-6 lg:sticky lg:top-24">
        <section aria-labelledby="vista-previa">
          <h2 id="vista-previa" className="text-xl font-semibold">
            Vista previa
          </h2>
          <div className="mx-auto mt-3 max-w-sm rounded-2xl border border-line bg-white p-5 shadow-card">
            <GlassCard glass={{ ...glass, imagen: foto?.preview ?? "/glasses/sin-foto.svg" }} onRequest={() => {}} />
          </div>
        </section>

        <section aria-labelledby="ficha">
          <h2 id="ficha" className="text-xl font-semibold">
            Ficha lista para pegar
          </h2>
          <pre
            tabIndex={0}
            aria-label="Código de la ficha"
            className="mt-3 overflow-x-auto rounded-xl bg-navy-950 p-4 font-mono text-sm leading-relaxed text-navy-100"
          >
            {snippet}
          </pre>
          <button
            type="button"
            onClick={copy}
            disabled={!ready}
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-brand-700 px-5 font-semibold text-white hover:bg-emerald-brand-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-600"
          >
            {copied ? <Check aria-hidden className="size-5" /> : <ClipboardCopy aria-hidden className="size-5" />}
            {copied ? "¡Ficha copiada!" : "Copiar ficha"}
          </button>
          <p role="status" className="sr-only">
            {copied ? "Ficha copiada al portapapeles" : ""}
          </p>
          {!ready && <p className="mt-2 text-sm text-ink-soft">Completa el código y el nombre del color para poder copiar.</p>}

          <ol className="mt-5 list-decimal space-y-2 pl-6 text-base text-ink-soft marker:font-semibold marker:text-navy-900">
            <li>
              Abre <code className="rounded bg-navy-50 px-1.5 py-0.5 font-mono text-sm text-navy-900">data/glasses.ts</code> y pega la ficha
              antes del cierre <code className="rounded bg-navy-50 px-1.5 py-0.5 font-mono text-sm text-navy-900">];</code>.
            </li>
            <li>
              Guarda la foto como{" "}
              <code className="rounded bg-navy-50 px-1.5 py-0.5 font-mono text-sm break-all text-navy-900">public{imagenPath}</code>.
            </li>
            <li>Sube los cambios a GitHub: Vercel publica el catálogo actualizado solo.</li>
          </ol>
        </section>
      </div>
    </div>
  );
}
