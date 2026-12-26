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
    title: "Un SEO complet, dans chaque offre",
    text: "Titres et descriptions, plan du site, données structurées, fichier llms.txt pour les assistants IA, envoi à la Google Search Console : le même SEO complet pour une landing page que pour une boutique.",
  },
  {
    icon: Rocket,
    title: "La mise en ligne",
    text: "Je mets le site en ligne et je m'assure que tout fonctionne avant de vous le remettre.",
  },
  {
    icon: LifeBuoy,
    title: "30 jours de corrections offertes",
    text: "Après la mise en ligne, je corrige les bugs et je fais les petites retouches, sans frais. Les packs Support prennent le relais ensuite.",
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
    text: "Vous validez le site de test, puis vous réglez le solde sous 15 jours. Je mets le site en ligne une fois le solde payé et je vous aide à le prendre en main.",
  },
];


export type HebergementPlan = {
  name: string;
  price: string;
  period: string;
  priceAmount: number;
  audience: string;
  items: string[];
};

export const hebergementPlans: HebergementPlan[] = [
  {
    name: "Essentiel",
    price: "35 €",
    period: "mois",
    priceAmount: 35,
    audience:
      "Pour garder votre site en ligne, à jour et sécurisé, avec un nom de domaine à votre nom.",
    items: [
      "Hébergement chez Infomaniak (Suisse)",
      "Nom de domaine au nom du client",
      "Certificat SSL",
      "Sauvegardes quotidiennes",
      "Mises à jour de sécurité",
      "Adresses mail pro",
    ],
  },
  {
    name: "Sérénité",
    price: "79 €",
    period: "mois",
    priceAmount: 79,
    audience:
      "Pour déléguer aussi les petites modifications et suivre les visites et le référencement.",
    items: [
      "Tout l'Essentiel",
      "1 h de petites modifications par mois",
      "Bilan mensuel des visites et du référencement Google",
    ],
  },
];

export const hebergementPromesse =
  "Sans engagement : le site et le domaine restent à vous. Vous êtes libre de partir quand vous voulez, avec tout votre site.";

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
    question: "Que comprend le SEO inclus dans chaque offre ?",
    answer:
      "Toutes les offres ont le même SEO complet : un titre et une description pour chaque page, un plan du site (sitemap), des données structurées pour que Google comprenne votre activité, un fichier llms.txt pour que les assistants IA puissent vous présenter correctement, et l'envoi de votre site à la Google Search Console. Les offres ne se distinguent que par le nombre de pages et les fonctionnalités, jamais par la qualité du référencement. Pour une activité locale, je vous aide aussi pour votre fiche Google Business.",
  },
  {
    question: "Puis-je faire évoluer mon site plus tard ?",
    answer:
      "Oui. Le code et le design vous appartiennent, le site peut donc évoluer avec votre activité. Pour garder le site en ligne, les formules d'hébergement et de maintenance Essentiel et Sérénité couvrent l'hébergement, le domaine à votre nom et la maintenance. Pour de petites modifications ponctuelles, il existe aussi les packs Support Light et Confort. Pour une évolution plus importante, je vous prépare un nouveau devis.",
  },
  {
    question: "Travaillez-vous avec des clients situés hors d'Annecy ?",
    answer:
      "Oui. Je suis basée à Sillingy, mais tout se passe par message : le cadre et le prix sont les mêmes que vous soyez à Annecy, ailleurs en Haute-Savoie ou à distance en France.",
  },
  {
    question: "Que comprennent les 30 jours de corrections offertes ?",
    answer:
      "Pendant 30 jours après la mise en ligne, je corrige gratuitement les bugs et je fais les petites retouches, comme un texte, une couleur ou une image. C'est inclus dans chaque offre. Les packs Support (250 € ou 450 € pour 3 mois, avec un nombre d'heures défini) sont autre chose : ils prennent le relais ensuite, si vous voulez pouvoir demander des modifications régulièrement.",
  },
  {
    question: "Que comprennent les formules d'hébergement et de maintenance ?",
    answer:
      "La formule Essentiel, à 35 € par mois, comprend l'hébergement chez Infomaniak en Suisse, le nom de domaine enregistré à votre nom, le certificat SSL, les sauvegardes quotidiennes, les mises à jour de sécurité et les adresses mail professionnelles. La formule Sérénité, à 79 € par mois, reprend le tout, plus 1 h de petites modifications par mois et un bilan mensuel des visites et du référencement Google. Sans engagement : le site et le domaine restent à vous. Vous êtes libre de partir quand vous voulez, avec tout votre site.",
  },
];
