import {
  Calendar,
  Clock,
  Mail,
  Sparkles,
} from "lucide-react";
import { use } from "react";

import { HomeHeader } from "@/app/_components/home/HomeHeader";
import { pageMetadata, SITE_EMAIL, SITE_LOCALITY, SITE_REGION } from "@/lib/site";

import { ContactForm } from "./ContactForm";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Contact",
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

  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halo left-[-6%] top-10 h-56 w-56 bg-[#5ce1ff33]" />
        <div className="halo right-[-2%] bottom-[-12%] h-72 w-72 bg-[#5ce1ff26]" />
      </div>

      <HomeHeader />

      <main className="mx-auto mt-14 max-w-6xl space-y-16">
        {(isSent || errorMessage) && (
          <div
            className={`rounded-2xl border px-5 py-4 text-sm ${
              isSent
                ? "border-[#5ce1ff55] bg-[#5ce1ff12] text-[#d9f7ff]"
                : "border-rose-500/40 bg-rose-500/10 text-rose-100"
            }`}
            role="status"
            aria-live="polite"
          >
            {isSent
              ? "Merci, votre message a bien été envoyé."
              : errorMessage}
          </div>
        )}
        <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:items-end">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              contact
            </p>
            <h1 className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">
              Parlons de votre prochain site.
            </h1>
            <p className="max-w-xl text-lg text-slate-300/80">
              Projet à Annecy, à Sillingy, en Haute-Savoie, ou à distance
              ailleurs en France ? Partagez vos objectifs, vos délais et votre
              univers visuel. Je reviens rapidement avec une proposition
              claire.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-slate-300/80">
            <span className="rounded-full border border-[#5ce1ff40] bg-[#5ce1ff14] px-3 py-2 text-[#d9f7ff]">
              Réponse 24-48h
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2">
              Sur devis
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2">
              100 % à distance
            </span>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="glass-card rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-full border border-[#5ce1ff40] bg-[#5ce1ff14] p-2 text-[#5ce1ff]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Décrivez votre projet
                </h2>
                <p className="text-sm text-slate-300/75">
                  Quelques informations suffisent pour lancer la discussion.
                </p>
              </div>
            </div>

            <ContactForm />
          </div>

          <aside className="space-y-6">
            <div className="glass-card rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30">
              <h3 className="text-lg font-semibold text-white">Infos directes</h3>
              <div className="mt-5 space-y-4 text-sm text-slate-300/80">
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 text-[#5ce1ff]" />
                  <div>
                    <div className="text-white">Contact</div>
                    <div>
                      <a
                        href={`mailto:${SITE_EMAIL}`}
                        className="text-[#5ce1ff] transition hover:text-[#7fe7ff]"
                      >
                        {SITE_EMAIL}
                      </a>
                    </div>
                    <div className="mt-1">
                      {SITE_LOCALITY}, {SITE_REGION}, aussi à distance.
                      Formulaire ci-contre.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-4 w-4 text-[#5ce1ff]" />
                  <div>
                    <div className="text-white">Disponibilités</div>
                    <div>Créneaux à partir de la semaine prochaine.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 text-[#5ce1ff]" />
                  <div>
                    <div className="text-white">Première réponse</div>
                    <div>Sous 24 h ouvrées, par écrit.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30">
              <h3 className="text-lg font-semibold text-white">
                Ce dont j'ai besoin
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300/80">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5ce1ff]" />
                  Objectifs business et message clé.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5ce1ff]" />
                  Références visuelles, sites inspiration.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5ce1ff]" />
                  Pages attendues et fonctionnalités souhaitées.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5ce1ff]" />
                  Contraintes de délais ou de budget.
                </li>
              </ul>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
