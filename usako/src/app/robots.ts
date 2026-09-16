import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/paiement", "/soutien", "/api/"],
    },
    sitemap: "https://usako.fr/sitemap.xml",
    host: "https://usako.fr",
  };
}
