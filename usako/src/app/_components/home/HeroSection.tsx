"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";


export function HeroSection() {
  return (
    <section className="relative grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div className="space-y-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300/90">
          <Sparkles className="h-4 w-4 text-[#5ce1ff]" />
          créatrice web + IA
        </p>
        <div className="space-y-4">
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl">
            Votre site web. <br />
            <span className="text-[#5ce1ff]">Sur mesure.</span>
          </h1>
          <p className="max-w-[520px] text-lg text-slate-300/80">
            Je conçois et développe des expériences web qui racontent votre
            histoire et performent — avec l'aide de l'IA pour aller plus vite,
            sans compromis.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff] hover:shadow-lg hover:shadow-[#5ce1ff55]"
          >
            Parlons de votre projet
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#explorer"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth" });
              window.history.replaceState(null, "", "#tab=realisations");
              window.dispatchEvent(new HashChangeEvent("hashchange"));
            }}
            className="flex items-center gap-2 rounded-full border border-[#5ce1ff40] px-5 py-3 text-sm font-semibold text-[#d9f7ff] transition hover:border-[#5ce1ff66] hover:bg-[#5ce1ff14]"
          >
            Voir mes réalisations
          </a>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-300/80">
          <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
          <span>Sites Next.js optimisés · SEO · Animations subtiles</span>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-white/[0.04] blur-2xl" />
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] shadow-xl shadow-black/30">
          <div className="relative h-[420px] w-full">
            <Image
              src="/assets/img.png"
              alt="Création web sur mesure par Usako"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={100}
              unoptimized
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/5 via-transparent to-black/15" />
            <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
              Design & Développement
            </div>
            <div className="absolute right-6 bottom-6 flex items-center gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
              Assisté par IA
            </div>
          </div>
          <div className="grid gap-3 border-t border-white/10 p-4 sm:grid-cols-2">
            <div className="glass-card relative overflow-hidden rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                Création
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Vision humaine
              </h3>
              <p className="mt-1 text-sm text-slate-300/85">
                Storytelling, design émotionnel, cohérence éditoriale.
              </p>
            </div>
            <div className="glass-card relative overflow-hidden rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                Outil
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Intelligence artificielle
              </h3>
              <p className="mt-1 text-sm text-slate-300/85">
                Performance, accessibilité, QA automatisée, déploiement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
