"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Comment ça se passe concrètement ?",
    answer:
      "On commence par un échange par message pour comprendre votre besoin, vos inspirations et vos objectifs. Je vous propose ensuite un prototype en 72 h. Vous validez, on ajuste, puis je développe le site complet avec mise en ligne et accompagnement.",
  },
  {
    question: "Quels sont les délais ?",
    answer:
      "Un prototype est livré en 72 h. Pour un site complet, comptez 1 à 3 semaines selon la complexité (landing page, site vitrine ou e-commerce). Les délais exacts sont définis ensemble au démarrage du projet.",
  },
  {
    question: "Pourquoi pas d'appel téléphonique ?",
    answer:
      "Je travaille exclusivement par message (email). Ça permet des échanges plus réfléchis, une trace écrite de chaque décision, et vous pouvez me contacter à votre rythme sans bloquer de créneau.",
  },
  {
    question: "Que comprend le prix ?",
    answer:
      "Le design sur mesure, le développement, le responsive (mobile/tablette), le SEO de base, la mise en ligne et 30 jours de support après livraison. Pas de frais cachés.",
  },
  {
    question: "Et si je veux des modifications après la livraison ?",
    answer:
      "Vous avez 30 jours de support inclus. Au-delà, des packs support (Light ou Confort) sont disponibles pour des modifications mineures. Les évolutions majeures font l'objet d'un nouveau devis.",
  },
  {
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Virement bancaire ou paiement en ligne par carte bancaire ou PayPal. Un acompte de 30 % est demandé au démarrage, le solde à la livraison.",
  },
  {
    question: "Est-ce que je suis propriétaire de mon site ?",
    answer:
      "Oui, à 100 %. Une fois le projet livré et payé, le code source, le design et le contenu vous appartiennent. Vous êtes libre de le faire évoluer comme vous le souhaitez.",
  },
];

function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left transition"
      >
        <span className="text-sm font-semibold text-white">{question}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#5ce1ff] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-all ${
          open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-sm leading-relaxed text-slate-300/85">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
          questions fréquentes
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">
          Tout ce que vous devez savoir
        </h2>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] px-6">
        {faqs.map((faq) => (
          <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
}
