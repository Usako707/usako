import Link from "next/link";
import { CookieSettingsButton } from "@/app/_components/CookieSettingsButton";
import { HomeHeader } from "@/app/_components/home/HomeHeader";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de Usako : données collectées, finalités, durée de conservation et vos droits RGPD.",
  path: "/confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <HomeHeader />

      <article className="prose-invert mx-auto mt-14 max-w-3xl space-y-10">
        <header>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
            juridique
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Politique de confidentialité
          </h1>
          <p className="mt-4 text-sm text-slate-300/80">
            Dernière mise à jour : décembre 2026
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Responsable du traitement
          </h2>
          <div className="text-sm leading-relaxed text-slate-300/85">
            <p>Nom : <span className="text-white">Usako Bourdon</span></p>
            <p>
              Email :{" "}
              <span className="text-white">contact [at] usako.fr</span>
              {" "}
              (ou via le{" "}
              <Link
                href="/contact"
                className="text-[#5ce1ff] underline underline-offset-2 transition hover:text-[#7fe7ff]"
              >
                formulaire de contact
              </Link>
              )
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Données collectées
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-300/85">
            <p>
              Les données personnelles collectées sont celles que vous
              fournissez volontairement :
            </p>
            <ul className="ml-4 space-y-1 list-disc">
              <li>
                <span className="text-white">Formulaire de contact :</span> nom,
                adresse email, société (facultatif), message.
              </li>
              <li>
                <span className="text-white">Paiement en ligne :</span> adresse
                email, nom et prénom (facultatif), société (facultatif), adresse
                postale (facultatif).
              </li>
              <li>
                <span className="text-white">Mesure d&apos;audience (uniquement si vous l&apos;acceptez) :</span>{" "}
                pages consultées, type d&apos;appareil et de navigateur,
                provenance approximative (pays, ville) et durée de la visite,
                associés à un identifiant propre à votre navigateur. Aucune
                donnée de ce type n&apos;est collectée si vous refusez.
              </li>
            </ul>
            <p>
              Les données de paiement (numéro de carte, etc.) sont traitées
              exclusivement par notre prestataire{" "}
              <span className="text-white">Stripe</span> et ne transitent
              jamais par nos serveurs.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Finalité du traitement
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-300/85">
            <ul className="ml-4 space-y-1 list-disc">
              <li>Répondre à votre demande de contact et vous proposer un devis.</li>
              <li>Traiter vos paiements et émettre les factures correspondantes.</li>
              <li>Gérer la relation client (suivi de projet, support).</li>
              <li>
                Mesurer la fréquentation du site et comprendre quelles pages
                intéressent les visiteurs, afin de l&apos;améliorer (Google
                Analytics, avec votre consentement).
              </li>
            </ul>
            <p>
              Vos données sont stockées dans une base de données sécurisée et
              ne sont ni vendues, ni transmises à des tiers, à l&apos;exception de
              Stripe pour le traitement des paiements et de Google pour la
              mesure d&apos;audience, si vous l&apos;acceptez.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Cookies</h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-300/85">
            <p>
              Ce site enregistre votre choix concernant les cookies dans le
              stockage de votre navigateur. Aucun cookie publicitaire n&apos;est
              utilisé.
            </p>
            <p>
              <span className="text-white">Google Analytics 4</span> (Google
              Ireland Limited, avec Google LLC aux États-Unis) mesure la
              fréquentation du site. Il n&apos;est chargé{" "}
              <span className="text-white">
                qu&apos;après votre accord
              </span>{" "}
              en cliquant sur « Accepter » dans le bandeau : tant que vous
              n&apos;avez pas choisi, ou si vous refusez, aucun script Google
              n&apos;est téléchargé et aucun cookie de mesure n&apos;est
              déposé. Une fois accepté, il dépose des cookies nommés « _ga » et
              « _ga_ » suivis d&apos;un identifiant, valables 13 mois au
              maximum. Google Analytics 4 n&apos;enregistre pas les adresses
              IP. L&apos;administration du site et la page de paiement ne sont
              jamais mesurées.
            </p>
            <p>
              Vous pouvez changer d&apos;avis à tout moment avec le bouton
              ci-dessous : votre choix est effacé et le bandeau réapparaît.
            </p>
            <div className="pt-1">
              <CookieSettingsButton />
            </div>
            <p>
              Pour en savoir plus sur le traitement des données par Google,
              consultez sa{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5ce1ff] underline underline-offset-2 transition hover:text-[#7fe7ff]"
              >
                politique de confidentialité
              </a>
              .
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Durée de conservation
          </h2>
          <div className="space-y-2 text-sm leading-relaxed text-slate-300/85">
            <ul className="ml-4 space-y-1 list-disc">
              <li>Données de contact : 3 ans à compter du dernier échange.</li>
              <li>Données de facturation : 10 ans (obligation légale comptable).</li>
              <li>Données de paiement : conservées par Stripe selon leur propre politique.</li>
              <li>
                Données de mesure d&apos;audience (Google Analytics) : les
                données d&apos;événements détaillées sont conservées 2 mois, et
                les données liées à un identifiant de navigateur 14 mois au
                maximum. Les rapports agrégés, qui ne permettent pas
                d&apos;identifier une personne, peuvent être conservés plus
                longtemps.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Vos droits</h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
            rectification, de suppression et de portabilité de vos données, ainsi
            que d&apos;un droit d&apos;opposition et de limitation du traitement. Pour
            exercer ces droits, contactez-moi à l&apos;adresse indiquée ci-dessus.
          </p>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Vous pouvez également introduire une réclamation auprès de la{" "}
            <span className="text-white">CNIL</span> (Commission Nationale de
            l&apos;Informatique et des Libertés).
          </p>
        </section>

        <div className="border-t border-white/10 pt-6">
          <Link
            href="/"
            className="text-sm text-[#5ce1ff] underline underline-offset-2 transition hover:text-[#7fe7ff]"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </article>
    </div>
  );
}
