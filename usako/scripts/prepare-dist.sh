#!/usr/bin/env bash
# Rassemble le build Next dans un dossier pret pour la branche dist.
# Usage : bash scripts/prepare-dist.sh <dossier-sortie>
# (lance depuis usako/, apres npm run build)
#
# Contenu :
#   .next/              build complet, sans .next/cache ni les traces,
#                       sans les pages ISR prerendues sans base (voir
#                       scripts/strip-isr-prerender.mjs)
#   DIST_SOURCE         SHA du commit main construit
#   DIST_LOCK_SHA256    empreinte de usako/package-lock.json au moment du build
# Le serveur garde son clone de main (code, node_modules, .env) et ne
# remplace que usako/.next. Voir scripts/infomaniak-deploy.sh.
set -euo pipefail

OUT="${1:?usage: prepare-dist.sh <dossier-sortie>}"
APP="$(cd "$(dirname "$0")/.." && pwd)"
cd "$APP"

[[ -f .next/BUILD_ID ]] || { echo "pas de .next/BUILD_ID : lancer npm run build avant" >&2; exit 1; }

SHA="${GITHUB_SHA:-$(git rev-parse HEAD)}"

rm -rf "$OUT"
mkdir -p "$OUT"
tar -C "$APP" \
  --exclude='.next/cache' \
  --exclude='.next/trace' \
  --exclude='.next/trace-build' \
  --exclude='.next/diagnostics' \
  -cf - .next | tar -C "$OUT" -xf -

node scripts/strip-isr-prerender.mjs "$OUT/.next"

printf '%s\n' "$SHA" > "$OUT/DIST_SOURCE"
sha256sum package-lock.json | cut -d' ' -f1 > "$OUT/DIST_LOCK_SHA256"

# Le build ne doit pas embarquer de .env ni de secret serveur.
if [[ -n "$(find "$OUT" -name '.env*' -print -quit)" ]]; then
  echo ".env present dans le dist, refus" >&2
  exit 1
fi

echo "dist pret dans $OUT (source ${SHA:0:12}, $(du -sh "$OUT" | cut -f1))"
