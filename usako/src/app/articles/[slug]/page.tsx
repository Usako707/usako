import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

import { VioletPage } from "@/app/_components/VioletPage";
import {
  articles,
  formaterDate,
  tempsLectureMinutes,
  trouverArticle,
} from "@/app/_content/articles";
import { pageMetadata } from "@/lib/site";

import { IllustrationCarte } from "../_components/IllustrationCarte";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

// Pages generees au build a partir de la liste des articles. Un slug inconnu
// renvoie la page 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = trouverArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.titre,
    description: article.resume,
    path: `/articles/${article.slug}`,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = trouverArticle(slug);
  if (!article) notFound();

  const minutes = tempsLectureMinutes(article);

  return (
    <VioletPage
      eyebrow={article.categorie}
      title={article.titre}
      intro={article.resume}
      withContactCta={false}
    >
      <article className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4c2a8a] transition hover:text-[#2b1659]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Tous les articles
          </Link>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#6b5f85]">
            {article.brouillon ? (
              <span className="inline-flex rounded-full border border-dashed border-[#c4b5fd] px-3 py-[4px] text-xs font-semibold text-[#5b2ea6]">
                Brouillon de test
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-[15px] w-[15px]" aria-hidden="true" />
              <time dateTime={article.date}>{formaterDate(article.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-[15px] w-[15px]" aria-hidden="true" />
              {minutes} min de lecture
            </span>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-[#eadff5] bg-[#efe7fb] shadow-sm shadow-[#2b165914]">
          <div className="aspect-[560/220]">
            <IllustrationCarte nom={article.illustration} />
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#eadff5] bg-white px-6 py-8 shadow-sm shadow-[#2b165914] sm:px-10 sm:py-10">
          {article.contenu.map((bloc, index) => {
            if (bloc.type === "titre") {
              return (
                <h2
                  key={index}
                  className="mt-10 font-heading text-2xl font-semibold leading-snug tracking-tight text-[#1e1236] first:mt-0"
                >
                  {bloc.texte}
                </h2>
              );
            }
            if (bloc.type === "liste") {
              return (
                <ul
                  key={index}
                  className="mt-4 space-y-2.5 text-[17px] leading-[1.7] text-[#4a3f63]"
                >
                  {bloc.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-[#7a55bd]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            if (bloc.type === "encadre") {
              return (
                <aside
                  key={index}
                  className="mt-8 rounded-2xl border border-[#e2d5f6] bg-[#f3ecfb] px-5 py-5 sm:px-6"
                >
                  <p className="font-heading text-base font-semibold text-[#4c2a8a]">
                    {bloc.titre}
                  </p>
                  <p className="mt-2 text-[16px] leading-[1.7] text-[#4a3f63]">
                    {bloc.texte}
                  </p>
                </aside>
              );
            }
            return (
              <p
                key={index}
                className="mt-4 text-[17px] leading-[1.75] text-[#3d3456] first:mt-0"
              >
                {bloc.texte}
              </p>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start gap-5 rounded-2xl bg-[linear-gradient(180deg,#2b1659_0%,#1d0f40_100%)] px-6 py-7 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-heading text-xl font-semibold">
              Un projet de site web ?
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90">
              Décrivez-moi votre activité, je vous réponds par message sous 24 à
              48 h.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#fdf3e3] px-6 py-3 text-sm font-semibold text-[#2b1659] transition hover:bg-white"
          >
            Me contacter
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </VioletPage>
  );
}
