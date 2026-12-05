"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { faqs } from "@/app/_content/faq";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#eadff5] last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-sm font-semibold text-[#1e1236] sm:text-base">
          {question}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#5b2ea6] transition-transform ${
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
          <p className="text-sm leading-relaxed text-[#4a3f63]">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function HomeFaq() {
  return (
    <section aria-labelledby="questions-frequentes">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c2a8a]">
          Questions fréquentes
        </p>
        <h2
          id="questions-frequentes"
          className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
        >
          Tout ce que vous devez savoir
        </h2>
      </div>
      <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#eadff5] bg-white px-6 shadow-sm shadow-[#2b165914]">
        {faqs.map((faq) => (
          <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
}
