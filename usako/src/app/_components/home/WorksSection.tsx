"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { works } from "@/app/_content/home";

export function WorksSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  function go(dir: number) {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + works.length) % works.length);
  }

  const work = works[current];

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
            Réalisations
          </p>
          <h2 className="text-2xl font-semibold text-white">Mes projets</h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-slate-300 transition hover:border-[#5ce1ff55] hover:text-[#5ce1ff]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            {works.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`h-2 rounded-full transition-all ${
                  i === current
                    ? "w-6 bg-[#5ce1ff]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-slate-300 transition hover:border-[#5ce1ff55] hover:text-[#5ce1ff]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-xl shadow-black/25">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={work.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 80 : -80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -80 : 80 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="grid md:grid-cols-2"
          >
            <div className="relative h-64 md:h-80">
              <Image
                src={work.imageSrc}
                alt={work.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 md:bg-gradient-to-r md:from-transparent md:to-black/40" />
              <div className="absolute left-4 top-4 flex gap-2">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#5ce1ff33] bg-black/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] text-[#d6f6ff] backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300/70">
                {work.brand}
              </p>
              <h3 className="text-2xl font-semibold text-white">
                {work.title}
              </h3>
              <p className="text-slate-300/85">{work.description}</p>
              <span className="mt-2 w-fit rounded-full border border-[#5ce1ff33] bg-[#5ce1ff0f] px-3 py-1.5 text-xs text-[#d6f6ff]">
                Sur mesure
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
