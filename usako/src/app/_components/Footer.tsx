import Link from "next/link";

import { SITE_EMAIL, SITE_LOCALITY, SITE_NAME, SITE_REGION } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2 text-sm text-slate-300/70">
            <p className="font-semibold text-white">{SITE_NAME}</p>
            <p>
              Créatrice web + IA · {SITE_LOCALITY}, {SITE_REGION} · Annecy et
              alentours · à distance
            </p>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="text-[#5ce1ff] transition hover:text-[#7fe7ff]"
            >
              {SITE_EMAIL}
            </a>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-slate-300/70 sm:grid-cols-3">
            <Link href="/offres" className="transition hover:text-[#5ce1ff]">
              Offres
            </Link>
            <Link
              href="/realisations"
              className="transition hover:text-[#5ce1ff]"
            >
              Réalisations
            </Link>
            <Link href="/a-propos" className="transition hover:text-[#5ce1ff]">
              À propos
            </Link>
            <Link
              href="/creation-site-internet-annecy"
              className="transition hover:text-[#5ce1ff]"
            >
              Site internet Annecy
            </Link>
            <Link
              href="/creation-site-internet-sillingy"
              className="transition hover:text-[#5ce1ff]"
            >
              Site internet Sillingy
            </Link>
            <Link href="/contact" className="transition hover:text-[#5ce1ff]">
              Contact
            </Link>
            <Link
              href="/mentions-legales"
              className="transition hover:text-[#5ce1ff]"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="transition hover:text-[#5ce1ff]"
            >
              Confidentialité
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
