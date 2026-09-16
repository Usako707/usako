import path from "path";

/**
 * Dossier ou sont stockees les images envoyees depuis l'administration.
 *
 * Volontairement HORS de public/ et hors du depot, pour deux raisons :
 *  - Next ne sert que les fichiers presents dans public/ AU MOMENT DU BUILD.
 *    Un fichier ecrit a l'execution y est invisible, meme s'il est sur le
 *    disque. C'etait la cause des images en 404 dans l'administration.
 *  - Chaque deploiement reconstruit le depot. Un dossier externe y survit.
 *
 * En production, definir UPLOADS_DIR dans le panneau d'hebergement, par
 * exemple /srv/customer/sites/usako-uploads. En local, le dossier uploads/
 * a la racine du projet suffit (il est ignore par git).
 */
export function dossierUploads(): string {
  const configure = process.env.UPLOADS_DIR?.trim();
  if (configure) {
    return path.resolve(configure);
  }
  return path.join(process.cwd(), "uploads");
}

/** Extensions servies publiquement, et leur type MIME. */
export const TYPES_SERVIS: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

/** Prefixe public des images. Doit rester identique aux URL deja en base. */
export const PREFIXE_PUBLIC = "/assets/uploads";
