import path from "path";
import type { NextConfig } from "next";

// Le depot contient plusieurs projets (usako/ et backend/). Sans cette racine
// explicite, Next remonte au-dessus et cherche les dependances dans
// E:\Dev\Code\Usako, ou il n'y a pas de node_modules. C'est ce qui produisait
// "Can't resolve 'tailwindcss'" en developpement.
const RACINE = path.join(__dirname);

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["usako.fr", "www.usako.fr"],
  // Racine du projet, pour le build comme pour le serveur de developpement.
  outputFileTracingRoot: RACINE,
  turbopack: { root: RACINE },
  images: {
    // Next 16 n'autorise que les qualites declarees ici. L'image du hero est
    // en 85 : au-dela de 75 la difference se voit sur une grande surface.
    qualities: [75, 85],
  },
  // Limit parallel workers to avoid hitting Infomaniak's per-user process quota
  // (Next.js auto-detects 63 CPUs but the OS refuses to spawn that many → EAGAIN).
  experimental: {
    workerThreads: false,
    cpus: 2,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // Rubrique /articles en test : pas d'indexation, en plus de la balise
      // meta robots posee par src/app/articles/layout.tsx.
      {
        source: "/articles",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/articles/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // www.usako.fr redirige en 301 vers https://usako.fr, en conservant
      // le chemin et la query (Next les transmet automatiquement). On fixe
      // statusCode 301 plutot que permanent: true (308) : Google traite les
      // deux de la meme facon, un 301 reste le signal canonique habituel.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.usako.fr" }],
        destination: "https://usako.fr/:path*",
        statusCode: 301,
      },
      // L'ancienne page /soutien est devenue /paiement. Les liens de paiement deja
      // envoyes a des clients pointent encore vers /soutien : Next transmet la
      // query string automatiquement, donc le jeton ?ref= est conserve.
      {
        source: "/soutien",
        destination: "/paiement",
        permanent: true,
      },
      // Les deux pages locales ont ete retirees le 22/09/2026 : elles
      // visaient la TPE d'Annecy et de Sillingy, un marche abandonne, et
      // deux pages quasi identiques a un mot pres sont des pages satellites
      // aux yeux de Google. Le contenu local vit desormais sur l'accueil.
      {
        source: "/creation-site-internet-annecy",
        destination: "/",
        permanent: true,
      },
      {
        source: "/creation-site-internet-sillingy",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
