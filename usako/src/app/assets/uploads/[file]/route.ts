import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { dossierUploads, TYPES_SERVIS } from "@/lib/uploads";

export const runtime = "nodejs";

// Sert les images de l'administration depuis un dossier hors du depot.
// L'URL reste /assets/uploads/<fichier>, identique a celle enregistree en
// base avant ce changement : aucune migration de donnees n'est necessaire.

// Un seul segment de chemin, sans separateur ni point-point possible.
const NOM_VALIDE = /^[A-Za-z0-9._-]+$/;

function introuvable() {
  return new NextResponse("Not found", { status: 404 });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;

  if (!file || !NOM_VALIDE.test(file) || file.includes("..")) {
    return introuvable();
  }

  const type = TYPES_SERVIS[path.extname(file).toLowerCase()];
  if (!type) {
    return introuvable();
  }

  const racine = dossierUploads();
  const chemin = path.resolve(racine, file);

  // Deuxieme rideau : on verifie que le chemin resolu reste bien dans le
  // dossier autorise, meme si la validation du nom avait laisse passer
  // quelque chose.
  if (chemin !== path.join(racine, file)) {
    return introuvable();
  }

  try {
    const contenu = await readFile(chemin);
    return new NextResponse(new Uint8Array(contenu), {
      headers: {
        "Content-Type": type,
        // Les noms sont uniques (horodatage + aleatoire), le contenu ne
        // change jamais pour un nom donne.
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return introuvable();
  }
}
