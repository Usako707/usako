import Link from "next/link";

import { plans } from "@/app/_content/home";

export function OffersSection() {
  return (
    <section className="glass-card relative overflow-hidden rounded-3xl border border-white/10 px-6 py-10 shadow-xl shadow-black/25 sm:px-10">
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-32 bg-gradient-to-b from-[#5ce1ff1a] to-transparent" />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
            offres
          </p>
          <h2 className="text-2xl font-semibold text-white">
            Choisissez le rythme qui vous convient
          </h2>
          <p className="max-w-2xl text-slate-300/85">
            Landing page pour lancer rapidement, site vitrine pour asseoir
            votre présence, e-commerce pour vendre en ligne.
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-3">
          <div className="flex flex-col items-start">
            <Link
              href="/contact"
              className="rounded-full bg-[#5ce1ff] px-4 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff] hover:shadow-lg hover:shadow-[#5ce1ff55]"
            >
              Parler d’un projet
            </Link>
            <p className="mt-2 max-w-[16rem] text-xs leading-relaxed text-slate-300/70">
              Contact 100% écrit - pas d'appel, pas de visio. Tout se fait par
              message, à votre rythme.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-[#5ce1ff55]"
          >
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>{plan.name}</span>
              <span className="rounded-full bg-white/10 px-2 py-1 text-xs">
                Sur mesure
              </span>
            </div>
            <div className="mt-3 text-2xl font-semibold text-white">
              {plan.price}
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-300/85">
              {plan.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5ce1ff]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
