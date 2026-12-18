"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SITE_LOCALITY,
  SITE_NAME,
  SITE_REGION,
  estPageAdmin,
} from "@/lib/site";

// Seule l'administration garde l'ancien fond sombre. Toutes les pages
// publiques, y compris la page 404, sont au style violet.

export function Footer() {
  // Sur les pages au style violet, le pied de page prolonge le bandeau qui
  // le precede.
  const surAccueil = !estPageAdmin(usePathname());

  return (
    <footer
      className={`border-t border-white/10 px-4 py-10 sm:px-6 lg:px-10 ${
        surAccueil ? "bg-[#1d0f40]" : ""
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2 text-sm text-slate-300/70">
            <p className="font-semibold text-white">{SITE_NAME}</p>
            <p>
              Créatrice web + IA · {SITE_LOCALITY}, {SITE_REGION} · Annecy et
              alentours · à distance
            </p>
            <Link
              href="/contact"
              className="text-[#c4b5fd] transition hover:text-[#ddd6fe]"
            >
              Formulaire de contact
            </Link>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-slate-300/70 sm:grid-cols-3">
            <Link href="/offres" className="transition hover:text-[#c4b5fd]">
              Offres
            </Link>
            <Link
              href="/realisations"
              className="transition hover:text-[#c4b5fd]"
            >
              Réalisations
            </Link>
            <Link href="/a-propos" className="transition hover:text-[#c4b5fd]">
              À propos
            </Link>
            <Link href="/contact" className="transition hover:text-[#c4b5fd]">
              Contact
            </Link>
            <Link
              href="/mentions-legales"
              className="transition hover:text-[#c4b5fd]"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="transition hover:text-[#c4b5fd]"
            >
              Confidentialité
            </Link>
            <Link href="/cgv" className="transition hover:text-[#c4b5fd]">
              CGV
            </Link>
          </nav>
        </div>
        <p className="text-sm text-slate-300/50">
          &copy; {new Date().getFullYear()} {SITE_NAME}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
