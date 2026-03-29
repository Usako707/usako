import type { Metadata } from "next";
import Link from "next/link";
import { HomeHeader } from "@/app/_components/home/HomeHeader";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Usako",
};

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
            Dernière mise à jour : mars 2026
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Responsable du traitement
          </h2>
          <div className="text-sm leading-relaxed text-slate-300/85">
            <p>Nom : <span className="text-white">[Ton nom complet]</span></p>
            <p>
              Email :{" "}
              <span className="text-white">[ton@email.fr]</span>
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Données collectées
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Les seules données personnelles collectées sont celles que vous
            fournissez volontairement via le formulaire de contact : nom,
            adresse email, société (facultatif) et message.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Finalité du traitement
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Vos données sont utilisées uniquement pour répondre à votre demande
            de contact et vous proposer un devis. Elles ne sont ni vendues, ni
            transmises à des tiers.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Cookies</h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Ce site utilise un cookie fonctionnel pour enregistrer votre choix
            concernant le bandeau cookies. Aucun cookie de suivi ou publicitaire
            n'est utilisé. Un service de mesure d'audience (Google Analytics)
            pourra être ajouté ultérieurement ; dans ce cas, cette politique sera
            mise à jour et votre consentement sera recueilli.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Durée de conservation
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Les données issues du formulaire de contact sont conservées pendant
            une durée maximale de 12 mois, puis supprimées.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Vos droits</h2>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Conformément au RGPD, vous disposez d'un droit d'accès, de
            rectification, de suppression et de portabilité de vos données, ainsi
            que d'un droit d'opposition et de limitation du traitement. Pour
            exercer ces droits, contactez-moi à l'adresse indiquée ci-dessus.
          </p>
          <p className="text-sm leading-relaxed text-slate-300/85">
            Vous pouvez également introduire une réclamation auprès de la{" "}
            <span className="text-white">CNIL</span> (Commission Nationale de
            l'Informatique et des Libertés).
          </p>
        </section>

        <div className="border-t border-white/10 pt-6">
          <Link
            href="/"
            className="text-sm text-[#5ce1ff] underline underline-offset-2 transition hover:text-[#7fe7ff]"
          >
            Retour à l'accueil
          </Link>
        </div>
      </article>
    </div>
  );
}
