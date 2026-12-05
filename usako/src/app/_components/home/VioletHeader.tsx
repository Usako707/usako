import Link from "next/link";
import { Rabbit } from "lucide-react";

import { AdminLink } from "./AdminLink";

const liens = [
  { href: "/offres", label: "Offres" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
];

// Barre de navigation du bandeau violet, partagee par l'accueil et les pages
// qui reprennent le meme style (offres, realisations).
export function VioletHeader() {
  return (
    <header className="flex items-center justify-between gap-4 py-5">
      <Link
        href="/"
        className="flex items-center gap-2.5 font-heading text-2xl font-semibold tracking-tight transition hover:opacity-80"
      >
        <Rabbit className="h-7 w-7" aria-hidden="true" />
        usako
      </Link>
      <nav
        aria-label="Navigation principale"
        className="flex items-center gap-4 text-sm sm:gap-8"
      >
        {liens.map((lien) => (
          <Link
            key={lien.href}
            href={lien.href}
            className="transition hover:text-[#ddd6fe]"
          >
            {lien.label}
          </Link>
        ))}
        <AdminLink />
      </nav>
      <Link
        href="/contact"
        className="hidden rounded-full border border-white/80 px-5 py-2 text-sm font-medium transition hover:bg-white hover:text-[#2b1659] md:inline-flex"
      >
        Me contacter
      </Link>
    </header>
  );
}
