# Plan : porter le système de sécurité PixelSecret → Usako.fr

> Doc de plan créé le 2026-06-13. À exécuter dans une session Claude ouverte **dans ce dossier** (`Usako\usako`).
> Objectif : ban IP automatique sur fichiers/URLs sensibles + UA scanners, page admin sécurisée pour lister/débannir.

---

## 1. Référence : le système PixelSecret à adapter

Code source à lire dans l'autre repo `e:\Dev\Code\pixelsecret-history-clean\coloriage-api\` :
- `services/banService.js` — **cœur** : cache mémoire (Map IP + tableau CIDR), refresh DB toutes les 5 min, `isBanned()`, `banIp()`, `unbanIp()`, `listBans()`, whitelist (defaults + `SECURITY_IP_WHITELIST` env). Bans permanents (is_permanent) ou expirables (24h par défaut, purge après 30j RGPD).
- `middlewares/suspicionTracker.js` — **détection** : 
  - `CRITICAL_URL_PATTERNS` (`.env`, `.git/config`, `.git/HEAD`, `wp-login.php`, `wp-admin/`, `xmlrpc.php`, `phpinfo`, `phpmyadmin`, `.aws/credentials`...) → **ban PERMANENT immédiat** + 403
  - `IMMEDIATE_BAN_USER_AGENTS` (sqlmap, nikto, nmap, masscan, nuclei, gobuster, wpscan, ffuf...) → ban permanent immédiat
  - `SUSPICIOUS_URL_PATTERNS` / `SUSPICIOUS_USER_AGENTS` (python-requests, curl, go-http-client) → soft (5 hits/5min avant ban 24h)
  - `track404` : 20 x 404 en 5 min → ban 24h
- `middlewares/banCheck.js` — `isBanned(ip)` → 403, + `getClientIp(req)` (à LIRE pour la logique exacte, pas encore lu)
- `routes/adminSecurityRoutes.js` — API admin (liste + unban)
- `utils/securityLogger.js` — log des events sécu
- `migrations/20260605_create_banned_ips.sql` — schéma table `banned_ips` (id, ip VARCHAR(45), banned_at, expires_at, is_permanent, reason, source enum(auto/manual), banned_by, notes, UNIQUE ip)

---

## 2. Stack Usako.fr (vérifié 2026-06-13)

- **Next.js 16.0.4**, App Router, `runtime = "nodejs"` sur les routes API
- **Prisma** (MySQL) → client dans `src/lib/prisma`
- **Auth admin** : cookie JWT → `src/lib/auth` (`ADMIN_COOKIE_NAME`, `createAdminToken`). Admin = `User` avec `role = ADMIN`. Login : `src/app/api/admin/login/route.ts` (a déjà un rate-limit mémoire 5 essais/15min).
- **getClientIp** : `request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()` (derrière le proxy Infomaniak)
- **Pas de `src/middleware.ts`** actuellement → à créer

---

## 3. Fichiers à créer/modifier

| Fichier | Rôle |
|---|---|
| `prisma/schema.prisma` | Ajouter modèle **`BannedIp`** (mirror de banned_ips) + `npx prisma migrate dev` |
| `src/lib/banService.ts` | Adapter banService.js en TS + Prisma (cache mémoire refresh 5 min, ban/unban/list, whitelist) |
| `src/lib/securityPatterns.ts` | Les regex CRITICAL/SUSPICIOUS URLs + UA (copiées de suspicionTracker.js) |
| `src/middleware.ts` | Détection (URLs critiques + UA scanner) → ban auto + check IP bannie → 403 |
| `src/app/admin/security/page.tsx` | Page admin : liste IP bannies + bouton Débannir (protégée par cookie admin) |
| `src/app/api/admin/security/bans/route.ts` | GET liste + DELETE unban (vérifier le cookie admin via lib/auth) |

---

## 4. ⚠️ LE risque technique à valider EN PREMIER

Le `middleware.ts` Next.js tourne par défaut sur **Edge runtime** → **pas de Prisma/MySQL**.
- Solution : **runtime Node.js pour le middleware** → `experimental.nodeMiddleware: true` dans `next.config.ts` + le middleware en Node. **Récent en Next 16, à TESTER que ça build + tourne sur Infomaniak.**
- **Si ça marche pas** : fallback = faire la détection des patterns (pur JS, OK sur Edge) dans le middleware Edge, mais déléguer le **ban write** + le **check DB** à une route API Node appelée par le middleware (plus de latence, plus complexe). OU faire le check au début de chaque route handler via un helper partagé.

→ **Valider l'approche Node-middleware avant de tout coder.**

---

## 5. Points à ne pas oublier

- **Whitelist de l'IP d'Usako** : ajouter `SECURITY_IP_WHITELIST=<son IP>` dans le `.env` serveur → sinon auto-ban comme sur PixelSecret le 13/06 (curl banni). Inclure aussi 127.0.0.1 / ::1 par défaut.
- **Migration Prisma à lancer SUR le serveur** Infomaniak (pas juste en local) après deploy. Attention au `.env` serveur (DATABASE_URL prod).
- **Whitelister les IP Stripe** (webhooks) si Usako reçoit des webhooks Stripe → sinon risque de bannir Stripe. Vérifier les routes webhook.
- **RGPD** : les IP sont des données perso → expiration 30j (déjà dans le schéma PixelSecret) + base légale intérêt légitime.
- **Le login admin a déjà un rate-limit** → le compléter (pas remplacer).
- **Tester** : simuler un hit sur `/.env` ou un UA `sqlmap` → vérifier ban + 403, puis débannir depuis l'admin.

---

## 6. Ordre d'exécution suggéré

1. Lire les fichiers PixelSecret référencés (banService, suspicionTracker, banCheck, adminSecurityRoutes).
2. Tester d'abord que le **Node middleware** marche sur Usako (petit POC) → valide le risque n°4.
3. Modèle Prisma `BannedIp` + migration.
4. `banService.ts` + `securityPatterns.ts`.
5. `middleware.ts` (détection + check).
6. Page admin + API.
7. Whitelist IP dans `.env` serveur.
8. Deploy + migration serveur + tests.
