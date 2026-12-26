import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";

import { FaqSection } from "@/app/_components/home/HomeFaq";
import { JsonLd } from "@/app/_components/JsonLd";
import { SectionHeading, VioletPage } from "@/app/_components/VioletPage";
import { plans, supportPlans } from "@/app/_content/home";
import {
  etapes,
  hebergementPlans,
  hebergementPromesse,
  inclus,
  offresFaqs,
} from "@/app/_content/offres";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  SITE_URL,
} from "@/lib/site";

export const metadata = pageMetadata({
  title: "Tarifs de création et d'hébergement de site web à Annecy",
  description:
    "Landing page dès 850 €, site vitrine dès 1 750 €, boutique en ligne dès 3 800 €, application dès 6 000 €. Hébergement et maintenance : 35 € ou 79 € par mois. Prix annoncé avant de vous engager, à Annecy et en Haute-Savoie.",
  path: "/offres",
});

// "À partir de 1 750 €" devient 1750.
function prixMinimum(price: string): number {
  return Number(price.replace(/\D/g, ""));
}

// "À partir de 1 750 €" devient "1 750 €" (espaces insecables).
function prixSeul(price: string): string {
  return price.replace("À partir de ", "").replace(/\s/g, "\u00a0");
}

function offresJsonLd() {
  const creationOffers = plans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    description: plan.audience,
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: prixMinimum(plan.price),
      priceCurrency: "EUR",
    },
    seller: { "@id": `${SITE_URL}/#business` },
  }));

  // Prix fixes mensuels : UnitPriceSpecification, pas un minimum "à partir de".
  const hebergementOffers = hebergementPlans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    description: `${plan.audience} Sans engagement.`,
    priceCurrency: "EUR",
    price: plan.priceAmount,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: plan.priceAmount,
      priceCurrency: "EUR",
      unitText: "mois",
    },
    seller: { "@id": `${SITE_URL}/#business` },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Offres de création, d'hébergement et de maintenance de site web",
    url: `${SITE_URL}/offres`,
    itemListElement: [...creationOffers, ...hebergementOffers],
  };
}

export default function OffresPage() {
  return (
    <VioletPage
      eyebrow="Offres et tarifs"
      title="Création de site web à Annecy : des prix clairs, annoncés d'avance"
      intro="Landing page, site vitrine, boutique en ligne ou application sur mesure : je vous explique ce que chaque formule comprend, pour qui elle est faite et combien elle coûte. Je suis basée à Sillingy, et je travaille pour Annecy, la Haute-Savoie et à distance."
      secondaryLink={{ href: "/realisations", label: "Voir mes réalisations" }}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Offres", path: "/offres" },
        ])}
      />
      <JsonLd data={offresJsonLd()} />
      <JsonLd data={faqJsonLd(offresFaqs)} />

      <section aria-labelledby="formules">
        <SectionHeading
          id="formules"
          eyebrow="Les formules"
          title="Quel site pour quelle activité ?"
          intro="Chaque projet est sur mesure. Les prix ci-dessous sont des points de départ : le prix exact figure dans votre devis. TVA non applicable, article 293 B du CGI."
        />
        {/* Chaque carte occupe 5 lignes de la grille (sous-grille) : titre,
            prix, public, liste et delai restent alignes d'une carte a l'autre. */}
        <ul className="-mb-6 mt-10 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <li
              key={plan.name}
              className="mb-6 grid grid-rows-subgrid gap-y-0 rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914] row-span-5"
            >
              <h3 className="text-base font-semibold text-[#4c2a8a]">
                {plan.name}
              </h3>
              <p className="mt-2 font-heading text-3xl font-semibold text-[#1e1236]">
                <span className="block text-xs font-medium text-[#4a3f63]">
                  À partir de
                </span>
                <span className="whitespace-nowrap">
                  {prixSeul(plan.price)}
                </span>
              </p>
              <p className="mt-3 text-sm leading-6 text-[#4a3f63]">
                {plan.audience}
              </p>
              <ul className="mt-4 space-y-3 border-t border-[#eadff5] pt-5 text-sm leading-6 text-[#4a3f63]">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#5b2ea6]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="flex items-start gap-2 pt-6 text-sm font-semibold text-[#1e1236]">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#5b2ea6]"
                  aria-hidden="true"
                />
                Délai : {plan.delay}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hebergement">
        <SectionHeading
          id="hebergement"
          eyebrow="Hébergement et maintenance"
          title="Garder votre site en ligne, à votre nom"
          intro="Une fois le site livré, je m'occupe de l'hébergement, du nom de domaine et de la maintenance. TVA non applicable, article 293 B du CGI."
        />
        <ul className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
          {hebergementPlans.map((plan) => (
            <li
              key={plan.name}
              className="flex h-full flex-col rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914]"
            >
              <h3 className="text-base font-semibold text-[#4c2a8a]">
                {plan.name}
              </h3>
              <p className="mt-2 font-heading text-3xl font-semibold text-[#1e1236]">
                <span className="whitespace-nowrap">
                  {plan.price.replace(/\s/g, "\u00a0")}
                </span>
                <span className="ml-2 text-sm font-normal text-[#4a3f63]">
                  / {plan.period}
                </span>
              </p>
              <p className="mt-3 text-sm leading-6 text-[#4a3f63]">
                {plan.audience}
              </p>
              <ul className="mt-4 space-y-3 border-t border-[#eadff5] pt-5 text-sm leading-6 text-[#4a3f63]">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#5b2ea6]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-[#4a3f63]">
          {hebergementPromesse}
        </p>
      </section>

      <section aria-labelledby="inclus">
        <SectionHeading
          id="inclus"
          eyebrow="Toujours compris"
          title="Ce qui est inclus dans chaque projet"
          intro="Pas de mauvaise surprise : voici ce que vous avez, quelle que soit la formule choisie."
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {inclus.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex h-full flex-col rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#efe7fb] text-[#5b2ea6]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold leading-snug text-[#1e1236]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#4a3f63]">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="deroulement">
        <SectionHeading
          id="deroulement"
          eyebrow="Le déroulé"
          title="Comment se passe un projet, étape par étape"
          intro="Tout se fait par message, à votre rythme : vous gardez une trace écrite de chaque décision et vous n'avez pas à bloquer de créneau."
        />
        <ol className="-mb-6 mt-10 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
          {etapes.map((etape, index) => (
            <li
              key={etape.title}
              className="mb-6 grid grid-rows-subgrid gap-y-0 rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914] row-span-3"
            >
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#5b2ea6] font-heading text-lg font-semibold text-white"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold leading-snug text-[#1e1236]">
                {etape.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#4a3f63]">
                {etape.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="support">
        <SectionHeading
          id="support"
          eyebrow="Après la livraison"
          title="Les packs Support, pour rester accompagné"
          intro="Les 30 jours de corrections offertes après la mise en ligne sont inclus dans chaque offre. Ensuite, les packs Support prennent le relais : un nombre d'heures défini de petites modifications (ajout de texte, changement de couleurs, ajustements légers). Les demandes plus importantes sont estimées séparément."
        />
        <ul className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
          {supportPlans.map((plan) => (
            <li
              key={plan.name}
              className="flex h-full flex-col rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914]"
            >
              <h3 className="text-base font-semibold text-[#4c2a8a]">
                {plan.name}
              </h3>
              <p className="mt-2 font-heading text-2xl font-semibold text-[#1e1236]">
                {plan.price}
                <span className="ml-2 text-sm font-normal text-[#4a3f63]">
                  pour {plan.duration}
                </span>
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-[#4a3f63]">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#5b2ea6]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-[#4a3f63]">
          Au-delà des heures incluses, la facturation est de 70 € de l&apos;heure.
          Les heures non utilisées à la fin des 3 mois ne sont pas reportées.
        </p>
      </section>

      <section aria-labelledby="local">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#eadff5] bg-white p-8 shadow-sm shadow-[#2b165914] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c2a8a]">
            Près de chez vous
          </p>
          <h2
            id="local"
            className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
          >
            Basée à Sillingy, pour Annecy et la Haute-Savoie
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4a3f63]">
            Vous êtes artisan, commerçant ou à la tête d&apos;une petite
            entreprise à Annecy ou ailleurs en Haute-Savoie ? Votre site doit
            d&apos;abord être trouvé par les personnes qui cherchent près de
            chez vous. Je soigne donc les pages, les textes et la vitesse pour
            les recherches locales, et je vous aide à créer ou à améliorer
            votre fiche Google Business.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#4a3f63]">
            Comme tout se passe par message, il n&apos;y a pas de
            déplacement à prévoir : le prix et la méthode sont les mêmes que
            vous soyez voisin de Sillingy ou à l&apos;autre bout de la France.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
            >
              Voir les sites que j&apos;ai réalisés
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/a-propos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
            >
              Qui suis-je ?
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        id="questions-offres"
        title="Vos questions sur les offres et les prix"
        items={offresFaqs}
      />
    </VioletPage>
  );
}
