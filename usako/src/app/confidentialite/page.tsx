import Link from "next/link";
import { CookieSettingsButton } from "@/app/_components/CookieSettingsButton";
import { VioletPage } from "@/app/_components/VioletPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de Usako : données collectées, finalités, durée de conservation et vos droits RGPD.",
  path: "/confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <VioletPage
      eyebrow="Juridique"
      title="Politique de confidentialité"
      intro="Dernière mise à jour : décembre 2026"
      withContactCta={false}
    >
      <section aria-label="Politique de confidentialité">
        <article className="mx-auto max-w-3xl space-y-10 rounded-2xl border border-[#eadff5] bg-white p-8 shadow-sm shadow-[#2b165914] sm:p-10">

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Responsable du traitement
          </h2>
          <div className="text-sm leading-7 text-[#4a3f63] sm:text-base">
            <p>Nom : <span className="font-semibold text-[#1e1236]">Usako Bourdon</span></p>
            <p>
              Email :{" "}
              <span className="font-semibold text-[#1e1236]">contact [at] usako.fr</span>
              {" "}
              (ou via le{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
              >
                formulaire de contact
              </Link>
              )
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Données collectées
          </h2>
          <div className="space-y-3 text-sm leading-7 text-[#4a3f63] sm:text-base">
            <p>
              Les données personnelles collectées sont celles que vous
              fournissez volontairement :
            </p>
            <ul className="ml-4 space-y-1 list-disc">
              <li>
                <span className="font-semibold text-[#1e1236]">Formulaire de contact :</span> nom,
                adresse email, société (facultatif), budget
                (facultatif), délais souhaités (facultatif), message.
              </li>
              <li>
                <span className="font-semibold text-[#1e1236]">Paiement en ligne :</span> adresse
                email, nom et prénom (facultatif), société (facultatif), adresse
                postale (facultatif), numéro de devis ou de facture
                (facultatif).
              </li>
              <li>
                <span className="font-semibold text-[#1e1236]">Mesure d&apos;audience (uniquement si vous l&apos;acceptez) :</span>{" "}
                pages consultées, type d&apos;appareil et de navigateur,
                provenance approximative (pays, ville) et durée de la visite,
                associés à un identifiant propre à votre navigateur. Aucune
                donnée de ce type n&apos;est collectée si vous refusez.
              </li>
              <li>
                <span className="font-semibold text-[#1e1236]">Sécurité des formulaires :</span>{" "}
                le formulaire de contact et la page de paiement utilisent
                Cloudflare Turnstile pour empêcher les envois automatisés. Ce
                service reçoit des informations techniques, dont votre adresse
                IP et des données sur votre navigateur.
              </li>
            </ul>
            <p>
              Les données de paiement (numéro de carte, etc.) sont traitées
              exclusivement par notre prestataire{" "}
              <span className="font-semibold text-[#1e1236]">Stripe</span> et ne transitent
              jamais par nos serveurs.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Finalité du traitement
          </h2>
          <div className="space-y-3 text-sm leading-7 text-[#4a3f63] sm:text-base">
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
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Bases légales
          </h2>
          <div className="space-y-3 text-sm leading-7 text-[#4a3f63] sm:text-base">
            <ul className="ml-4 space-y-1 list-disc">
              <li>
                <span className="font-semibold text-[#1e1236]">Demandes de contact et devis :</span>{" "}
                les mesures précontractuelles prises à votre demande (article
                6.1.b du RGPD).
              </li>
              <li>
                <span className="font-semibold text-[#1e1236]">Paiements, factures et suivi de projet :</span>{" "}
                l&apos;exécution du contrat (article 6.1.b du RGPD) et, pour la
                conservation des factures, une obligation légale (article 6.1.c
                du RGPD).
              </li>
              <li>
                <span className="font-semibold text-[#1e1236]">Mesure d&apos;audience :</span> votre
                consentement (article 6.1.a du RGPD), que vous pouvez retirer à
                tout moment.
              </li>
              <li>
                <span className="font-semibold text-[#1e1236]">Sécurité des formulaires :</span>{" "}
                l&apos;intérêt légitime à protéger le site contre les envois
                automatisés et les abus (article 6.1.f du RGPD).
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Destinataires et hébergement
          </h2>
          <div className="space-y-3 text-sm leading-7 text-[#4a3f63] sm:text-base">
            <p>
              Le site et sa base de données sont hébergés par{" "}
              <span className="font-semibold text-[#1e1236]">Infomaniak Network SA</span>, Rue
              Eugène-Marziano 25, 1227 Genève, Suisse. Les messages envoyés
              depuis le formulaire de contact arrivent par courriel dans la
              boîte de contact d&apos;Usako. Vos données ne sont ni vendues, ni
              transmises à des tiers, à l&apos;exception des prestataires
              suivants, qui interviennent pour le fonctionnement du site :
            </p>
            <ul className="ml-4 space-y-1 list-disc">
              <li>Infomaniak, pour l&apos;hébergement du site et de la base de données ;</li>
              <li>Stripe, pour le traitement des paiements ;</li>
              <li>Cloudflare, pour la protection des formulaires contre les robots (Turnstile) ;</li>
              <li>Google, pour la mesure d&apos;audience, uniquement si vous l&apos;acceptez.</li>
            </ul>
            <p>
              La Suisse bénéficie d&apos;une décision d&apos;adéquation de la
              Commission européenne. Lorsque Google ou Stripe traitent des
              données en dehors de l&apos;Union européenne, ce transfert est
              encadré par les garanties prévues par le RGPD, comme le cadre de
              protection des données UE-États-Unis ou les clauses contractuelles
              types de la Commission européenne.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">Cookies</h2>
          <div className="space-y-3 text-sm leading-7 text-[#4a3f63] sm:text-base">
            <p>
              Ce site enregistre votre choix concernant les cookies dans le
              stockage de votre navigateur. Aucun cookie publicitaire n&apos;est
              utilisé.
            </p>
            <p>
              <span className="font-semibold text-[#1e1236]">Google Analytics 4</span> (Google
              Ireland Limited, avec Google LLC aux États-Unis) mesure la
              fréquentation du site. Il n&apos;est chargé{" "}
              <span className="font-semibold text-[#1e1236]">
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
                className="font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
              >
                politique de confidentialité
              </a>
              .
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
            Durée de conservation
          </h2>
          <div className="space-y-2 text-sm leading-7 text-[#4a3f63] sm:text-base">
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

        <section className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-[#1e1236]">Vos droits</h2>
          <p className="text-sm leading-7 text-[#4a3f63] sm:text-base">
            Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
            rectification, de suppression et de portabilité de vos données, ainsi
            que d&apos;un droit d&apos;opposition et de limitation du traitement. Pour
            exercer ces droits, contactez-moi à l&apos;adresse indiquée ci-dessus.
          </p>
          <p className="text-sm leading-7 text-[#4a3f63] sm:text-base">
            Vous pouvez également introduire une réclamation auprès de la{" "}
            <span className="font-semibold text-[#1e1236]">CNIL</span> (Commission Nationale de
            l&apos;Informatique et des Libertés).
          </p>
        </section>

        <div className="border-t border-[#eadff5] pt-6">
          <Link
            href="/"
            className="text-sm font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </article>
      </section>
    </VioletPage>
  );
}
