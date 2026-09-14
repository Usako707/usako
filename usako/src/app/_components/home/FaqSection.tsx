"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { faqs } from "@/app/_content/faq";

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
