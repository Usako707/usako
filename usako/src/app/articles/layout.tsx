import type { Metadata } from "next";

// Rubrique en test : aucune page sous /articles ne doit etre indexee.
// L'en-tete X-Robots-Tag "noindex, nofollow" est ajoute en plus dans
// next.config.ts. Ne pas bloquer /articles dans robots.txt : les moteurs
// doivent pouvoir lire ce noindex.
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ArticlesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
