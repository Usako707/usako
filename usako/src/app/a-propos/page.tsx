import { VioletPage } from "@/app/_components/VioletPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "À propos",
  description:
    "Usako, développeuse web full-stack à Sillingy. Applications Symfony et Next.js sur mesure pour Annecy, la Haute-Savoie et des clients à distance. Pas de templates, du code pensé pour durer.",
  path: "/a-propos",
});

const facons = [
  {
    title: "Sur mesure",
    text: "Pas de WordPress, pas de thèmes prêts à l'emploi. Du code écrit pour votre projet, optimisé pour la performance et le SEO.",
  },
  {
    title: "Par message",
    text: "Tout se fait par écrit. Des échanges réfléchis, une trace de chaque décision, à votre rythme.",
  },
  {
    title: "Du back-office à la mise en ligne",
    text: "Front-end, back-end, base de données, paiement et déploiement. Un seul interlocuteur, pas trois prestataires à coordonner.",
  },
  {
    title: "Disponible",
    text: "30 jours de corrections offertes après la mise en ligne, puis des packs Support si vous voulez être accompagné. Je reste joignable pour vos questions.",
  },
];

export default function AProposPage() {
  return (
    <VioletPage
      eyebrow="À propos"
      title="Je m'appelle Usako."
      intro="Développeuse web full-stack, basée à Sillingy (Haute-Savoie), et à distance partout en France."
      secondaryLink={{ href: "/realisations", label: "Voir mes réalisations" }}
      portrait={{
        src: "/usako-portrait.webp",
        alt: "Usako, créatrice de sites web à Sillingy",
      }}
    >
      <section aria-label="Présentation">
        <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-[#eadff5] bg-white p-8 text-base leading-relaxed text-[#4a3f63] shadow-sm shadow-[#2b165914] sm:p-10 sm:text-lg">
          <p>
            Je conçois et développe des sites et des applications sur mesure,
            en{" "}
            <strong className="font-semibold text-[#1e1236]">
              Symfony, PHP, React et Next.js
            </strong>
            , pour les indépendants et les entreprises d&apos;Annecy, de
            Sillingy et plus largement de Haute-Savoie, et à distance partout
            ailleurs.
          </p>

          <p>
            Une vitrine, une boutique en ligne, ou une véritable application
            métier : espace client sécurisé, back-office pour gérer vos
            contenus vous-même, paiement en ligne, gestion documentaire.
            J&apos;ai livré des applications de ce type pour un photographe
            professionnel et pour une boutique de création, et elles tournent
            aujourd&apos;hui en production.
          </p>

          <p>
            Pas de templates, pas de sites génériques. Chaque projet est
            développé spécifiquement pour vous, avec du{" "}
            <strong className="font-semibold text-[#1e1236]">
              code propre, rapide et pensé pour durer
            </strong>
            . Titre professionnel RNCP de développeur web, et formation
            continue depuis 2020.
          </p>

          <p>
            Je travaille uniquement par message, je suis réactive et
            transparente. Comme la plupart des développeurs aujourd&apos;hui,
            je m&apos;appuie sur des outils d&apos;intelligence artificielle
            pour aller plus vite. Ce que vous recevez reste conçu, relu et
            assumé par moi.
          </p>

          <p>
            Je livre des sites dont vous êtes propriétaire à 100 % (code source
            inclus) et je reste disponible après la livraison.
          </p>
        </div>
      </section>

      <section aria-labelledby="facon-de-travailler">
        <div className="text-center">
          <h2
            id="facon-de-travailler"
            className="font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
          >
            Ma façon de travailler
          </h2>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {facons.map((facon) => (
            <li
              key={facon.title}
              className="flex h-full flex-col rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914]"
            >
              <h3 className="text-base font-semibold leading-snug text-[#1e1236]">
                {facon.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#4a3f63]">
                {facon.text}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </VioletPage>
  );
}
