import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { JsonLd } from "@/app/_components/JsonLd";
import { PageShell } from "@/app/_components/PageShell";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/site";
import { getVisibleWorks } from "@/lib/works";

export const metadata = pageMetadata({
  title: "Réalisations",
  description:
    "Sites web conçus par Usako : design sur mesure, Next.js et SEO. Projets pour des marques et indépendants, depuis Sillingy en Haute-Savoie.",
  path: "/realisations",
});

export const revalidate = 3600;

export default async function RealisationsPage() {
  const works = await getVisibleWorks();

  return (
    <PageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Réalisations", path: "/realisations" },
        ])}
      />
      <main className="mx-auto mt-14 max-w-6xl space-y-12">
        <header className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
            réalisations
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">
            Sites conçus sur mesure
          </h1>
          <p className="max-w-2xl text-lg text-slate-300/80">
            Une sélection de projets : design, développement Next.js et mise
            en ligne. Chaque site appartient à son client, code source inclus.
          </p>
        </header>

        {works.length === 0 ? (
          <div className="glass-card rounded-3xl border border-white/10 p-8 text-slate-300/80">
            <p>
              Les projets visibles seront bientôt listés ici. En attendant,
              vous pouvez{" "}
              <Link
                href="/contact"
                className="text-[#5ce1ff] underline underline-offset-2 hover:text-[#7fe7ff]"
              >
                me décrire le vôtre
              </Link>{" "}
              ou consulter les{" "}
              <Link
                href="/offres"
                className="text-[#5ce1ff] underline underline-offset-2 hover:text-[#7fe7ff]"
              >
                offres
              </Link>
              .
            </p>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {works.map((work) => {
              const tags = work.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean);

              return (
                <li
                  key={work.id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-xl shadow-black/25"
                >
                  <div className="relative h-56">
                    {work.imageSrc ? (
                      <Image
                        src={work.imageSrc}
                        alt={work.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top"
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-white/[0.02] text-slate-500">
                        Pas d&apos;image
                      </div>
                    )}
                  </div>
                  <div className="space-y-3 p-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                      {work.brand}
                    </p>
                    <h2 className="text-xl font-semibold text-white">
                      {work.title}
                    </h2>
                    <p className="text-sm text-slate-300/85">{work.description}</p>
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#5ce1ff33] bg-[#5ce1ff0f] px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] text-[#d6f6ff]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {work.link && (
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-[#5ce1ff] transition hover:text-[#7fe7ff]"
                      >
                        Voir le site
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="space-y-3 text-center">
          <p className="text-lg text-white">Un projet dans le même esprit ?</p>
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-[#5ce1ff] px-6 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff]"
          >
            Parlons-en
          </Link>
        </div>
      </main>
    </PageShell>
  );
}
