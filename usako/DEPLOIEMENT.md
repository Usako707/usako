# Deploiement usako.fr (Infomaniak)

## Build sur GitHub Actions, branche dist (comme UsakoSchool et PixelSecret)

Le site Node d'Infomaniak n'a droit qu'a environ 950 Mo de memoire et 1
processeur (limite cgroup du site, meme sur le serveur cloud de 12 Go).
`next build` de Next 16.4 ne tient pas dedans.

Le build se fait donc sur GitHub :

1. Un push sur `main` lance `.github/workflows/publish-dist.yml` (a la racine
   du depot) : `npm ci`, `prisma generate`, `npm run build` dans `usako/`.
2. Le dossier `usako/.next` (sans `.next/cache`) est publie a la racine de la
   branche `dist`, en un seul commit pousse en force, avec le SHA de main dans
   `DIST_SOURCE`. Les pages ISR qui lisent la base (`/realisations`,
   `/llms.txt`) sont retirees du dist : sans base sur GitHub elles seraient
   vides. Next les genere a la premiere visite apres le redemarrage, avec la
   vraie base, puis les garde une heure en cache comme avant.
3. Sur Infomaniak (dossier d'execution `./usako`), le bouton Build lance :

   ```bash
   git pull --ff-only && bash scripts/infomaniak-deploy.sh
   ```

   Le script attend que `dist` corresponde au commit du clone (3 minutes au
   plus), relance `npm ci` seulement si `package-lock.json` a change (cache
   npm vide et peu de connexions, pour rester sous la limite memoire), fait
   `prisma generate` et remplace `.next`. Le `.env`, `node_modules` et les
   uploads restent en place. Journal : `usako/.deploy-logs/latest.log`.

4. Bouton Redemarrer dans le Manager. La commande d'execution ne change pas :
   `npm start`.

Variable du depot GitHub (Settings, Secrets and variables, Actions, onglet
Variables), lue au build parce que Next la fige dans le JavaScript du navigateur :

- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (obligatoire) : la meme valeur que dans
  le `.env` du serveur (cle publiable `pk_live_...`, pas un secret).

Aucun secret du serveur (base, Stripe secret, SMTP, JWT, Turnstile) ne va sur
GitHub : ils sont lus au demarrage depuis le `.env` du serveur. Le build GitHub
utilise une fausse `STRIPE_SECRET_KEY`, jamais copiee dans le build.

Si le Build echoue avec "GitHub Actions n'a pas encore publie ce commit",
attendre que le workflow soit vert dans l'onglet Actions, puis relancer Build.
