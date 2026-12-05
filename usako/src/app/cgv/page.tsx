import Link from "next/link";

import { VioletPage } from "@/app/_components/VioletPage";
import { cgvSections, type CgvPart } from "@/app/_content/cgv";
import { pageMetadata } from "@/lib/site";

// BROUILLON : page non indexee, absente du sitemap et du pied de page, tant
// que Usako n'a pas valide le texte et rempli les emplacements.
export const metadata = {
  ...pageMetadata({
    title: "Conditions générales de vente (brouillon)",
    description:
      "Projet de conditions générales de vente des prestations web d'Usako, à valider avant publication.",
    path: "/cgv",
  }),
  robots: { index: false, follow: false },
};

function Morceau({ part }: { part: CgvPart }) {
  if (typeof part === "string") return <>{part}</>;
  return (
    <mark className="rounded bg-amber-100 px-1.5 py-0.5 font-medium text-amber-900">
      [{part.ph}]
    </mark>
  );
}

export default function CgvPage() {
  return (
    <VioletPage
      eyebrow="Brouillon"
      title="Conditions générales de vente"
      intro="Projet de conditions générales de vente des prestations web d'Usako. Ce texte n'est pas encore validé : les passages entre crochets sont à décider ou à confirmer."
      withContactCta={false}
    >
      <section aria-label="Conditions générales de vente">
        <div className="mx-auto max-w-3xl space-y-10 rounded-2xl border border-[#eadff5] bg-white p-8 shadow-sm shadow-[#2b165914] sm:p-10">
          <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            Brouillon non publié. Cette page est volontairement non indexée et
            absente du pied de page. Elle ne remplace pas l&apos;avis d&apos;un
            juriste.
          </p>

          {cgvSections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="font-heading text-xl font-semibold text-[#1e1236]">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-7 text-[#4a3f63] sm:text-base"
                >
                  {paragraph.map((part, i) => (
                    <Morceau key={i} part={part} />
                  ))}
                </p>
              ))}
            </section>
          ))}

          <p className="border-t border-[#eadff5] pt-6 text-sm text-[#4a3f63]">
            Voir aussi les{" "}
            <Link
              href="/mentions-legales"
              className="font-semibold text-[#4c2a8a] underline underline-offset-4"
            >
              mentions légales
            </Link>{" "}
            et la{" "}
            <Link
              href="/confidentialite"
              className="font-semibold text-[#4c2a8a] underline underline-offset-4"
            >
              politique de confidentialité
            </Link>
            .
          </p>
        </div>
      </section>
    </VioletPage>
  );
}
