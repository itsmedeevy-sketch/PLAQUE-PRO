import fs from "node:fs";
import path from "node:path";

/**
 * Photos réelles : dépose le fichier dans public/media/ et il est utilisé automatiquement
 * (sinon : spécimen illustratif étiqueté). Côté serveur uniquement.
 *   plaque-auto.(…)  plaque-moto.(…)  plaque-utilitaire.(…)   photos des modèles
 */
export function media(base: string): string | undefined {
  for (const ext of ["jpg", "jpeg", "webp", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "media", `${base}.${ext}`))) return `/media/${base}.${ext}`;
  }
  return undefined;
}
