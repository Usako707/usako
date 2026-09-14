import Link from "next/link";

import { OffersSection } from "@/app/_components/home/OffersSection";
import { PageShell } from "@/app/_components/PageShell";
import { JsonLd } from "@/app/_components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Offres et tarifs",
  description:
    "Landing page dès 850 €, site vitrine dès 1 750 €, e-commerce dès 3 800 €. Sites Next.js à Annecy, Sillingy, en Haute-Savoie — et à distance en France.",
  path: "/offres",
});

export default function OffresPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Offres", path: "/offres" },
        ])}
      />
      <main className="mx-auto mt-14 max-w-6xl space-y-10">
        <header className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
            offres
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">
            Offres de création de site,{" "}
            <span className="text-[#5ce1ff]">Annecy et Sillingy</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-300/80">
            Landing page, site vitrine ou e-commerce — design et développement
            Next.js, livrés par une créatrice web basée à Sillingy. Même cadre
            pour un projet local (Annecy, agglo) ou à distance.
          </p>
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff]"
          >
            Demander un cadre de prix
          </Link>
        </header>

        <OffersSection showIntro={false} />

        <p className="text-sm text-slate-300/70">
          Vous cherchez surtout une page locale ?{" "}
          <Link
            href="/creation-site-internet-annecy"
            className="text-[#5ce1ff] underline underline-offset-2 hover:text-[#7fe7ff]"
          >
            Création de site à Annecy
          </Link>
          {" · "}
          <Link
            href="/creation-site-internet-sillingy"
            className="text-[#5ce1ff] underline underline-offset-2 hover:text-[#7fe7ff]"
          >
            Création de site à Sillingy
          </Link>
          .
        </p>
      </main>
    </PageShell>
  );
}
