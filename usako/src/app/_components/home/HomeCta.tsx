import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeCta() {
  return (
    <section
      aria-labelledby="contact-accueil"
      className="bg-[linear-gradient(180deg,#2b1659_0%,#1d0f40_100%)] px-4 py-16 text-center text-white sm:px-6 sm:py-20 lg:px-10"
    >
      <div className="mx-auto max-w-2xl space-y-5">
        <h2
          id="contact-accueil"
          className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Parlons de votre projet
        </h2>
        <p className="leading-relaxed text-white/90">
          Décrivez-moi votre activité et ce que vous attendez de votre site.
          Je vous réponds par message sous 24 à 48 h, avec un cadrage écrit et
          un prix clair.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-[#fdf3e3] px-6 py-3 text-sm font-semibold text-[#2b1659] transition hover:bg-white"
        >
          Me contacter
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
