import { NextResponse } from "next/server";
import { isAuthenticated } from "../../../../lib/auth";

export const runtime = "nodejs";

// Dit au navigateur si LE VISITEUR LUI-MEME est connecte en administration.
// Ne renseigne sur personne d'autre et ne renvoie aucune donnee.
//
// Repond toujours 200, jamais 401 : un 401 s'inscrit comme une erreur dans la
// console de tous les visiteurs, ce que Lighthouse compte contre le site. La
// version precedente interrogeait /api/admin/clients pour ca, ce qui produisait
// une erreur sur chaque page vue, et telechargeait toute la liste des clients
// quand l'administratrice etait connectee.
export async function GET() {
  return NextResponse.json(
    { admin: await isAuthenticated() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
