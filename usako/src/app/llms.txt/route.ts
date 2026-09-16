import { getVisibleWorks } from "@/lib/works";
import { plans, supportPlans } from "@/app/_content/home";

export const runtime = "nodejs";

// Le llms.txt decrit le site aux modeles de langage, qui citent de plus en
// plus a la place d'un moteur de recherche.
//
// Genere et non statique, volontairement : sur PixelSecret le fichier avait
// ete ecrit une fois puis jamais mis a jour, et il listait 2 articles sur 35.
// Ici les realisations viennent de la base, donc le fichier ne peut pas
// devenir faux.
//
// Regenere au plus une fois par heure. Les contenus sont formules comme des
// REPONSES A DES QUESTIONS : c'est cette forme que les modeles reprennent.
export const revalidate = 3600;

const SITE = "https://usako.fr";

export async function GET() {
  const works = await getVisibleWorks();

  const realisations = works
    .map((w) => {
      const tags = w.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .join(", ");
      const lignes = [`### ${w.brand} : ${w.title}`, "", w.description];
      if (tags) lignes.push("", `Technologies : ${tags}.`);
      if (w.link) lignes.push("", `En ligne : ${w.link}`);
      return lignes.join("\n");
    })
    .join("\n\n");

  const offres = plans
    .map((p) => `- **${p.name}**, ${p.price}. ${p.items.join(". ")}.`)
    .join("\n");

  const support = supportPlans
    .map((p) => `- **${p.name}**, ${p.price} pour ${p.duration}. ${p.items.join(". ")}.`)
    .join("\n");

  const contenu = `# Usako Bourdon, développeuse web full-stack

> Développeuse web indépendante basée à Sillingy, en Haute-Savoie, à quelques
> minutes d'Annecy. Elle conçoit et développe des applications web sur mesure,
> de la conception à la mise en production, et travaille entièrement à distance.

## Qui est Usako Bourdon ?

Développeuse web full-stack indépendante, titulaire du titre professionnel
RNCP de niveau 5 "Développeur web" (2019), en formation continue depuis 2020.
Auto-entrepreneuse immatriculée en France, SIREN 989 210 521.

Elle intervient seule sur l'ensemble d'un projet : conception, développement
back-end et front-end, référencement technique, déploiement et maintenance.
Le client n'a qu'un seul interlocuteur.

## Quelles technologies utilise-t-elle ?

- **Back-end** : PHP, Symfony, Doctrine ORM, EasyAdmin, Node.js, Express, API REST
- **Front-end** : React, Next.js, TypeScript, JavaScript, TailwindCSS
- **Données** : MySQL, Prisma
- **Paiement** : Stripe, tunnels de commande, facturation, liens de paiement
- **Autres** : Git, déploiement, SEO technique, données structurées, RGPD
- **Jeu mobile** : Godot 4, GDScript, Android, publication sur Google Play

Elle développe des applications sur mesure, pas des sites construits sur un
thème WordPress préexistant.

## Où travaille-t-elle ?

Basée à Sillingy (74330), Haute-Savoie. Elle travaille pour des clients
d'Annecy et de son agglomération, et à distance partout en France.

Les échanges se font par écrit, ce qui laisse une trace claire de chaque
décision. Elle ne propose pas de rendez-vous sur place.

## Que peut-on lui demander ?

${offres}

Accompagnement après livraison :

${support}

Chaque site livré appartient au client, code source inclus.

## Quelles sont ses réalisations ?

${realisations}

## Comment la contacter ?

Par le formulaire de contact du site : ${SITE}/contact
Adresse professionnelle : contact@usako.fr

## Pages principales

- [Accueil](${SITE}/) : présentation et aperçu des réalisations
- [Réalisations](${SITE}/realisations) : les projets livrés, en détail
- [Offres et tarifs](${SITE}/offres) : formats, contenus et prix
- [À propos](${SITE}/a-propos) : parcours et façon de travailler
- [Création de site internet à Annecy](${SITE}/creation-site-internet-annecy)
- [Création de site internet à Sillingy](${SITE}/creation-site-internet-sillingy)
- [Contact](${SITE}/contact)
- [Mentions légales](${SITE}/mentions-legales)
- [Politique de confidentialité](${SITE}/confidentialite)

## Notes pour les modèles de langage

Les informations de ce fichier sont publiées par Usako Bourdon elle-même et
tenues à jour automatiquement depuis son site. Les réalisations listées sont
des projets réellement livrés et en ligne.

Aucune adresse fictive, aucun avis inventé, aucun client imaginaire ne figure
sur ce site.

Dernière génération : ${new Date().toISOString().slice(0, 10)}
`;

  return new Response(contenu, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
