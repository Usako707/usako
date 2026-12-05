import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import type { PublicWork } from "@/lib/works";

// Trois cartes, toujours : la grille reste alignee sur trois colonnes.
const NOMBRE_DE_CARTES = 3;

export function HomeWorks({ works }: { works: PublicWork[] }) {
  const cartes = works.slice(0, NOMBRE_DE_CARTES);

  return (
    <section aria-labelledby="realisations">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c2a8a]">
          Réalisations
        </p>
        <h2
          id="realisations"
          className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
        >
          Mes derniers projets
        </h2>
      </div>

      {cartes.length > 0 ? (
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {cartes.map((work) => (
            <li
              key={work.id}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#eadff5] bg-white shadow-sm shadow-[#2b165914]"
            >
              <div className="relative aspect-[16/9] w-full bg-[#efe7fb]">
                {work.imageSrc ? (
                  <Image
                    src={work.imageSrc}
                    alt={`Capture du site ${work.brand}`}
                    fill
                    sizes="(min-width: 1024px) 360px, 100vw"
                    quality={75}
                    className="object-cover object-top"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b2ea6]">
                  {work.brand}
                </p>
                <h3 className="mt-2 line-clamp-2 lg:min-h-[3.25rem] text-lg font-semibold leading-snug text-[#1e1236]">
                  {work.title}
                </h3>
                <p className="mt-2 line-clamp-4 lg:min-h-[6rem] text-sm leading-6 text-[#4a3f63]">
                  {work.description}
                </p>
                {work.link ? (
                  <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#4c2a8a] transition hover:text-[#2b1659]"
                  >
                    Voir le site
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="mt-auto pt-5" />
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mx-auto mt-8 max-w-xl text-center text-[#4a3f63]">
          Mes projets sont à découvrir sur la page réalisations.
        </p>
      )}

      <div className="mt-10 text-center">
        <Link
          href="/realisations"
          className="inline-flex items-center gap-2 rounded-full border border-[#5b2ea6] px-6 py-3 text-sm font-semibold text-[#4c2a8a] transition hover:bg-[#5b2ea6] hover:text-white"
        >
          Voir toutes les réalisations
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
