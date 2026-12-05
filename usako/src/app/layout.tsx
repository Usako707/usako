import type { Metadata } from "next";
import { Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/app/_components/Footer";
import { CookieBanner } from "@/app/_components/CookieBanner";
import { GoogleAnalytics } from "@/app/_components/GoogleAnalytics";
import { JsonLd } from "@/app/_components/JsonLd";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  professionalServiceJsonLd,
  websiteJsonLd,
} from "@/lib/site";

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

export const metadata: Metadata = {
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Usako, création de sites web sur mesure à Annecy et Sillingy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      // Le defilement doux est voulu. Sans cet attribut, Next avertit qu'il ne
      // peut pas savoir s'il doit le desactiver pendant les changements de page.
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${spaceGrotesk.variable}`}
    >
      <body className="antialiased bg-gradient-to-br from-[#070b14] via-[#0b1424] to-[#0b1c30] text-slate-100">
        <JsonLd data={professionalServiceJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <div className="min-h-screen bg-[radial-gradient(circle_at_16%_18%,rgba(92,225,255,0.16),transparent_32%),radial-gradient(circle_at_82%_12%,rgba(92,225,255,0.12),transparent_28%),radial-gradient(circle_at_50%_88%,rgba(92,225,255,0.08),transparent_34%)]">
          {children}
          <Footer />
          <CookieBanner />
          <GoogleAnalytics />
        </div>
      </body>
    </html>
  );
}
