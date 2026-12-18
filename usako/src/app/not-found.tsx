import Link from "next/link";

import { VioletPage } from "@/app/_components/VioletPage";

export default function NotFound() {
  return (
    <VioletPage
      eyebrow="Erreur 404"
      title="Page introuvable"
      intro="La page que vous cherchez n'existe pas ou a été déplacée."
      withContactCta={false}
    >
      <section aria-label="Page introuvable">
        <div className="mx-auto max-w-lg space-y-6 rounded-2xl border border-[#eadff5] bg-white p-8 text-center shadow-sm shadow-[#2b165914] sm:p-10">
          <p className="font-heading text-8xl font-bold text-[#4c2a8a]">404</p>
          <p className="text-[#4a3f63]">
            Revenez à l&apos;accueil pour retrouver nos offres et nos
            réalisations.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#4c2a8a] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#4c2a8a40] transition hover:bg-[#2b1659]"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </section>
    </VioletPage>
  );
}
