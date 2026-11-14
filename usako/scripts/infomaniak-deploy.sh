#!/usr/bin/env bash
# Deploiement leger sur le serveur Infomaniak, lance par le bouton Build.
#
# Clone : /srv/customer/sites/usako-repo (clone partiel, blob:none, origin en
# SSH avec une cle de deploiement). Dossier d'execution : usako-repo/usako.
# Commande Build du Manager (une ligne) :
#   cd /srv/customer/sites/usako-repo && export GIT_SSH_COMMAND="ssh -i /srv/customer/.ssh/id_ed25519_usako -o IdentitiesOnly=yes" && git pull --ff-only && cd usako && bash scripts/infomaniak-deploy.sh
# Commande d'execution (inchangee) :
#   UPLOADS_DIR=/srv/customer/sites/usako-uploads npm start
#
# Le build Next ne tourne plus ici : le site n'a droit qu'a environ 950 Mo
# et 1 processeur, trop peu pour Next 16.4. GitHub Actions construit main
# et publie le dossier usako/.next sur la branche dist (publish-dist.yml).
# Ce script :
#   1. attend que dist corresponde au commit du clone (HEAD) ;
#   2. relance npm ci seulement si package-lock.json a change ;
#   3. prisma generate puis prisma migrate deploy (comme l'ancienne commande) ;
#   4. remplace .next par celui de dist (le cache d'images est garde).
# .env, node_modules, les uploads et les autres fichiers non suivis restent en place.
# Il ne redemarre pas Node : bouton Redemarrer du Manager ensuite.
#
# Reglages (variables d'environnement, facultatives) :
#   DIST_BRANCH=dist            branche a recuperer
#   DEPLOY_WAIT_SECONDS=180     attente maximale de dist si Actions n'a pas fini
#   DEPLOY_FORCE_NPM_CI=1       forcer npm ci
#   DEPLOY_SKIP_MIGRATE=1       ne pas lancer prisma migrate deploy
#   DEPLOY_SSH_KEY=...          cle SSH si GIT_SSH_COMMAND n'est pas exporte
#                               (defaut /srv/customer/.ssh/id_ed25519_usako)
set -euo pipefail

# Acces SSH au depot pour git fetch : GIT_SSH_COMMAND exporte par la commande
# Build, sinon la cle de deploiement du serveur si elle existe.
DEPLOY_SSH_KEY="${DEPLOY_SSH_KEY:-/srv/customer/.ssh/id_ed25519_usako}"
if [[ -z "${GIT_SSH_COMMAND:-}" && -f "$DEPLOY_SSH_KEY" ]]; then
  export GIT_SSH_COMMAND="ssh -i $DEPLOY_SSH_KEY -o IdentitiesOnly=yes"
fi

APP="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_BRANCH="${DIST_BRANCH:-dist}"
WAIT_SECONDS="${DEPLOY_WAIT_SECONDS:-180}"
LOG_DIR="$APP/.deploy-logs"
mkdir -p "$LOG_DIR"
LOG_FILE="$LOG_DIR/deploy-$(date +%Y%m%d-%H%M%S).log"
ln -sfn "$(basename "$LOG_FILE")" "$LOG_DIR/latest.log"
exec > >(tee -a "$LOG_FILE") 2>&1
# Garder les 20 derniers journaux.
find "$LOG_DIR" -maxdepth 1 -name "deploy-*.log" -printf "%T@ %p\n" | sort -rn | tail -n +21 | cut -d" " -f2- | xargs -r rm -f

START=$(date +%s)
log() { printf '[%s +%ss] %s\n' "$(date +%H:%M:%S)" "$(( $(date +%s) - START ))" "$*"; }
die() { log "ECHEC: $*"; log "Le .next en ligne n'est remplace qu'a la derniere etape : il reste celui d'avant."; exit 1; }

cd "$APP"
[[ -f package.json ]] || die "pas de package.json dans $APP"
GIT_DIR="$(git rev-parse --absolute-git-dir 2>/dev/null)" || die "pas de depot git autour de $APP"
# Racine du depot (parent de usako/) : git archive lit les chemins relatifs
# au dossier courant, et dans dist le build est a la racine.
REPO_ROOT="$(git rev-parse --show-toplevel)"
[[ -f .env || -f .env.local || -f .env.production ]] || log "attention: pas de .env dans $APP"

exec 9>"$GIT_DIR/infomaniak-deploy.lock"
flock -n 9 || die "un deploiement est deja en cours"

HEAD_SHA="$(git rev-parse HEAD)"
log "node $(node -v), dossier $APP"
log "code: $(git log -1 --format='%h %s' HEAD)"

# Clone partiel (blob:none) : un fetch normal ne rapatrie pas les fichiers,
# et git archive les demanderait un par un (une connexion SSH chacun). On
# demande donc les fichiers de dist dans le meme fetch (filtre blob:limit qui
# remplace blob:none), puis on complete en un seul lot s'il en manque.
PARTIAL=0
[[ "$(git config --get remote.origin.promisor || true)" == "true" ]] && PARTIAL=1

fetch_dist() {
  local filter=()
  (( PARTIAL )) && filter=(--filter=blob:limit=1g)
  timeout 300 git fetch --quiet --no-tags ${filter[@]+"${filter[@]}"} origin "+refs/heads/${DIST_BRANCH}:refs/remotes/origin/${DIST_BRANCH}"
}

complete_dist_blobs() {
  (( PARTIAL )) || return 0
  local missing
  missing="$(git rev-list --objects --missing=print "refs/remotes/origin/${DIST_BRANCH}" | sed -n 's/^?//p')"
  [[ -z "$missing" ]] && return 0
  log "clone partiel : $(printf '%s\n' "$missing" | wc -l) fichier(s) de dist a rapatrier"
  printf '%s\n' "$missing" | timeout 300 git -c fetch.negotiationAlgorithm=noop fetch --quiet \
    --no-tags --no-write-fetch-head --recurse-submodules=no --filter=blob:none --stdin origin
  missing="$(git rev-list --objects --missing=print "refs/remotes/origin/${DIST_BRANCH}" | sed -n 's/^?//p')"
  [[ -z "$missing" ]]
}

dist_source() {
  git show "refs/remotes/origin/${DIST_BRANCH}:DIST_SOURCE" 2>/dev/null | tr -d '\n'
}

# 1. dist doit venir exactement du commit du clone.
fetch_dist || die "git fetch origin ${DIST_BRANCH} impossible"
DIST_SHA="$(dist_source)"
while [[ "$DIST_SHA" != "$HEAD_SHA" ]]; do
  if (( $(date +%s) - START >= WAIT_SECONDS )); then
    die "dist vient de ${DIST_SHA:0:12}, le code est sur ${HEAD_SHA:0:12}. GitHub Actions n'a pas encore publie ce commit (onglet Actions du depot). Relancer Build quand il est vert."
  fi
  log "dist (${DIST_SHA:0:12}) pas encore a jour pour ${HEAD_SHA:0:12}, nouvel essai dans 15 s"
  sleep 15
  fetch_dist || die "git fetch origin ${DIST_BRANCH} impossible"
  DIST_SHA="$(dist_source)"
done
log "dist: $(git log -1 --format='%h %s' "refs/remotes/origin/${DIST_BRANCH}")"
complete_dist_blobs || die "fichiers de ${DIST_BRANCH} incomplets (clone partiel)"

# 2. Dependances : npm ci seulement si le lock a change.
LOCK_SHA="$(sha256sum package-lock.json | cut -d' ' -f1)"
DIST_LOCK="$(git show "refs/remotes/origin/${DIST_BRANCH}:DIST_LOCK_SHA256" 2>/dev/null | tr -d '\n')"
[[ "$DIST_LOCK" == "$LOCK_SHA" ]] || die "package-lock.json du clone different de celui du build"
STAMP="node_modules/.deploy-lock-sha256"
if [[ "${DEPLOY_FORCE_NPM_CI:-}" == "1" || ! -f "$STAMP" || "$(cat "$STAMP")" != "$LOCK_SHA" ]]; then
  log "npm ci (package-lock.json a change ou premier deploiement)"
  # Cache npm vide et jetable : avec un cache deja rempli, npm ci lit les
  # paquets en parallele depuis le disque et depasse 1 Go (tue par la limite
  # du site). En telechargeant, il reste sous la limite.
  NPM_TMP_CACHE="$APP/.deploy-npm-cache"
  rm -rf "$NPM_TMP_CACHE"
  npm ci --no-audit --no-fund --maxsockets=3 --cache="$NPM_TMP_CACHE" || { rm -rf "$NPM_TMP_CACHE"; die "npm ci"; }
  rm -rf "$NPM_TMP_CACHE"
  printf '%s\n' "$LOCK_SHA" > "$STAMP"
else
  log "dependances deja a jour, npm ci saute"
fi

# 3. Prisma, comme l'ancienne commande Build.
log "prisma generate"
npx prisma generate || die "prisma generate"
if [[ "${DEPLOY_SKIP_MIGRATE:-}" != "1" ]]; then
  log "prisma migrate deploy"
  npx prisma migrate deploy || die "prisma migrate deploy"
fi

# 4. Echange de .next. Dans dist, le build est a la racine (.next/).
NEW="$APP/.next.deploy-new"
OLD="$APP/.next.deploy-old"
rm -rf "$NEW" "$OLD"
mkdir -p "$NEW"
log "extraction de ${DIST_BRANCH}"
git -C "$REPO_ROOT" archive "refs/remotes/origin/${DIST_BRANCH}" .next | tar -x -C "$NEW" || die "extraction de ${DIST_BRANCH}"
[[ -s "$NEW/.next/BUILD_ID" ]] || die "BUILD_ID absent du dist"
printf '%s\n' "$HEAD_SHA" > "$NEW/.next/DIST_SOURCE"
if [[ -d .next ]]; then
  mv .next "$OLD"
  [[ -d "$OLD/cache" ]] && mv "$OLD/cache" "$NEW/.next/cache"
fi
mv "$NEW/.next" .next
rm -rf "$NEW" "$OLD"
log "nouveau .next en place (BUILD_ID $(cat .next/BUILD_ID))"

cat <<TXT

============================================================
Deploiement termine en $(( $(date +%s) - START )) s.
Code et build : ${HEAD_SHA:0:12}
Redemarrer Node dans le Manager Infomaniak (bouton Redemarrer).
Journal : $LOG_FILE
============================================================
TXT
