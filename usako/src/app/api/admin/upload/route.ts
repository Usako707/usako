import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { isAuthenticated } from "../../../../lib/auth";
import { dossierUploads, PREFIXE_PUBLIC } from "../../../../lib/uploads";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const MIME_TO_EXTENSIONS: Record<string, string[]> = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
};

function pickSafeExtension(
  filename: string,
  mimeType: string,
): string | null {
  const allowed = MIME_TO_EXTENSIONS[mimeType];
  if (!allowed) return null;
  const ext = path.extname(filename).toLowerCase();
  if (allowed.includes(ext)) return ext;
  return allowed[0];
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "Aucun fichier." }, { status: 400 });
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "Fichier trop volumineux (max 5 Mo)." },
      { status: 413 },
    );
  }

  if (!MIME_TO_EXTENSIONS[file.type]) {
    return NextResponse.json(
      {
        error:
          "Type de fichier non autorisé. Formats acceptés : JPG, PNG, WebP, GIF.",
      },
      { status: 400 },
    );
  }

  const ext = pickSafeExtension(file.name, file.type);
  if (!ext) {
    return NextResponse.json(
      { error: "Extension de fichier invalide." },
      { status: 400 },
    );
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const random = crypto.randomBytes(6).toString("hex");
  const filename = `work-${Date.now()}-${random}${ext}`;

  // Hors de public/ et hors du depot : Next ne sert pas un fichier ajoute
  // dans public/ apres le build, et chaque deploiement reconstruit le depot.
  // Voir lib/uploads.ts. L'URL publique, elle, ne change pas.
  const uploadDir = dossierUploads();
  await mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, filename);
  await writeFile(filePath, buffer);

  return NextResponse.json({ url: `${PREFIXE_PUBLIC}/${filename}` });
}
