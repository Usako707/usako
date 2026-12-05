import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { plans } from "@/app/_content/home";

const plan = plans.find((p) => p.name === "Application métier");

export function HomeTechSection() {
  if (!plan) return null;

  return (
    <section
      aria-labelledby="applications-metier"
      className="overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_85%_20%,#5b3a9e_0%,#2b1659_65%,#1d0f40_100%)] px-6 py-10 text-white sm:px-10 sm:py-12"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ddd6fe]">
            Applications sur mesure
          </p>
          <h2
            id="applications-metier"
            className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Besoin d&apos;un outil pour votre métier ?
          </h2>
          <p className="leading-relaxed text-white/90">
            Au-delà du site, je développe des applications métier : espace
            client sécurisé, back-office pour gérer vos contenus, connexion à
            vos outils existants. Je travaille avec Symfony et Next.js, et le
            code vous est livré.
          </p>
          <p className="font-heading text-xl font-semibold">{plan.price}</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#fdf3e3] px-6 py-3 text-sm font-semibold text-[#2b1659] transition hover:bg-white"
          >
            Parler de mon projet
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="space-y-3 rounded-2xl border border-white/15 bg-white/[0.06] p-6 text-sm leading-6 text-white/90">
          {plan.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check
                className="mt-1 h-4 w-4 shrink-0 text-[#ddd6fe]"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
