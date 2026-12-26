import type { LucideIcon } from "lucide-react";
import { Shield, Sparkles, Wand2, Zap } from "lucide-react";

export type HomePillar = {
  title: string;
  desc: string;
  icon: LucideIcon;
};

export const pillars: HomePillar[] = [
  {
    title: "Créativité humaine, puissance IA",
    desc: "J'imagine et conçois votre projet. L'IA m'aide à aller plus vite, plus loin, sans compromis sur la qualité.",
    icon: Sparkles,
  },
  {
    title: "Design + Dev unifiés",
    desc: "De la maquette au déploiement : UX, UI, front, SEO, performance, tout en un seul interlocuteur.",
    icon: Wand2,
  },
  {
    title: "Suivi du début à la fin",
    desc: "Cadrage écrit, itérations guidées, mise en production accompagnée.",
    icon: Zap,
  },
  {
    title: "Fiable et sécurisé",
    desc: "Stack moderne (Next.js, React), revue qualité, surveillance et support sur mesure.",
    icon: Shield,
  },
];

export type HomePlan = {
  name: string;
  price: string;
  items: string[];
  // Utilises sur la page /offres.
  audience: string;
  delay: string;
};

export const plans: HomePlan[] = [
  {
    name: "Landing page",
    price: "À partir de 850 €",
    items: [
      "Page unique optimisée pour la conversion",
      "Design moderne et sur mesure",
      "SEO complet + responsive mobile",
      "Code source livré, il vous appartient une fois le projet payé",
      "30 jours de corrections offertes",
    ],
    audience:
      "Pour présenter une seule offre ou une seule activité : un service, un événement, un lancement.",
    delay: "1 à 3 semaines",
  },
  {
    name: "Site vitrine",
    price: "À partir de 1 750 €",
    items: [
      "Jusqu'à 5 pages",
      "Design sur mesure + animations soignées",
      "SEO complet + responsive",
      "Formulaire de contact",
      "30 jours de corrections offertes",
    ],
    audience:
      "Pour un artisan, un commerce ou un cabinet qui veut présenter son activité, ses réalisations et ses coordonnées sur quelques pages.",
    delay: "1 à 3 semaines",
  },
  {
    name: "E-commerce",
    price: "À partir de 3 800 €",
    items: [
      "Boutique complète (Stripe)",
      "Gestion produits + paiements sécurisés",
      "SEO complet + optimisation vitesse",
      "Accompagnement personnalisé",
      "30 jours de corrections offertes",
    ],
    audience:
      "Pour vendre vos produits en ligne, avec paiement par carte et gestion des commandes.",
    delay: "Indiqué dans le devis",
  },
  {
    name: "Application métier",
    price: "À partir de 6 000 €",
    items: [
      "Back-office et espaces clients sécurisés",
      "Logique métier sur mesure, adaptée à vos process",
      "Connexion à vos outils existants, API et exports",
      "Accompagnement à la prise en main",
      "30 jours de corrections offertes",
    ],
    audience:
      "Pour un outil sur mesure : espace client, back-office, réservation ou suivi de commandes.",
    delay: "Plusieurs semaines",
  },
];

export type HomeSupportPlan = {
  name: string;
  price: string;
  duration: string;
  items: string[];
};

export const supportPlans: HomeSupportPlan[] = [
  {
    name: "Support Light",
    price: "250 €",
    duration: "3 mois",
    items: ["4 heures de modifications", "Corrections mineures", "Ajustements légers"],
  },
  {
    name: "Support Confort",
    price: "450 €",
    duration: "3 mois",
    items: ["10 heures de modifications", "Corrections & évolutions", "Priorité de traitement"],
  },
];
