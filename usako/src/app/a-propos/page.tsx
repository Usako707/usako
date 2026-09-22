import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HomeHeader } from "@/app/_components/home/HomeHeader";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "À propos",
  description:
    "Usako, développeuse web full-stack à Sillingy. Applications Symfony et Next.js sur mesure pour Annecy, la Haute-Savoie et des clients à distance. Pas de templates, du code pensé pour durer.",
  path: "/a-propos",
});

export default function AProposPage() {
  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halo left-[-6%] top-10 h-56 w-56 bg-[#5ce1ff33]" />
      </div>

      <HomeHeader />

      <main className="mx-auto mt-14 max-w-3xl space-y-16">
        <header className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
            à propos
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">
            Je m&apos;appelle Usako.
          </h1>
          <p className="text-slate-300/70">
            Développeuse web full-stack, basée à Sillingy (Haute-Savoie), et à
            distance partout en France.
          </p>
        </header>

        <div className="space-y-8 text-lg leading-relaxed text-slate-300/85">
          <p>
            Je conçois et développe des sites et des applications sur mesure,
            en{" "}
            <span className="text-white">Symfony, PHP, React et Next.js</span>,
            pour les indépendants et les entreprises d&apos;Annecy, de Sillingy
            et plus largement de Haute-Savoie, et à distance partout ailleurs.
          </p>

          <p>
            Une vitrine, une boutique en ligne, ou une véritable application
            métier : espace client sécurisé, back-office pour gérer vos
            contenus vous-même, paiement en ligne, gestion documentaire. J&apos;ai
            livré des applications de ce type pour un photographe
            professionnel et pour une boutique de création, et elles tournent
            aujourd&apos;hui en production.
          </p>

          <p>
            Pas de templates, pas de sites génériques. Chaque projet est
            développé spécifiquement pour vous, avec du{" "}
            <span className="text-white">
              code propre, rapide et pensé pour durer
            </span>
            . Titre professionnel RNCP de développeur web, et formation
            continue depuis 2020.
          </p>

          <p>
            Je travaille uniquement par message, je suis réactive et
            transparente. Comme la plupart des développeurs aujourd&apos;hui,
            je m&apos;appuie sur des outils d&apos;intelligence artificielle
            pour aller plus vite. Ce que vous recevez reste conçu, relu et
            assumé par moi.
          </p>

          <p>
            Je livre des sites dont vous êtes propriétaire à 100 % (code source
            inclus) et je reste disponible après la livraison.
          </p>
        </div>

        <div className="glass-card rounded-3xl border border-white/10 p-8 shadow-xl shadow-black/30">
          <h2 className="text-xl font-semibold text-white">
            Ma façon de travailler
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
                <h3 className="font-semibold text-white">Sur mesure</h3>
              </div>
              <p className="text-sm text-slate-300/85">
                Pas de WordPress, pas de thèmes prêts à l&apos;emploi. Du code écrit
                pour votre projet, optimisé pour la performance et le SEO.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
                <h3 className="font-semibold text-white">Par message</h3>
              </div>
              <p className="text-sm text-slate-300/85">
                Tout se fait par écrit. Des échanges réfléchis, une trace de
                chaque décision, à votre rythme.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
                <h3 className="font-semibold text-white">
                  Du back-office à la mise en ligne
                </h3>
              </div>
              <p className="text-sm text-slate-300/85">
                Front-end, back-end, base de données, paiement et déploiement.
                Un seul interlocuteur, pas trois prestataires à coordonner.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
                <h3 className="font-semibold text-white">Disponible</h3>
              </div>
              <p className="text-sm text-slate-300/85">
                Support inclus après livraison, packs de maintenance. Je reste
                joignable pour vos questions.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 text-center">
          <p className="text-lg text-white">
            Vous voulez qu&apos;on discute de votre projet ?
          </p>
          <p className="text-slate-300/70">Je suis là.</p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#5ce1ff] px-6 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff] hover:shadow-lg hover:shadow-[#5ce1ff55]"
            >
              Parlons de votre projet
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
