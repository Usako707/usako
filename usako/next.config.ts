import type { NextConfig } from "next";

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
    ];
  },
  // L'ancienne page /soutien est devenue /paiement. Les liens de paiement deja
  // envoyes a des clients pointent encore vers /soutien : Next transmet la
  // query string automatiquement, donc le jeton ?ref= est conserve.
  async redirects() {
    return [
      {
        source: "/soutien",
        destination: "/paiement",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
