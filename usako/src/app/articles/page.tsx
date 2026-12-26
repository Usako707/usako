import { VioletPage } from "@/app/_components/VioletPage";
import {
  articlesTries,
  categoriesArticles,
  tempsLectureMinutes,
} from "@/app/_content/articles";
import { pageMetadata } from "@/lib/site";

import { GrilleArticles } from "./_components/GrilleArticles";

export const metadata = pageMetadata({
  title: "Articles",
  description:
    "Des conseils simples pour créer, améliorer et faire connaître votre site web, à Annecy, en Haute-Savoie et ailleurs.",
  path: "/articles",
});

export default function ArticlesPage() {
  const cartes = articlesTries().map((article) => ({
    slug: article.slug,
    titre: article.titre,
    resume: article.resume,
    categorie: article.categorie,
    illustration: article.illustration,
    brouillon: article.brouillon,
    minutes: tempsLectureMinutes(article),
  }));

  return (
    <VioletPage
      eyebrow="Le blog d'Usako"
      title="Articles"
      intro="Des conseils simples pour créer, améliorer et faire connaître votre site web, à Annecy, en Haute-Savoie et ailleurs."
      withContactCta={false}
    >
      {cartes.length > 0 ? (
        <GrilleArticles cartes={cartes} categories={categoriesArticles()} />
      ) : (
        <p className="text-center text-[#4a3f63]">
          Les premiers articles arriveront bientôt.
        </p>
      )}
    </VioletPage>
  );
}
