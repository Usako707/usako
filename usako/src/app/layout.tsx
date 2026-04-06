import type { Metadata } from "next";
import { Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/app/_components/Footer";
import { CookieBanner } from "@/app/_components/CookieBanner";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = "https://usako.fr";

export const metadata: Metadata = {
  title: "Usako - Création de sites web sur mesure",
  description:
    "Développeuse web freelance - sites vitrines, landing pages et e-commerce sur mesure en Next.js. Design, développement et IA.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Usako - Création de sites web sur mesure",
    description:
      "Développeuse web freelance - sites vitrines, landing pages et e-commerce sur mesure en Next.js.",
    url: siteUrl,
    siteName: "Usako",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/assets/img.png",
        width: 1200,
        height: 630,
        alt: "Usako - Création web sur mesure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Usako - Création de sites web sur mesure",
    description:
      "Développeuse web freelance - sites vitrines, landing pages et e-commerce sur mesure.",
    images: ["/assets/img.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${sora.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased bg-gradient-to-br from-[#070b14] via-[#0b1424] to-[#0b1c30] text-slate-100">
        <div className="min-h-screen bg-[radial-gradient(circle_at_16%_18%,rgba(92,225,255,0.16),transparent_32%),radial-gradient(circle_at_82%_12%,rgba(92,225,255,0.12),transparent_28%),radial-gradient(circle_at_50%_88%,rgba(92,225,255,0.08),transparent_34%)]">
          {children}
          <Footer />
          <CookieBanner />
        </div>
      </body>
    </html>
  );
}
