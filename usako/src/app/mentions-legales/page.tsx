import Link from "next/link";
import { VioletPage } from "@/app/_components/VioletPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales du site Usako : éditeur, hébergeur et informations légales de la micro-entreprise basée à Sillingy.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <VioletPage
      eyebrow="Juridique"
      title="Mentions légales"
      intro="Éditeur, hébergeur et informations légales du site usako.fr."
      withContactCta={false}
    >
      <section aria-label="Mentions légales">
        <article className="mx-auto max-w-3xl space-y-10 rounded-2xl border border-[#eadff5] bg-white p-8 shadow-sm shadow-[#2b165914] sm:p-10">

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Éditeur du site
          </h2>
          <div className="text-sm leading-7 text-[#4a3f63] sm:text-base">
            <p>Nom : <span className="font-semibold text-[#1e1236]">Usako Bourdon EI</span></p>
            <p>Statut : Micro-entrepreneur</p>
            <p>SIRET : <span className="font-semibold text-[#1e1236]">989 210 521 00013</span></p>
            <p>Adresse : <span className="font-semibold text-[#1e1236]">80 allée des Éperons, 74330 Sillingy, France</span></p>
            <p>Téléphone : <span className="font-semibold text-[#1e1236]">06 32 67 40 79</span></p>
            <p>
              Email :{" "}
              <span className="font-semibold text-[#1e1236]">contact [at] usako.fr</span>
            </p>
            <p className="pt-2 text-[#4a3f63]">
              Les échanges se font de préférence par écrit, via le{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
              >
                formulaire de contact
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">Hébergement</h2>
          <div className="text-sm leading-7 text-[#4a3f63] sm:text-base">
            <p>Hébergeur : <span className="font-semibold text-[#1e1236]">Infomaniak Network SA</span></p>
            <p>Adresse : <span className="font-semibold text-[#1e1236]">Rue Eugène-Marziano 25, 1227 Genève, Suisse</span></p>
            <p>Site web : <span className="font-semibold text-[#1e1236]">https://www.infomaniak.com</span></p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Propriété intellectuelle
          </h2>
          <p className="text-sm leading-7 text-[#4a3f63] sm:text-base">
            L'ensemble du contenu de ce site (textes, images, graphismes, logo,
            icônes, code source) est la propriété exclusive de l'éditeur, sauf
            mention contraire. Toute reproduction, représentation, modification
            ou exploitation, totale ou partielle, est interdite sans
            autorisation écrite préalable.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">Responsabilité</h2>
          <p className="text-sm leading-7 text-[#4a3f63] sm:text-base">
            L'éditeur s'efforce de fournir des informations exactes et à jour,
            mais ne saurait garantir l'absence d'erreurs ou d'omissions. L'usage
            des informations disponibles sur ce site se fait sous la
            responsabilité de l'utilisateur.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Données personnelles
          </h2>
          <p className="text-sm leading-7 text-[#4a3f63] sm:text-base">
            Pour en savoir plus sur la collecte et le traitement de vos données,
            consultez la{" "}
            <Link
              href="/confidentialite"
              className="font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
            >
              politique de confidentialité
            </Link>
            .
          </p>
        </section>
      </article>
      </section>
    </VioletPage>
  );
}
