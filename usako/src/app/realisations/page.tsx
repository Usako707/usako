import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CreditCard, Lock, Settings2 } from "lucide-react";

import { FaqSection } from "@/app/_components/home/HomeFaq";
import { HomeReviews } from "@/app/_components/home/HomeReviews";
import { JsonLd } from "@/app/_components/JsonLd";
import { SectionHeading, VioletPage } from "@/app/_components/VioletPage";
import type { FaqItem } from "@/app/_content/faq";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  SITE_URL,
} from "@/lib/site";
import { getVisibleWorks } from "@/lib/works";

export const metadata = pageMetadata({
  title: "Réalisations : sites web sur mesure, Haute-Savoie",
  description:
    "Les sites créés par Usako, créatrice web à Sillingy : site de photographe avec albums privés, boutique en ligne, plateforme et jeu mobile. Voir les projets et les avis.",
  path: "/realisations",
});

export const revalidate = 3600;

const points = [
  {
    icon: Settings2,
    title: "Un site que vous gérez vous-même",
    text: "Le site du photographe et la boutique A&M Création ont chacun un back-office : leurs propriétaires gèrent leur contenu sans toucher au code.",
  },
  {
    icon: CreditCard,
    title: "Vendre et être payé en ligne",
    text: "La boutique A&M Création encaisse par Stripe, avec factures PDF et comptes clients. PixelSecret propose aussi le paiement en ligne à ses membres.",
  },
  {
    icon: Lock,
    title: "Des espaces privés et sécurisés",
    text: "Albums privés et espace client pour le photographe, espace membre pour PixelSecret : des accès protégés pour les clients et les membres.",
  },
];

const realisationsFaqs: FaqItem[] = [
  {
    question: "Puis-je voir les sites en ligne ?",
    answer:
      "Oui. Chaque projet de cette page a un lien « Voir le site » qui ouvre le vrai site, dans un nouvel onglet. Vous pouvez le parcourir comme n'importe quel visiteur.",
  },
  {
    question: "À qui appartient un site que vous créez ?",
    answer:
      "À son client. Une fois le projet livré et payé, le code source, le design et le contenu vous appartiennent, et votre nom de domaine est à votre nom. Personne ne peut vous reprendre votre site.",
  },
  {
    question: "Faut-il un gros budget pour un site comme ceux-là ?",
    answer:
      "Les projets présentés ici sont parmi les plus complets. Pour une activité locale, une landing page démarre à 850 € et un site vitrine à 1 750 €, avec le prix annoncé avant que vous vous engagiez. Tout est détaillé sur la page des offres.",
  },
  {
    question: "Pourquoi utilisez-vous des technologies différentes selon les projets ?",
    answer:
      "Je choisis l'outil selon le besoin : Symfony pour un site avec espace client et back-office, React et Node.js pour une plateforme très interactive, Godot pour un jeu mobile. Pour un site d'artisan, vous n'avez pas à vous en soucier : je m'en occupe.",
  },
  {
    question: "Créez-vous aussi des applications ou des jeux ?",
    answer:
      "Oui. J'ai développé de bout en bout un jeu mobile, publié sur Google Play, ainsi que plusieurs applications web. Si vous avez un outil sur mesure en tête, parlez-m'en par message et je vous dirai si c'est faisable.",
  },
];

export default async function RealisationsPage() {
  const works = await getVisibleWorks();

  return (
    <VioletPage
      eyebrow="Réalisations"
      title="Des sites web sur mesure, du site vitrine à la boutique en ligne"
      intro="Voici les projets que j'ai conçus et développés depuis Sillingy, en Haute-Savoie. Chacun répond à un besoin précis, comme le vôtre : un site de photographe avec albums privés, une boutique en ligne, une plateforme et un jeu mobile."
      secondaryLink={{ href: "/offres", label: "Voir les offres et les prix" }}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Réalisations", path: "/realisations" },
        ])}
      />
      <JsonLd data={faqJsonLd(realisationsFaqs)} />
      {works.length > 0 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Réalisations de Usako",
            url: `${SITE_URL}/realisations`,
            itemListElement: works.map((work, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `${work.brand} : ${work.title}`,
              ...(work.link ? { url: work.link } : {}),
            })),
          }}
        />
      ) : null}

      <section aria-labelledby="projets">
        <SectionHeading
          id="projets"
          eyebrow="Mes projets"
          title="Des sites réels, en ligne aujourd'hui"
          intro="Pour chaque projet : ce que j'ai construit et les outils utilisés."
        />

        {works.length === 0 ? (
          <p className="mx-auto mt-8 max-w-xl text-center text-[#4a3f63]">
            Les projets seront bientôt listés ici. En attendant, vous pouvez{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#4c2a8a] underline underline-offset-4 hover:text-[#2b1659]"
            >
              me décrire le vôtre
            </Link>{" "}
            ou consulter les{" "}
            <Link
              href="/offres"
              className="font-semibold text-[#4c2a8a] underline underline-offset-4 hover:text-[#2b1659]"
            >
              offres
            </Link>
            .
          </p>
        ) : (
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {works.map((work, index) => {
              const tags = work.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean);

              return (
                <li
                  key={work.id}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#eadff5] bg-white shadow-sm shadow-[#2b165914]"
                >
                  <div className="relative aspect-[16/9] w-full bg-[#efe7fb]">
                    {work.imageSrc ? (
                      <Image
                        src={work.imageSrc}
                        alt={`Capture du site ${work.brand}`}
                        fill
                        sizes="(min-width: 768px) 560px, 100vw"
                        quality={75}
                        priority={index < 2}
                        className="object-cover object-top"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5b2ea6]">
                      {work.brand}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-[#1e1236]">
                      {work.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#4a3f63]">
                      {work.description}
                    </p>
                    {tags.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-[#efe7fb] px-3 py-1 text-xs font-medium text-[#4c2a8a]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {work.link ? (
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#4c2a8a] transition hover:text-[#2b1659]"
                      >
                        Voir le site
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="mt-auto pt-5" />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="points-communs">
        <SectionHeading
          id="points-communs"
          eyebrow="Ce que ça change pour vous"
          title="Ce que ces projets ont en commun"
          intro="Que vous soyez photographe, commerçant ou artisan, on retrouve les mêmes besoins : être autonome, être payé, protéger ses clients."
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {points.map(({ icon: Icon, title, text }) => (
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

      <HomeReviews />

      <section aria-labelledby="votre-projet">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#eadff5] bg-white p-8 shadow-sm shadow-[#2b165914] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c2a8a]">
            Et pour vous ?
          </p>
          <h2
            id="votre-projet"
            className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
          >
            Un projet à Annecy ou en Haute-Savoie ?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4a3f63]">
            Un site vitrine pour un artisan ne ressemble pas à une boutique en
            ligne, mais la méthode est la même : vous me parlez de votre
            activité par message, je vous envoie un cadrage écrit avec un prix
            clair, puis je conçois votre site et je le mets en ligne. Vous
            gardez la propriété de tout.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/offres"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
            >
              Découvrir les offres et les prix
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
            >
              Me décrire mon projet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        id="questions-realisations"
        title="Vos questions sur mes réalisations"
        items={realisationsFaqs}
      />
    </VioletPage>
  );
}
