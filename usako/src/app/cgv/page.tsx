import Link from "next/link";

import { VioletPage } from "@/app/_components/VioletPage";
import { CGV_VERSION_DATE, cgvSections } from "@/app/_content/cgv";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Conditions générales de vente",
  description:
    "Conditions générales de vente des prestations web d'Usako : devis, acompte, paiement, validation du site, corrections offertes, forfaits Support, abonnements, rétractation et litiges.",
  path: "/cgv",
});

export default function CgvPage() {
  return (
    <VioletPage
      eyebrow="Juridique"
      title="Conditions générales de vente"
      intro={`Conditions applicables aux prestations web d'Usako : création de sites, forfaits Support et abonnements. Version en vigueur à compter du ${CGV_VERSION_DATE}.`}
      withContactCta={false}
    >
      <section aria-label="Conditions générales de vente">
        <div className="mx-auto max-w-3xl space-y-10 rounded-2xl border border-[#eadff5] bg-white p-8 shadow-sm shadow-[#2b165914] sm:p-10">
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
                  {paragraph}
                </p>
              ))}
              {section.form ? (
                <div className="space-y-2 rounded-xl border border-[#eadff5] bg-[#faf7ff] p-5 text-sm leading-7 text-[#4a3f63] sm:text-base">
                  <p className="font-semibold text-[#1e1236]">
                    {section.form.title}
                  </p>
                  {section.form.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              ) : null}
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
