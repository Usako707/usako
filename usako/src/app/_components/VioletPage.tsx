import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { HomeCta } from "@/app/_components/home/HomeCta";
import { VioletHeader } from "@/app/_components/home/VioletHeader";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  secondaryLink?: { href: string; label: string };
  // Petites pastilles sous le texte du bandeau.
  badges?: string[];
  // Affiche le portrait dans le bandeau (page a propos).
  portrait?: { src: string; alt: string };
  // false : pas de bouton "Me contacter" ni de bandeau final (page contact).
  withContactCta?: boolean;
};

// Bandeau violet des pages internes : meme fond, meme barre de navigation
// que l'accueil, sans le portrait.
function PageHero({
  eyebrow,
  title,
  intro,
  secondaryLink,
  badges,
  portrait,
  withContactCta = true,
}: PageHeroProps) {
  return (
    <div className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_78%_42%,#7a55bd_0%,#4a2a8a_34%,#2b1659_70%,#1d0f40_100%)] pb-24 text-white sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <VioletHeader />
        <div
          className={
            portrait
              ? "grid items-center gap-12 pb-4 pt-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:pt-14"
              : "pb-4 pt-10 lg:pt-14"
          }
        >
          <div className="max-w-4xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ddd6fe]">
              {eyebrow}
            </p>
            <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/90">
              {intro}
            </p>
            {badges && badges.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-white/40 px-4 py-1.5 text-sm font-medium"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            ) : null}
            {withContactCta || secondaryLink ? (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {withContactCta ? (
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#fdf3e3] px-6 py-3 text-sm font-semibold text-[#2b1659] transition hover:bg-white"
                  >
                    Me contacter
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : null}
                {secondaryLink ? (
                  <Link
                    href={secondaryLink.href}
                    className="inline-flex items-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
                  >
                    {secondaryLink.label}
                  </Link>
                ) : null}
              </div>
            ) : null}
          </div>
          {portrait ? (
            <div className="flex justify-center lg:justify-end">
              <div className="relative h-60 w-60 overflow-hidden rounded-full border-4 border-white/25 shadow-2xl shadow-black/30 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  width={720}
                  height={720}
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 288px, 240px"
                  quality={75}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

type VioletPageProps = PageHeroProps & {
  children: React.ReactNode;
};

export function VioletPage({ children, ...hero }: VioletPageProps) {
  const avecBandeauContact = hero.withContactCta !== false;
  return (
    <div className="bg-[#fdf8f1]">
      <PageHero {...hero} />
      <main className="relative -mt-12 rounded-t-[40px] bg-[#fdf8f1] sm:-mt-14">
        <div className="mx-auto max-w-6xl space-y-20 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-10">
          {children}
        </div>
        {avecBandeauContact ? <HomeCta /> : null}
      </main>
    </div>
  );
}

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ id, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c2a8a]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mx-auto mt-2 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4a3f63]">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
