// Retire du build les pages ISR (revalidate) prerendues sans base de donnees.
// Usage : node scripts/strip-isr-prerender.mjs [dossier .next]
//
// Sur GitHub Actions, le build n'a pas acces a la base MySQL du serveur :
// /realisations et /llms.txt (revalidate = 3600) seraient prerendus avec une
// liste de realisations vide, et servis tels quels pendant une heure apres
// chaque mise en ligne. En retirant ces fichiers prerendus, Next genere la
// page a la premiere visite apres le redemarrage, avec la vraie base, puis
// la garde en cache une heure comme avant (verifie : MISS puis HIT).
// Les pages statiques (revalidate false) ne sont pas touchees.
import fs from "node:fs";
import path from "node:path";

const nextDir = path.resolve(process.argv[2] ?? ".next");
const manifestPath = path.join(nextDir, "prerender-manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

const isrRoutes = Object.entries(manifest.routes ?? {})
  .filter(([, route]) => typeof route.initialRevalidateSeconds === "number")
  .map(([route]) => route);

const EXTENSIONS = [".html", ".rsc", ".meta", ".body", ".segments"];

// Dossiers ou Next 16 range les sorties prerendues :
//   .next/server/app/<route>.*
//   .next/server/route-cache/<TYPE>/<empreinte>/$/<route>.*
function outputDirs() {
  const dirs = [path.join(nextDir, "server", "app")];
  const routeCache = path.join(nextDir, "server", "route-cache");
  if (fs.existsSync(routeCache)) {
    for (const type of fs.readdirSync(routeCache)) {
      const typeDir = path.join(routeCache, type);
      if (!fs.statSync(typeDir).isDirectory()) continue;
      for (const hash of fs.readdirSync(typeDir)) {
        const dollar = path.join(typeDir, hash, "$");
        if (fs.existsSync(dollar)) dirs.push(dollar);
      }
    }
  }
  return dirs;
}

const dirs = outputDirs();
let total = 0;
for (const route of isrRoutes) {
  const base = route === "/" ? "index" : route.replace(/^\//, "");
  let removed = 0;
  for (const dir of dirs) {
    for (const ext of EXTENSIONS) {
      const target = path.join(dir, base + ext);
      if (!target.startsWith(dir + path.sep)) continue;
      if (fs.existsSync(target)) {
        fs.rmSync(target, { recursive: true, force: true });
        removed += 1;
      }
    }
  }
  total += removed;
  console.log(`ISR ${route} : ${removed} fichier(s) prerendu(s) retire(s)`);
  if (removed === 0) {
    console.warn(`attention : aucun fichier prerendu trouve pour ${route}`);
  }
}
console.log(`${isrRoutes.length} page(s) ISR, ${total} fichier(s) retire(s)`);
