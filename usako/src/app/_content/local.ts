import { plans } from "@/app/_content/home";

export type LocalLandingContent = {
  city: string;
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string;
  pitch: string;
  whoTitle: string;
  whoLead: string;
  whoItems: Array<{ title: string; desc: string }>;
  whyTitle: string;
  whyLead: string;
  whyItems: Array<{ title: string; desc: string }>;
  areaTitle: string;
  areaLead: string;
  areas: string[];
  seoTitle: string;
  seoLead: string;
  seoItems: Array<{ title: string; desc: string }>;
  otherCity: { name: string; href: string; label: string };
  faqs: Array<{ question: string; answer: string }>;
};

export const annecyLanding: LocalLandingContent = {
  city: "Annecy",
  path: "/creation-site-internet-annecy",
  title: "Création de site internet à Annecy",
  description:
    "Création de site internet à Annecy et dans l'agglo. Usako, basée à Sillingy, travaille aussi à distance en France. Sites Next.js sur mesure, devis par message.",
  eyebrow: "Annecy · agglo · à distance",
  h1: "Création de site internet",
  h1Accent: "à Annecy",
  intro:
    "Vous cherchez quelqu'un pour créer un site internet à Annecy — un vrai site, pas un thème WordPress habillé aux couleurs de votre marque ? Je conçois des sites Next.js sur mesure pour les indépendants, artisans et TPE de l'agglomération.",
  pitch:
    "Je suis Usako, créatrice web + IA basée à Sillingy, à quelques minutes d'Annecy. Un seul interlocuteur : design, développement, SEO de base et mise en ligne. Les échanges se font par message — que vous soyez dans l'agglo ou plus loin, à distance.",
  whoTitle: "Pour qui, à Annecy",
  whoLead:
    "Un site sert d'abord à être trouvé, compris, et contacté. Autour du lac comme dans l'agglomération, le besoin est le même : une page claire, rapide, qui ressemble à votre activité.",
  whoItems: [
    {
      title: "Indépendants et professions libérales",
      desc: "Coach, thérapeute, architecte, consultant : une vitrine nette pour expliquer votre offre et recevoir des demandes sans friction.",
    },
    {
      title: "Artisans et commerces",
      desc: "Présenter votre savoir-faire, vos horaires, votre zone d'intervention — et apparaître quand on cherche un pro à Annecy.",
    },
    {
      title: "TPE et activités locales",
      desc: "Landing page pour une offre, site vitrine jusqu'à 5 pages, ou boutique en ligne si vous vendez déjà (ou voulez commencer).",
    },
  ],
  whyTitle: "Pourquoi un site sur mesure plutôt qu'un template",
  whyLead:
    "La plupart des prestataires locaux livrent du WordPress + thème. Ça va vite à installer, moins à faire performer, et vous restez souvent coincé avec un outil que vous ne maîtrisez pas.",
  whyItems: [
    {
      title: "Next.js, pas un thème générique",
      desc: "Code écrit pour votre projet : plus rapide, plus propre, plus simple à faire évoluer. Vous êtes propriétaire du site à 100 %.",
    },
    {
      title: "Créatrice web + IA",
      desc: "J'imagine le design et le récit. L'IA m'aide à prototyper plus vite, tester et déployer — sans diluer la qualité.",
    },
    {
      title: "Un interlocuteur, par message",
      desc: "Pas d'agence à trois étages. Vous m'écrivez, je reviens avec un prototype en 72 h, puis on avance par écrit.",
    },
  ],
  areaTitle: "Annecy, l'agglo — et à distance",
  areaLead:
    "La zone locale, c'est Annecy et les communes autour (Haute-Savoie). Si vous n'êtes pas dans l'agglo, on travaille de la même façon : entièrement à distance, en France ou plus loin si le projet s'y prête.",
  areas: [
    "Annecy",
    "Annecy-le-Vieux",
    "Seynod",
    "Cran-Gevrier",
    "Meythet",
    "Epagny Metz-Tessy",
    "Poisy",
    "Sevrier",
    "À distance (France)",
  ],
  seoTitle: "Être trouvé à Annecy, pas seulement « avoir un site »",
  seoLead:
    "Un site local utile dit clairement où vous intervenez, ce que vous faites, et comment vous joindre. C'est le socle du référencement — avant les astuces.",
  seoItems: [
    {
      title: "Pages pensées pour Google",
      desc: "Titres, textes et structure lisibles par un moteur de recherche. SEO technique de base inclus (vitesse, mobile, balises).",
    },
    {
      title: "Informations locales cohérentes",
      desc: "Votre activité, votre zone, un contact unique. Pas de fausses adresses ni d'avis inventés : uniquement ce qui est vrai.",
    },
    {
      title: "Base saine pour la suite",
      desc: "Si vous voulez pousser le SEO plus tard (contenus, fiches Google, campagnes), le site ne sera pas un frein.",
    },
  ],
  otherCity: {
    name: "Sillingy",
    href: "/creation-site-internet-sillingy",
    label: "Création de site internet à Sillingy",
  },
  faqs: [
    {
      question: "Vous êtes à Annecy ou vous vous déplacez ?",
      answer:
        "Je suis basée à Sillingy, à proximité d'Annecy. Je ne propose pas de rendez-vous sur place : tout se passe par message, pour les projets locaux comme pour les clients à distance. Chaque décision reste écrite.",
    },
    {
      question: "Vous travaillez seulement dans l'agglo ?",
      answer:
        "La zone locale, c'est Annecy, Sillingy et les alentours (Haute-Savoie). J'accompagne aussi des clients remote, en France et au-delà si c'est pertinent. Le format (landing, vitrine, e-commerce) dépend de votre offre, pas de votre code postal.",
    },
    {
      question: "Quel budget pour un site à Annecy ?",
      answer:
        "Landing page à partir de 850 €, site vitrine à partir de 1 750 €, e-commerce à partir de 3 800 €. Le détail est sur la page Offres. Je vous confirme un cadre après un premier échange.",
    },
  ],
};

export const sillingyLanding: LocalLandingContent = {
  city: "Sillingy",
  path: "/creation-site-internet-sillingy",
  title: "Création de site internet à Sillingy",
  description:
    "Créatrice web basée à Sillingy. Sites Next.js pour Sillingy, Annecy et l'agglo — et à distance en France. Vitrine, landing, e-commerce. Devis par message.",
  eyebrow: "Sillingy · agglo · à distance",
  h1: "Création de site internet",
  h1Accent: "à Sillingy",
  intro:
    "Je vis et je travaille à Sillingy. Si vous cherchez une créatrice de site internet ici — ou dans les communes juste à côté — vous n'avez pas besoin d'une agence à Annecy ni d'un template WordPress vendu comme du sur-mesure.",
  pitch:
    "Je conçois des sites Next.js pour les indépendants, artisans et petites structures de Sillingy, d'Annecy et de Haute-Savoie — et pour des clients à distance. Design, code, mise en ligne : un seul interlocuteur, par message, prototype en 72 h.",
  whoTitle: "Pour les pros de Sillingy et des environs",
  whoLead:
    "Beaucoup d'activités ici n'ont pas besoin d'un site « vitrine générique ». Elles ont besoin d'une page qui dit qui vous êtes, où vous intervenez, et comment vous écrire — sans jargon, sans usine à gaz.",
  whoItems: [
    {
      title: "Auto-entrepreneurs et artisans",
      desc: "Un site clair pour être contacté, montrer votre travail et apparaître dans les recherches locales, sans passer par un community manager.",
    },
    {
      title: "Commerces et services de proximité",
      desc: "Présenter vos horaires, votre offre, vos photos. Un site plus utile qu'une page Facebook que personne ne retrouve six mois plus tard.",
    },
    {
      title: "Activités qui grandissent vers Annecy",
      desc: "Vous êtes à Sillingy mais vos clients viennent de toute l'agglo : le site peut parler des deux, sans se diluer.",
    },
  ],
  whyTitle: "Une créatrice web à Sillingy, pas une usine à sites",
  whyLead:
    "Je ne livre pas le même thème à tout le bassin annécien. Chaque projet est écrit pour vous — et vous repartez avec le code source.",
  whyItems: [
    {
      title: "Basée ici, disponible par écrit",
      desc: "Pas de déplacement obligatoire, pas d'appel à caler. Vous m'écrivez quand vous avez un créneau ; je réponds sous 24-48 h.",
    },
    {
      title: "Stack moderne (Next.js)",
      desc: "Sites rapides, stables, pensés pour le mobile et le SEO. Loin des constructeurs de pages qui vieillissent mal.",
    },
    {
      title: "IA pour aller plus vite, pas pour diluer",
      desc: "L'intelligence artificielle m'aide à prototyper et à livrer plus tôt. Le regard sur le design et le texte reste le mien.",
    },
  ],
  areaTitle: "Sillingy, les communes voisines — et à distance",
  areaLead:
    "Sillingy, La Balme-de-Sillingy, Epagny, Poisy, Lovagny… et Annecy. La zone locale s'arrête à l'agglo / la Haute-Savoie. Au-delà, j'accompagne des clients entièrement à distance, en France ou plus loin si le projet s'y prête.",
  areas: [
    "Sillingy",
    "La Balme-de-Sillingy",
    "Epagny Metz-Tessy",
    "Poisy",
    "Nonglard",
    "Lovagny",
    "Choisy",
    "Annecy",
    "À distance (France)",
  ],
  seoTitle: "Un site qui parle de Sillingy sans en faire trop",
  seoLead:
    "Pour être visible localement, mieux vaut un texte vrai (qui vous êtes, où vous êtes, ce que vous faites) qu'une page qui répète « Sillingy » vingt fois.",
  seoItems: [
    {
      title: "Référencement local de base",
      desc: "Structure, vitesse, balises, contenus lisibles. De quoi poser une base saine pour « création / votre métier / Sillingy ».",
    },
    {
      title: "Contact simple",
      desc: "Formulaire, email, message clair. Vos clients n'ont pas à chercher comment vous joindre.",
    },
    {
      title: "Évolutif",
      desc: "On peut commencer par une landing page, puis ajouter des pages. Le site vous appartient : vous n'êtes pas locataire d'un thème.",
    },
  ],
  otherCity: {
    name: "Annecy",
    href: "/creation-site-internet-annecy",
    label: "Création de site internet à Annecy",
  },
  faqs: [
    {
      question: "Vous êtes bien basée à Sillingy ?",
      answer:
        "Oui. L'activité est déclarée à Sillingy (micro-entreprise). La zone locale couvre Sillingy, Annecy et les alentours. J'accompagne aussi des clients remote, en France et au-delà si c'est pertinent — toujours par message.",
    },
    {
      question: "Je suis à La Balme ou à Epagny, ça change quelque chose ?",
      answer:
        "Non pour le déroulement du projet. Oui pour le texte du site : on peut nommer précisément votre commune et votre zone d'intervention, c'est plus utile qu'un flou « région ».",
    },
    {
      question: "Combien de temps pour un site vitrine ?",
      answer:
        "Prototype en 72 h, puis généralement 1 à 3 semaines pour un site complet selon le nombre de pages et les contenus que vous fournissez.",
    },
  ],
};

export const localOffers = plans;
