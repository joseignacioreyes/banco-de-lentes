import { NextResponse, type NextRequest } from "next/server";

/**
 * Protege /admin de forma sencilla:
 * - Con ADMIN_PASSWORD definida: pide usuario (cualquiera) y esa contraseña.
 * - Sin ADMIN_PASSWORD: solo se puede usar en tu computador (desarrollo);
 *   en la web publicada responde "no encontrado".
 */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function passwordFrom(header: string | null): string | null {
  if (!header?.startsWith("Basic ")) return null;
  try {
    const bytes = Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);
    return decoded.slice(decoded.indexOf(":") + 1);
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    if (process.env.NODE_ENV === "production") {
      return new NextResponse("No encontrado", { status: 404 });
    }
    return NextResponse.next();
  }

  const given = passwordFrom(request.headers.get("authorization"));
  if (given !== null && safeEqual(given, expected)) return NextResponse.next();

  return new NextResponse("Se requiere contraseña", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Banco de Lentes · Administración", charset="UTF-8"' },
  });
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
