# Banco de Lentes

Plataforma solidaria para **donar marcos de lentes ópticos** y **solicitar uno gratis**.
Toda la coordinación se hace por WhatsApp (+56 9 7804 1125).

Hecha con Next.js (App Router), TypeScript, Tailwind CSS y Lucide. Se publica en Vercel.

---

## 1. Levantar el proyecto en tu computador

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>. Los cambios se ven al guardar.

Otros comandos útiles:

```bash
npm run lint    # revisa el código
npm run build   # prueba que todo compile igual que en Vercel
npm run start   # sirve la versión compilada
```

## 2. Cómo actualizar el catálogo

El inventario vive en un solo archivo: **`data/glasses.ts`**.

### Con el generador (recomendado, sin programar)

1. Con `npm run dev` abierto, entra a <http://localhost:3000/admin>.
2. Llena los datos del marco: código, categoría, forma, medidas, color y estado.
   La vista previa muestra cómo se verá la tarjeta en el catálogo.
3. Pulsa **Copiar ficha**.
4. Abre `data/glasses.ts` y pega la ficha **antes** del cierre `];` del arreglo.
5. Guarda la foto del marco en `public/glasses/` con el nombre que indica el generador
   (por ejemplo `public/glasses/dlj0049-c1.jpg`).
6. Sube los cambios a GitHub. Vercel publica el catálogo actualizado solo.

### Reglas de las fichas

| Campo | Qué es |
| --- | --- |
| `codigo` | Código único visible, ej. `DLJ0049 C-1`. No se puede repetir. |
| `categoria` | `Para ellas`, `Para ellos`, `Infantil` o `Unisex`. Decide bajo qué banner aparece. |
| `forma` | `rectangulo`, `gato`, `circulo` o `mariposa`. Decide el ícono de "Modelo". |
| `tamano` | Ancho del lente - puente - varilla en mm, ej. `53-17-145`. |
| `color` | `nombre` y `desde`; agrega `hasta` si el armazón es degradado. |
| `estado` | `Disponible` o `Reservado` (el botón de solicitud se desactiva). |
| `imagen` | Ruta de la foto dentro de `public/`, ej. `/glasses/dlj0049-c1.jpg`. |

- **Marcar un marco como entregado:** bórralo de `data/glasses.ts` y súmalo al contador
  `entregados` en `data/impact.ts`.
- **Fotos:** usa una vista frontal sobre fondo blanco, en proporción 16:9 (por ejemplo 1280×720).
  Las imágenes que hay ahora son ilustraciones de ejemplo.
- La categoría **Infantil** aparece sola en cuanto agregues un marco con esa categoría.

## 3. Cambiar textos, contacto y cifras

| Qué | Dónde |
| --- | --- |
| Nombre, eslogan, descripción, número de WhatsApp, menú | `config/site.ts` |
| Cifra de "Marcos entregados" | `data/impact.ts` (los "disponibles" se calculan solos) |
| Opciones y requisitos del formulario de donación | `data/donation.ts` |
| Mensajes que se envían por WhatsApp | `utils/whatsapp.ts` |
| Colores y tipografías | `app/globals.css` (bloque `@theme`) |

## 4. Panel de administración (`/admin`)

Es un generador de fichas: no guarda nada, solo arma el texto para pegar.
Está oculto del menú, fuera de Google y protegido así:

- **En tu computador** (`npm run dev`): abre sin contraseña.
- **En la web publicada**:
  - Sin `ADMIN_PASSWORD`: la ruta no existe (responde 404).
  - Con `ADMIN_PASSWORD` definida en Vercel: el navegador pide contraseña
    (usuario: cualquiera; contraseña: la que definiste).

## 5. Publicar en Vercel

1. Sube el proyecto a GitHub y conéctalo en [vercel.com/new](https://vercel.com/new).
   Vercel detecta Next.js: no cambies nada y pulsa **Deploy**.
2. En **Settings → Environment Variables** agrega (ver `.env.example`):
   - `NEXT_PUBLIC_SITE_URL`: la dirección pública (ej. `https://banco-de-lentes.vercel.app`).
   - `ADMIN_PASSWORD`: solo si quieres usar `/admin` en la web publicada.
3. Cada `git push` a `main` publica una versión nueva automáticamente.

## 6. Estructura

```
app/            Páginas, SEO (robots, sitemap, imagen para compartir) y /admin
components/     layout/ · sections/ · catalog/ · donate/ · admin/ · ui/
config/site.ts  Datos centrales del proyecto y WhatsApp
data/           glasses.ts (inventario) · categories.ts · donation.ts · impact.ts
types/          Tipos de TypeScript
utils/          Mensajes de WhatsApp, búsqueda, helpers
proxy.ts        Protección de /admin
public/glasses/ Fotos de los marcos
```

## 7. Accesibilidad

Pensada para personas con problemas de visión:

- Texto base de 18 px, contraste de color de nivel AA (verificado) y foco visible con teclado.
- Todo se puede usar solo con teclado; hay enlace "Saltar al contenido".
- Áreas táctiles de al menos 44 px, formularios con etiquetas y errores en español.
- Respeta la preferencia "reducir movimiento" del sistema.
- Auditoría automática con axe-core: 0 violaciones en la portada y en `/admin`.
