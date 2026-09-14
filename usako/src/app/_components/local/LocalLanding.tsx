import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { LocalNap } from "@/app/_components/local/LocalNap";
import { JsonLd } from "@/app/_components/JsonLd";
import { PageShell } from "@/app/_components/PageShell";
import type { LocalLandingContent } from "@/app/_content/local";
import { localOffers } from "@/app/_content/local";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/site";

export function LocalLanding({ content }: { content: LocalLandingContent }) {
  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: content.title, path: content.path },
          ]),
          serviceJsonLd({
            name: content.title,
            description: content.description,
            path: content.path,
            city: content.city,
          }),
          faqJsonLd(content.faqs),
        ]}
      />

      <main className="mx-auto mt-14 max-w-6xl space-y-20">
        <header className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              {content.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">
              {content.h1}{" "}
              <span className="text-[#5ce1ff]">{content.h1Accent}</span>
            </h1>
            <p className="max-w-2xl text-lg text-slate-300/85">{content.intro}</p>
            <p className="max-w-2xl text-base text-slate-300/75">{content.pitch}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff]"
              >
                Parler de votre projet
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/offres"
                className="inline-flex items-center gap-2 rounded-full border border-[#5ce1ff40] px-5 py-3 text-sm font-semibold text-[#d9f7ff] transition hover:border-[#5ce1ff66] hover:bg-[#5ce1ff14]"
              >
                Voir les offres
              </Link>
            </div>
          </div>
          <LocalNap />
        </header>

        <section className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              pour qui
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              {content.whoTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300/80">{content.whoLead}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {content.whoItems.map((item) => (
              <div
                key={item.title}
                className="glass-card rounded-2xl border border-white/10 p-5"
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300/85">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              approche
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              {content.whyTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300/80">{content.whyLead}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {content.whyItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300/85">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              visibilité
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              {content.seoTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300/80">{content.seoLead}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {content.seoItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300/85">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card space-y-6 rounded-3xl border border-white/10 px-6 py-10 sm:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              offres
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Landing, vitrine ou e-commerce
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300/80">
              Les mêmes formats que sur le reste du site, adaptés à votre
              activité à {content.city} et autour.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {localOffers.map((plan) => (
              <div
                key={plan.name}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div className="text-sm text-slate-300">{plan.name}</div>
                <div className="mt-2 text-2xl font-semibold text-white">
                  {plan.price}
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300/85">
                  {plan.items.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5ce1ff]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link
            href="/offres"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5ce1ff] transition hover:text-[#7fe7ff]"
          >
            Détail des offres et packs support
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        <section className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              zone
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              {content.areaTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300/80">{content.areaLead}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {content.areas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200"
              >
                {area}
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-300/70">
            Vous êtes plutôt du côté de {content.otherCity.name} ?{" "}
            <Link
              href={content.otherCity.href}
              className="text-[#5ce1ff] underline underline-offset-2 transition hover:text-[#7fe7ff]"
            >
              {content.otherCity.label}
            </Link>
            . Hors agglo, le projet se fait à distance — en France, ou plus
            loin si c&apos;est pertinent.
          </p>
        </section>

        <section className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              questions
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Avant de m&apos;écrire
            </h2>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] px-6">
            {content.faqs.map((faq) => (
              <div key={faq.question} className="border-b border-white/10 py-5 last:border-b-0">
                <h3 className="text-sm font-semibold text-white">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold text-white">
            On parle de votre site à {content.city} ?
          </h2>
          <p className="text-slate-300/75">
            Décrivez votre activité, vos délais et ce que vous attendez du
            site. Je reviens avec une proposition claire.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#5ce1ff] px-6 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff]"
            >
              Envoyer un message
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#5ce1ff55]"
            >
              Voir les réalisations
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
