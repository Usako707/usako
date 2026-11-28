import Link from "next/link";
import { HomeHeader } from "@/app/_components/home/HomeHeader";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales du site Usako : éditeur, hébergeur et informations légales de la micro-entreprise basée à Sillingy.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <HomeHeader />

      <article className="prose-invert mx-auto mt-14 max-w-3xl space-y-10">
        <header>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
            juridique
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Mentions légales
          </h1>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Éditeur du site
          </h2>
          <div className="text-sm leading-relaxed text-slate-300/85">
            <p>Nom : <span className="text-white">Usako Bourdon</span></p>
            <p>Statut : Micro-entrepreneur</p>
            <p>SIRET : <span className="text-white">989 210 521 00013</span></p>
            <p>Adresse : <span className="text-white">80 allée des Éperons, 74330 Sillingy, France</span></p>
            <p>Téléphone : <span className="text-white">06 32 67 40 79</span></p>
            <p>
              Email :{" "}
              <span className="text-white">contact [at] usako.fr</span>
            </p>
            <p className="pt-2 text-slate-300/70">
              Les échanges se font de préférence par écrit, via le{" "}
              <Link
                href="/contact"
                className="text-[#5ce1ff] underline underline-offset-2 transition hover:text-[#7fe7ff]"
              >
                formulaire de contact
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Hébergement</h2>
          <div className="text-sm leading-relaxed text-slate-300/85">
            <p>Hébergeur : <span className="text-white">Infomaniak Network SA</span></p>
            <p>Adresse : <span className="text-white">Rue Eugène-Marziano 25, 1227 Genève, Suisse</span></p>
            <p>Site web : <span className="text-white">https://www.infomaniak.com</span></p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Propriété intellectuelle
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            L'ensemble du contenu de ce site (textes, images, graphismes, logo,
            icônes, code source) est la propriété exclusive de l'éditeur, sauf
            mention contraire. Toute reproduction, représentation, modification
            ou exploitation, totale ou partielle, est interdite sans
            autorisation écrite préalable.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Responsabilité</h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            L'éditeur s'efforce de fournir des informations exactes et à jour,
            mais ne saurait garantir l'absence d'erreurs ou d'omissions. L'usage
            des informations disponibles sur ce site se fait sous la
            responsabilité de l'utilisateur.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Données personnelles
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Pour en savoir plus sur la collecte et le traitement de vos données,
            consultez la{" "}
            <Link
              href="/confidentialite"
              className="text-[#5ce1ff] underline underline-offset-2 transition hover:text-[#7fe7ff]"
            >
              politique de confidentialité
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
