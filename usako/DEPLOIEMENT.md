# Deploiement usako.fr (Infomaniak)

## Build sur GitHub Actions, branche dist (comme UsakoSchool et PixelSecret)

Le site Node d'Infomaniak n'a droit qu'a environ 950 Mo de memoire et 1
processeur (limite cgroup du site, meme sur le serveur cloud de 12 Go).
`next build` de Next 16.4 ne tient pas dedans.

Le build se fait donc sur GitHub :

1. Un push sur `main` lance `.github/workflows/publish-dist.yml` (a la racine
   du depot) : `npm ci`, `prisma generate`, `npm run build` dans `usako/`.
   `npm run build` lance `next build --webpack`, pas Turbopack : Turbopack
   reference Prisma par des liens `.next/node_modules/@prisma/client-<empreinte>`
   que l'artefact GitHub ne transporte pas (500 sur toutes les routes Prisma
   le 14/11/2026). `prepare-dist.sh` refuse un build Turbopack.
2. Le dossier `usako/.next` (sans `.next/cache`) est publie a la racine de la
   branche `dist`, en un seul commit pousse en force, avec le SHA de main dans
   `DIST_SOURCE`. Les pages ISR qui lisent la base (`/realisations`,
   `/llms.txt`) sont retirees du dist : sans base sur GitHub elles seraient
   vides. Next les genere a la premiere visite apres le redemarrage, avec la
   vraie base, puis les garde une heure en cache comme avant.
3. Sur Infomaniak, le clone est `/srv/customer/sites/usako-repo` (clone
   partiel `blob:none`, origin en SSH avec la cle de deploiement) et le dossier
   d'execution est `usako-repo/usako`. Commande Build (une seule ligne) :

   ```bash
   cd /srv/customer/sites/usako-repo && export GIT_SSH_COMMAND="ssh -i /srv/customer/.ssh/id_ed25519_usako -o IdentitiesOnly=yes" && git pull --ff-only && cd usako && bash scripts/infomaniak-deploy.sh
   ```

   Le script attend que `dist` corresponde au commit du clone (3 minutes au
   plus), rapatrie les fichiers de `dist` en un seul fetch (clone partiel),
   relance `npm ci` seulement si `package-lock.json` a change (cache npm vide
   et peu de connexions, pour rester sous la limite memoire), fait
   `prisma generate` puis `prisma migrate deploy` (comme avant), et remplace
   `.next`. Le `.env`, `node_modules` et les uploads restent en place.
   Journal : `usako/.deploy-logs/latest.log`.
   Si `GIT_SSH_COMMAND` n'est pas exporte, le script prend la cle
   `/srv/customer/.ssh/id_ed25519_usako` si elle existe.

4. Bouton Redemarrer dans le Manager. La commande d'execution ne change pas :
   `UPLOADS_DIR=/srv/customer/sites/usako-uploads npm start`.

Variable du depot GitHub (Settings, Secrets and variables, Actions, onglet
Variables), lue au build parce que Next la fige dans le JavaScript du navigateur :

- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (obligatoire) : la meme valeur que dans
  le `.env` du serveur (cle publiable `pk_live_...`, pas un secret).

Aucun secret du serveur (base, Stripe secret, SMTP, JWT, Turnstile) ne va sur
GitHub : ils sont lus au demarrage depuis le `.env` du serveur. Le build GitHub
utilise une fausse `STRIPE_SECRET_KEY`, jamais copiee dans le build.

Si le Build echoue avec "GitHub Actions n'a pas encore publie ce commit",
attendre que le workflow soit vert dans l'onglet Actions, puis relancer Build.
