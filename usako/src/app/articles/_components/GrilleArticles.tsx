"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";

import type { IllustrationArticle } from "@/app/_content/articles";

import { IllustrationCarte } from "./IllustrationCarte";

export type CarteArticle = {
  slug: string;
  titre: string;
  resume: string;
  categorie: string;
  illustration: IllustrationArticle;
  brouillon: boolean;
  minutes: number;
};

type GrilleArticlesProps = {
  cartes: CarteArticle[];
  categories: string[];
};

// Grille de cartes de la maquette validee, avec des filtres par categorie.
// Les filtres n'apparaissent que s'il y a au moins deux categories.
export function GrilleArticles({ cartes, categories }: GrilleArticlesProps) {
  const [categorieActive, setCategorieActive] = useState<string | null>(null);
  const visibles = categorieActive
    ? cartes.filter((carte) => carte.categorie === categorieActive)
    : cartes;

  const puce =
    "inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition";

  return (
    <section aria-label="Liste des articles">
      {categories.length > 1 ? (
        <div
          className="mb-9 flex flex-wrap items-center justify-center gap-2.5"
          role="group"
          aria-label="Filtrer par catégorie"
        >
          {[null, ...categories].map((categorie) => {
            const actif = categorieActive === categorie;
            return (
              <button
                key={categorie ?? "tous"}
                type="button"
                aria-pressed={actif}
                onClick={() => setCategorieActive(categorie)}
                className={`${puce} ${
                  actif
                    ? "border-[#2b1659] bg-[#2b1659] text-white"
                    : "border-[#e2d5f6] bg-white text-[#4a3f63] hover:border-[#c4b5fd] hover:text-[#2b1659]"
                }`}
              >
                {categorie ?? "Tous"}
              </button>
            );
          })}
        </div>
      ) : null}

      {visibles.length === 0 ? (
        <p className="text-center text-[#4a3f63]">
          Aucun article dans cette catégorie pour le moment.
        </p>
      ) : (
        <ul className="grid gap-7 md:grid-cols-2">
          {visibles.map((carte) => (
            <li key={carte.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#eadff5] bg-white shadow-sm shadow-[#2b165914] transition hover:border-[#d9cbea] hover:shadow-md hover:shadow-[#2b165914]">
                <Link
                  href={`/articles/${carte.slug}`}
                  className="block aspect-[560/220] bg-[#efe7fb]"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <IllustrationCarte nom={carte.illustration} />
                </Link>
                <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-[26px]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-full bg-[#f3ecfb] px-3 py-[5px] text-xs font-semibold uppercase tracking-[0.06em] text-[#5b2ea6]">
                        {carte.categorie}
                      </span>
                      {carte.brouillon ? (
                        <span className="inline-flex rounded-full border border-dashed border-[#c4b5fd] px-3 py-[4px] text-xs font-semibold text-[#5b2ea6]">
                          Brouillon de test
                        </span>
                      ) : null}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] text-[#6b5f85]">
                      <Clock className="h-[15px] w-[15px]" aria-hidden="true" />
                      {carte.minutes} min de lecture
                    </span>
                  </div>
                  <h2 className="mt-4 font-heading text-[22px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#1e1236]">
                    <Link
                      href={`/articles/${carte.slug}`}
                      className="transition hover:text-[#4c2a8a]"
                    >
                      {carte.titre}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4a3f63]">
                    {carte.resume}
                  </p>
                  <Link
                    href={`/articles/${carte.slug}`}
                    className="mt-auto inline-flex items-center gap-2 self-start pt-5 text-sm font-semibold text-[#4c2a8a] transition hover:text-[#2b1659]"
                    aria-label={`Lire l'article : ${carte.titre}`}
                  >
                    Lire l&apos;article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
