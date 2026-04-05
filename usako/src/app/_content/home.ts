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
    desc: "De la maquette au déploiement : UX, UI, front, SEO, performance — tout en un seul interlocuteur.",
    icon: Wand2,
  },
  {
    title: "Livraison rapide, soignée",
    desc: "Prototypes en 72 h, itérations guidées, mises en prod accompagnées.",
    icon: Zap,
  },
  {
    title: "Fiable et sécurisé",
    desc: "Stack moderne (Next.js, React), revue qualité, surveillance et support sur mesure.",
    icon: Shield,
  },
];

export type HomeStep = {
  label: string;
  copy: string;
};

export const steps: HomeStep[] = [
  {
    label: "Brief & écoute",
    copy: "On clarifie ensemble votre besoin, votre ton de voix et vos priorités business.",
  },
  {
    label: "Prototype rapide",
    copy: "Je crée une première version en 72 h, vous validez et on ajuste.",
  },
  {
    label: "Développement & QA",
    copy: "Développement Next.js optimisé, tests, accessibilité et SEO.",
  },
  {
    label: "Lancement & support",
    copy: "Mise en production, analytics, itérations continues.",
  },
];

export type HomeWork = {
  id: number;
  brand: string;
  title: string;
  description: string;
  tags: string[];
  imageSrc: string;
};

export const works: HomeWork[] = [
  {
    id: 1,
    brand: "Projet 01",
    title: "Site sur mesure · Next.js",
    description: "Expérience immersive, chargement rapide, animations subtiles, SEO prêt.",
    tags: ["Design", "Dev", "IA"],
    imageSrc: "/assets/work-1.jpg",
  },
  {
    id: 2,
    brand: "Projet 02",
    title: "Site sur mesure · Next.js",
    description: "Expérience immersive, chargement rapide, animations subtiles, SEO prêt.",
    tags: ["Design", "Dev", "IA"],
    imageSrc: "/assets/work-2.jpg",
  },
  {
    id: 3,
    brand: "Projet 03",
    title: "Site sur mesure · Next.js",
    description: "Expérience immersive, chargement rapide, animations subtiles, SEO prêt.",
    tags: ["Design", "Dev", "IA"],
    imageSrc: "/assets/work-1.jpg",
  },
  {
    id: 4,
    brand: "Projet 04",
    title: "Site sur mesure · Next.js",
    description: "Expérience immersive, chargement rapide, animations subtiles, SEO prêt.",
    tags: ["Design", "Dev", "IA"],
    imageSrc: "/assets/work-1.jpg",
  },
];

export type HomePlan = {
  name: string;
  price: string;
  items: string[];
};

export const plans: HomePlan[] = [
  {
    name: "Landing page",
    price: "À partir de 500 €",
    items: ["Page unique optimisée", "Design sur mesure", "Livraison 72 h"],
  },
  {
    name: "Site vitrine",
    price: "À partir de 1 200 €",
    items: ["Jusqu'à 5 pages", "Animations légères", "SEO & responsive", "Support 30 j"],
  },
  {
    name: "E-commerce",
    price: "À partir de 3 000 €",
    items: ["Boutique complète", "Paiement Stripe", "Gestion produits", "Accompagnement"],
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
