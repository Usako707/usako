import type { Metadata } from "next";
import { Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";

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
  title: "Deux intelligences. Une seule vision.",
  description:
    "Landing page de co-création web : créatrice humaine + IA Lumi, design et développement sur-mesure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${sora.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased bg-gradient-to-br from-[#0B0A18] via-[#120F26] to-[#1E1140] text-slate-100">
        <div className="min-h-screen bg-[radial-gradient(circle_at_20%_20%,rgba(164,92,255,0.16),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(92,225,255,0.12),transparent_28%),radial-gradient(circle_at_50%_90%,rgba(255,122,182,0.12),transparent_32%)]">
          {children}
        </div>
      </body>
    </html>
  );
}
