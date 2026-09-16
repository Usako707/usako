import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/paiement", "/soutien", "/api/"],
    },
    // Le llms.txt vit a /llms.txt, c'est la convention et les outils l'y
    // cherchent directement. Il n'a pas sa place dans le champ Sitemap, qui
    // est reserve aux sitemaps XML.
    sitemap: "https://usako.fr/sitemap.xml",
    host: "https://usako.fr",
  };
}
