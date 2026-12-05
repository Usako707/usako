import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Rabbit } from "lucide-react";

import { AdminLink } from "./AdminLink";

const liens = [
  { href: "/offres", label: "Offres" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
];

export function HomeHero() {
  return (
    <div className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_78%_42%,#7a55bd_0%,#4a2a8a_34%,#2b1659_70%,#1d0f40_100%)] pb-24 text-white sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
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

        <section className="grid items-center gap-12 pt-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:pt-14">
          <div className="space-y-6">
            <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              Des sites web
              <br /> qui vous
              <br className="sm:hidden" /> appartiennent.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/90">
              Création de sites sur mesure à Annecy et en Haute-Savoie, pour
              les artisans et les petites entreprises qui veulent être
              trouvés près de chez eux. Je suis basée à Sillingy.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#fdf3e3] px-6 py-3 text-sm font-semibold text-[#2b1659] transition hover:bg-white"
              >
                Me contacter
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/realisations"
                className="inline-flex items-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                Voir mes réalisations
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative h-60 w-60 overflow-hidden rounded-full border-4 border-white/25 shadow-2xl shadow-black/30 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
              <Image
                src="/usako-portrait.webp"
                alt="Usako, créatrice de sites web à Sillingy"
                width={720}
                height={720}
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 288px, 240px"
                quality={75}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
