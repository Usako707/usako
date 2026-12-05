import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { plans } from "@/app/_content/home";

// L'offre "Application métier" a sa propre section, plus bas dans la page.
const offresSite = plans.filter((plan) => plan.name !== "Application métier");

export function HomeOffers() {
  return (
    <section aria-labelledby="offres">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c2a8a]">
          Offres
        </p>
        <h2
          id="offres"
          className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
        >
          Un site adapté à votre activité
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4a3f63]">
          Je m&apos;occupe de tout, du design à la mise en ligne, par message et
          à votre rythme. Le prix est annoncé avant que vous vous engagiez.
        </p>
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {offresSite.map((plan) => (
          <li
            key={plan.name}
            className="flex h-full flex-col rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914]"
          >
            <h3 className="text-base font-semibold text-[#4c2a8a]">
              {plan.name}
            </h3>
            <p className="mt-2 font-heading text-2xl font-semibold text-[#1e1236]">
              {plan.price}
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[#4a3f63]">
              {plan.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[#5b2ea6]"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="mt-10 text-center">
        <Link
          href="/offres"
          className="inline-flex items-center gap-2 rounded-full border border-[#5b2ea6] px-6 py-3 text-sm font-semibold text-[#4c2a8a] transition hover:bg-[#5b2ea6] hover:text-white"
        >
          Voir toutes les offres et le support
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
