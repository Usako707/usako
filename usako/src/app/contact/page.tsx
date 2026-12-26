import {
  Calendar,
  Check,
  Clock,
  Mail,
  Sparkles,
} from "lucide-react";
import { use } from "react";

import { VioletPage } from "@/app/_components/VioletPage";
import { pageMetadata, SITE_LOCALITY, SITE_REGION } from "@/lib/site";

import { ContactForm } from "./ContactForm";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Contact et devis site web à Annecy et en Haute-Savoie | Usako",
  description:
    "Parlons de votre site internet à Annecy, Sillingy, en Haute-Savoie, ou à distance ailleurs en France. Réponse sous 24-48 h, uniquement par message.",
  path: "/contact",
});

type ContactPageProps = {
  searchParams?: Promise<{
    sent?: string;
    error?: string;
  }>;
};

export default function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedSearchParams = searchParams ? use(searchParams) : undefined;
  const isSent = resolvedSearchParams?.sent === "1";
  const error = resolvedSearchParams?.error;
  const errorMessage =
    error === "config"
      ? "Le formulaire n'est pas configuré pour l'envoi email."
      : error === "invalid"
      ? "Merci de vérifier les champs obligatoires."
      : error === "send"
      ? "L'envoi a échoué. Réessaie dans un instant."
      : error === "spam"
      ? "Envoi trop rapide. Merci de réessayer."
      : error === "ratelimit"
      ? "Trop de messages envoyés. Réessaie dans une heure."
      : error === "captcha"
      ? "Vérification anti-robot échouée. Merci de réessayer."
      : null;

  const carte =
    "rounded-2xl border border-[#eadff5] bg-white shadow-sm shadow-[#2b165914]";

  return (
    <VioletPage
      eyebrow="Contact"
      title="Parlons de votre prochain site."
      intro="Projet à Annecy, à Sillingy, en Haute-Savoie, ou à distance ailleurs en France ? Partagez vos objectifs, vos délais et votre univers visuel. Je reviens rapidement avec une proposition claire."
      badges={["Réponse 24-48h", "Sur devis", "100 % à distance"]}
      withContactCta={false}
    >
      {(isSent || errorMessage) && (
        <div
          className={`rounded-2xl border px-5 py-4 text-sm ${
            isSent
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-rose-300 bg-rose-50 text-rose-900"
          }`}
          role="status"
          aria-live="polite"
        >
          {isSent ? "Merci, votre message a bien été envoyé." : errorMessage}
        </div>
      )}

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className={`${carte} p-6 sm:p-8`}>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[#efe7fb] p-2 text-[#5b2ea6]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
                Décrivez votre projet
              </h2>
              <p className="text-sm text-[#4a3f63]">
                Quelques informations suffisent pour lancer la discussion.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>

        <aside className="flex flex-col gap-6">
          <div className={`${carte} p-6`}>
            <h2 className="font-heading text-lg font-semibold text-[#1e1236]">
              Infos directes
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-6 text-[#4a3f63]">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#5b2ea6]" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#1e1236]">Contact</div>
                  <div className="mt-1">
                    {SITE_LOCALITY}, {SITE_REGION}, aussi à distance.
                    Utilisez le formulaire ci-contre.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-1 h-4 w-4 shrink-0 text-[#5b2ea6]" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#1e1236]">Disponibilités</div>
                  <div>Créneaux à partir de la semaine prochaine.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#5b2ea6]" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-[#1e1236]">Première réponse</div>
                  <div>Sous 24 à 48 h ouvrées, par écrit.</div>
                </div>
              </div>
            </div>
          </div>

          <div className={`${carte} flex-1 p-6`}>
            <h2 className="font-heading text-lg font-semibold text-[#1e1236]">
              Ce dont j&apos;ai besoin
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#4a3f63]">
              {[
                "Objectifs business et message clé.",
                "Références visuelles, sites inspiration.",
                "Pages attendues et fonctionnalités souhaitées.",
                "Contraintes de délais ou de budget.",
              ].map((besoin) => (
                <li key={besoin} className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#5b2ea6]" aria-hidden="true" />
                  {besoin}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </VioletPage>
  );
}
