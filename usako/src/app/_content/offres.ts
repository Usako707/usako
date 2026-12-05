import type { LucideIcon } from "lucide-react";
import {
  KeyRound,
  LifeBuoy,
  Palette,
  Rocket,
  Search,
  Smartphone,
} from "lucide-react";

import type { FaqItem } from "@/app/_content/faq";

export type OffresPoint = {
  icon: LucideIcon;
  title: string;
  text: string;
};

// Ce qui est compris dans chaque projet, quelle que soit la formule.
export const inclus: OffresPoint[] = [
  {
    icon: Palette,
    title: "Un design sur mesure",
    text: "Pas de modèle tout fait : les couleurs, les textes et les images sont pensés pour votre activité.",
  },
  {
    icon: Smartphone,
    title: "Un site lisible partout",
    text: "Votre site s'affiche correctement sur téléphone, tablette et ordinateur, et se charge vite.",
  },
  {
    icon: Search,
    title: "Le SEO de base",
    text: "Chaque page a un titre et une description pensés pour les recherches de vos clients, et une structure claire que Google comprend.",
  },
  {
    icon: Rocket,
    title: "La mise en ligne",
    text: "Je mets le site en ligne et je m'assure que tout fonctionne avant de vous le remettre.",
  },
  {
    icon: LifeBuoy,
    title: "30 jours de support",
    text: "Après la livraison, vous pouvez me poser vos questions par message pendant 30 jours.",
  },
  {
    icon: KeyRound,
    title: "Un site qui est à vous",
    text: "Le code source, le design et le contenu vous appartiennent une fois le projet livré et payé.",
  },
];

export type OffresStep = {
  title: string;
  text: string;
};

export const etapes: OffresStep[] = [
  {
    title: "On échange par message",
    text: "Vous me décrivez votre activité, vos clients et ce que vous attendez de votre site. Je vous réponds sous 24 à 48 h.",
  },
  {
    title: "Cadrage écrit et devis",
    text: "Je vous envoie un cadrage et un devis détaillé, avec le prix et le délai. Un acompte de 30 % est demandé au démarrage.",
  },
  {
    title: "Je crée votre site",
    text: "Je conçois le design et je développe le site. Vous voyez le résultat et vous me dites ce qu'il faut ajuster.",
  },
  {
    title: "Mise en ligne et prise en main",
    text: "Je mets le site en ligne et je vous aide à le prendre en main. Le solde est réglé à la livraison.",
  },
];

export const offresFaqs: FaqItem[] = [
  {
    question: "Combien coûte un site internet pour un artisan ou une petite entreprise ?",
    answer:
      "Un site vitrine, la formule la plus courante pour un artisan ou un commerce, démarre à 1 750 € pour un site de 5 pages au maximum. Une landing page démarre à 850 €. Le prix exact dépend de vos besoins : il est écrit dans le devis, avant que vous vous engagiez.",
  },
  {
    question: "Quelle est la différence entre une landing page et un site vitrine ?",
    answer:
      "Une landing page tient sur une seule page et présente une offre ou une activité précise, avec un objectif clair, par exemple vous contacter. Un site vitrine compte jusqu'à 5 pages (présentation, services, réalisations, contact) et présente l'ensemble de votre activité.",
  },
  {
    question: "Les prix sont-ils avec ou sans TVA ?",
    answer:
      "TVA non applicable, article 293 B du Code général des impôts. Le prix annoncé dans le devis est donc le prix que vous payez.",
  },
  {
    question: "Que veut dire « SEO de base » ?",
    answer:
      "C'est tout ce qui aide Google à comprendre votre site : un titre et une description adaptés à chaque page, une structure claire et un site rapide sur téléphone. Pour une activité locale, je vous conseille aussi sur votre fiche Google Business, qui compte beaucoup pour être trouvé près de chez vous.",
  },
  {
    question: "Puis-je faire évoluer mon site plus tard ?",
    answer:
      "Oui. Le code et le design vous appartiennent, le site peut donc évoluer avec votre activité. Pour de petites modifications, il existe les packs Support Light et Confort. Pour une évolution plus importante, je vous prépare un nouveau devis.",
  },
  {
    question: "Travaillez-vous avec des clients situés hors d'Annecy ?",
    answer:
      "Oui. Je suis basée à Sillingy, mais tout se passe par message : le cadre et le prix sont les mêmes que vous soyez à Annecy, ailleurs en Haute-Savoie ou à distance en France.",
  },
  {
    question: "Que comprennent les 30 jours de support après la livraison ?",
    answer:
      "Pendant 30 jours après la mise en ligne, vous pouvez me contacter par message pour toute question ou tout souci sur votre site. Au-delà, vous pouvez choisir un pack Support si vous voulez rester accompagné.",
  },
];
