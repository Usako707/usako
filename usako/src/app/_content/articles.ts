// Articles de la rubrique /articles.
//
// Pour ajouter un article : copier un objet du tableau "articles" ci-dessous,
// changer le slug (adresse de la page, sans accents ni espaces), le titre,
// le resume, la categorie, la date et le contenu. La liste /articles et la
// page de lecture /articles/<slug> se mettent a jour toutes seules, du plus
// recent au plus ancien. Mettre "brouillon: false" quand l'article est valide.
//
// Toute la rubrique est en noindex, nofollow tant qu'elle est en test
// (voir src/app/articles/layout.tsx et next.config.ts).

export type IllustrationArticle = "creation" | "refonte" | "seo" | "performance";

export type BlocArticle =
  | { type: "paragraphe"; texte: string }
  | { type: "titre"; texte: string }
  | { type: "liste"; items: string[] }
  | { type: "encadre"; titre: string; texte: string };

export type Article = {
  slug: string;
  titre: string;
  resume: string;
  categorie: string;
  // Date de publication au format AAAA-MM-JJ.
  date: string;
  illustration: IllustrationArticle;
  // Brouillon de test : affiche une etiquette "Brouillon de test".
  brouillon: boolean;
  contenu: BlocArticle[];
};

export const articles: Article[] = [
  {
    slug: "creer-un-site-internet-pour-son-activite",
    titre: "Créer un site internet pour son activité : par où commencer ?",
    resume:
      "Objectifs, contenus, nom de domaine, budget : les étapes à suivre avant de lancer la création de votre site, sans vous perdre dans les détails techniques.",
    categorie: "Création de site",
    date: "2026-12-18",
    illustration: "creation",
    brouillon: true,
    contenu: [
      {
        type: "paragraphe",
        texte:
          "Vous êtes artisan, commerçant ou à la tête d'une petite entreprise, et vous sentez qu'il est temps d'avoir un site internet ? La question revient souvent : par où commencer ? Pas besoin de tout savoir sur la technique. Quelques décisions prises en amont suffisent pour que le projet avance vite et dans la bonne direction.",
      },
      { type: "titre", texte: "1. Définir ce que le site doit vous apporter" },
      {
        type: "paragraphe",
        texte:
          "Avant de parler de design, demandez-vous ce que vous attendez du site. Les réponses orientent tout le reste : le nombre de pages, les contenus à préparer et le budget.",
      },
      {
        type: "liste",
        items: [
          "Être trouvé par des clients proches de chez vous, quand ils cherchent votre métier.",
          "Présenter vos services et vos réalisations de façon claire et rassurante.",
          "Recevoir des demandes de devis par un formulaire simple.",
          "Vendre en ligne, prendre des réservations ou proposer un espace client.",
        ],
      },
      { type: "titre", texte: "2. Préparer vos contenus" },
      {
        type: "paragraphe",
        texte:
          "Un site se construit autour de ses contenus. Rassemblez ce que vous avez déjà : une présentation de votre activité, la liste de vos prestations, quelques photos de votre travail, vos horaires et votre zone d'intervention. Des textes simples, écrits avec vos mots, fonctionnent souvent mieux que des phrases trop commerciales.",
      },
      {
        type: "paragraphe",
        texte:
          "Pensez aussi à vos clients : quelles questions vous posent-ils le plus souvent ? Les réponses à ces questions font d'excellents contenus, utiles pour vos visiteurs comme pour votre visibilité sur Google.",
      },
      { type: "titre", texte: "3. Choisir et réserver votre nom de domaine" },
      {
        type: "paragraphe",
        texte:
          "Le nom de domaine est l'adresse de votre site, par exemple votre-entreprise.fr. Choisissez-le court, facile à écrire et proche du nom de votre activité. Surtout, faites-le enregistrer à votre nom : c'est ce qui vous garantit de rester propriétaire de votre adresse, quel que soit le prestataire qui réalise le site.",
      },
      { type: "titre", texte: "4. Fixer un budget réaliste" },
      {
        type: "paragraphe",
        texte:
          "Le prix d'un site dépend surtout de ce qu'il doit faire. Une page unique pour présenter une offre ne demande pas le même travail qu'une boutique en ligne ou qu'un espace client. Demandez un devis détaillé, qui précise ce qui est compris : la conception, le développement, l'adaptation au mobile, le référencement, la mise en ligne et le suivi après la livraison.",
      },
      {
        type: "encadre",
        titre: "À vérifier avant de signer",
        texte:
          "Assurez-vous que le site, son contenu et son nom de domaine vous appartiendront une fois le projet livré et payé. Vous restez ainsi libre de le faire évoluer comme vous le souhaitez.",
      },
      { type: "titre", texte: "5. Penser à la suite dès le départ" },
      {
        type: "paragraphe",
        texte:
          "Un site vit après sa mise en ligne : il faut le garder à jour, surveiller son bon fonctionnement et parfois ajouter une page ou une prestation. Prévoyez qui s'en occupera, vous-même grâce à un espace d'administration, ou la personne qui a créé le site.",
      },
      { type: "titre", texte: "En résumé" },
      {
        type: "paragraphe",
        texte:
          "Commencez par vos objectifs, rassemblez vos contenus, réservez votre nom de domaine à votre nom et demandez un devis clair. Avec ces bases, la création de votre site devient un projet simple à suivre, même sans connaissances techniques.",
      },
    ],
  },
  {
    slug: "seo-local-annecy-haute-savoie",
    titre: "SEO local à Annecy et en Haute-Savoie : être trouvé près de chez soi",
    resume:
      "Fiche Google, avis clients, pages locales : les bases pour apparaître quand vos futurs clients cherchent votre métier autour d'Annecy et de Sillingy.",
    categorie: "SEO local",
    date: "2026-12-04",
    illustration: "seo",
    brouillon: true,
    contenu: [
      {
        type: "paragraphe",
        texte:
          "Quand quelqu'un cherche « plombier Annecy » ou « coiffeur près de Sillingy » sur son téléphone, Google affiche d'abord une carte avec quelques entreprises, puis les résultats classiques. Le référencement local, ou SEO local, regroupe les actions qui aident votre activité à apparaître dans ces résultats pour les personnes proches de chez vous.",
      },
      { type: "titre", texte: "La fiche Google, votre vitrine locale" },
      {
        type: "paragraphe",
        texte:
          "La fiche d'établissement Google (Google Business Profile) est souvent le premier contact entre vous et un futur client. Elle affiche votre nom, vos horaires, votre zone d'intervention, vos photos et vos avis. Pour qu'elle travaille pour vous :",
      },
      {
        type: "liste",
        items: [
          "Renseignez précisément votre activité principale et vos services.",
          "Indiquez vos horaires et mettez-les à jour, surtout pendant les vacances.",
          "Ajoutez des photos récentes de votre travail, de votre boutique ou de votre équipe.",
          "Vérifiez que votre nom, votre adresse et votre téléphone sont écrits de la même façon partout.",
        ],
      },
      { type: "titre", texte: "Les avis clients, un vrai signal de confiance" },
      {
        type: "paragraphe",
        texte:
          "Les avis aident les internautes à choisir, et ils comptent aussi pour la visibilité locale. N'hésitez pas à demander un avis à vos clients satisfaits, par exemple en leur envoyant le lien de votre fiche après une prestation. Répondez aux avis, positifs comme négatifs, avec courtoisie : cela montre que vous êtes attentif à vos clients.",
      },
      { type: "titre", texte: "Un site qui parle de votre secteur" },
      {
        type: "paragraphe",
        texte:
          "Votre site complète la fiche Google. Il doit dire clairement ce que vous faites et où vous le faites. Quelques bonnes pratiques :",
      },
      {
        type: "liste",
        items: [
          "Citer naturellement les communes où vous intervenez, comme Annecy, Sillingy ou les environs.",
          "Créer une page par service important, plutôt qu'une seule page qui mélange tout.",
          "Soigner les titres et les descriptions des pages, ceux qui s'affichent dans les résultats de recherche.",
          "Vérifier que le site s'affiche bien et se charge vite sur mobile.",
        ],
      },
      {
        type: "encadre",
        titre: "Attention aux pages en double",
        texte:
          "Créer une page presque identique pour chaque commune, en changeant seulement le nom de la ville, n'aide pas votre référencement. Google peut considérer ces pages comme des pages satellites. Mieux vaut une page locale solide et utile qu'une série de copies.",
      },
      { type: "titre", texte: "Suivre les résultats dans la durée" },
      {
        type: "paragraphe",
        texte:
          "Le référencement local demande de la régularité. Google Search Console permet de voir pour quelles recherches votre site apparaît et combien de personnes cliquent dessus. Ces informations aident à comprendre ce qui fonctionne et à ajuster vos contenus au fil des mois.",
      },
      { type: "titre", texte: "En résumé" },
      {
        type: "paragraphe",
        texte:
          "Une fiche Google complète, des avis clients réguliers et un site clair sur votre activité et votre secteur forment une base solide pour être trouvé près de chez vous, à Annecy, en Haute-Savoie et ailleurs.",
      },
    ],
  },
];

// Du plus recent au plus ancien.
export function articlesTries(): Article[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function trouverArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

// Categories presentes, dans l'ordre d'apparition des articles tries.
export function categoriesArticles(): string[] {
  return [...new Set(articlesTries().map((article) => article.categorie))];
}

// Temps de lecture estime, a environ 200 mots par minute, 1 minute minimum.
export function tempsLectureMinutes(article: Article): number {
  const textes = article.contenu.flatMap((bloc) => {
    if (bloc.type === "liste") return bloc.items;
    if (bloc.type === "encadre") return [bloc.titre, bloc.texte];
    return [bloc.texte];
  });
  const mots = textes.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(mots / 200));
}

export function formaterDate(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date + "T00:00:00Z"));
}
