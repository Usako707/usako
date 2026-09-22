import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Barriere par defaut sur tout /admin. Fichier nomme proxy.ts : Next 16 a
// renomme la convention middleware, pour eviter la confusion avec Express. : sans jeton valide, on renvoie vers la
// page de connexion. Les routes /api/admin/* gardent leur propre controle
// isAuthenticated(), ce middleware est un second rideau, pas un remplacement.
//
// Volontairement autonome : lib/auth.ts importe next/headers, qui n'existe pas
// dans le runtime Edge du middleware. On revalide donc le jeton ici avec jose,
// qui lui fonctionne des deux cotes.

const ADMIN_COOKIE_NAME = "admin-token";
const LOGIN_PATH = "/admin/login";

async function jetonValide(token: string | undefined): Promise<boolean> {
  if (!token) return false;

  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    // Secret absent ou trop court : on refuse plutot que de laisser passer.
    return false;
  }

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret),
      { algorithms: ["HS256"] },
    );
    return payload.role === "ADMIN";
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const connecte = await jetonValide(
    request.cookies.get(ADMIN_COOKIE_NAME)?.value,
  );

  // Deja connecte et on arrive sur la page de connexion : on va au tableau de bord.
  if (pathname === LOGIN_PATH) {
    if (connecte) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (connecte) {
    return NextResponse.next();
  }

  const redirection = new URL(LOGIN_PATH, request.url);
  redirection.searchParams.set("from", pathname + search);
  return NextResponse.redirect(redirection);
}

export const config = {
  // Ne couvre que les PAGES d'administration. Les routes /api/admin/* ne
  // correspondent pas a ce motif et conservent leur controle interne.
  matcher: ["/admin/:path*"],
};
