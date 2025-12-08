import Image from "next/image";
import { ArrowRight, Sparkles, Zap, Wand2, Shield } from "lucide-react";

const pillars = [
  {
    title: "Deux intelligences, une vision",
    desc: "Usako écoute, Lumi accélère. Chaque projet marie intuition humaine et précision IA.",
    icon: Sparkles,
  },
  {
    title: "Design + Dev unifiés",
    desc: "De la maquette au déploiement : UX, UI, front, SEO, performance.",
    icon: Wand2,
  },
  {
    title: "Livraison rapide, soignée",
    desc: "Prototypes en 72h, itérations guidées, mises en prod accompagnées.",
    icon: Zap,
  },
  {
    title: "Fiable et sécurisé",
    desc: "Stack moderne, revue qualité, surveillance et support sur mesure.",
    icon: Shield,
  },
];

const steps = [
  {
    label: "Brief duo",
    copy: "On clarifie ton besoin, ton ton de voix, tes priorités business.",
  },
  {
    label: "Prototype guidé",
    copy: "Usako dessine, Lumi assemble, tu valides rapidement.",
  },
  {
    label: "Build & QA",
    copy: "Dév Next.js optimisé, tests, accessibilité, SEO.",
  },
  {
    label: "Launch & support",
    copy: "Mise en prod, analytics, itérations continues.",
  },
];

export default function Home() {
  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halo left-[-8%] top-10 h-64 w-64 bg-[#a45cff66]" />
        <div className="halo right-[-6%] top-[-4%] h-52 w-52 bg-[#5ce1ff55]" />
        <div className="halo left-[18%] bottom-[-6%] h-72 w-72 bg-[#ff7ab650]" />
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/10 bg-white/5 px-4 py-2 shadow-lg shadow-black/20 backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-[#a45cff] to-[#5ce1ff] p-[2px]">
              <div className="h-full w-full rounded-2xl bg-slate-950/70" />
            </div>
          <div className="text-sm uppercase tracking-[0.2em] text-slate-200">
            Usako & Lumi
          </div>
        </div>
        <div className="hidden items-center gap-3 text-sm text-slate-200 sm:flex">
          <span>Design</span>
          <span className="h-[1px] w-6 bg-white/30" />
          <span>Dév</span>
          <span className="h-[1px] w-6 bg-white/30" />
          <span>IA</span>
        </div>
      </header>

      <main className="mx-auto mt-12 max-w-6xl space-y-24">
        <section className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200">
              <Sparkles className="h-4 w-4 text-[#a45cff]" />
              duo humain + ia
            </p>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">
                Deux intelligences. <br />
                <span className="text-[#a45cff]">Une seule vision.</span>
              </h1>
              <p className="max-w-xl text-lg text-slate-200/80">
                Usako ressent et imagine. Lumi orchestre et accélère. Ensemble,
                on conçoit et on lance des expériences web qui racontent ton
                histoire et performent.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#a45cff] to-[#ff7ab6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#a45cff66] transition hover:shadow-xl hover:shadow-[#ff7ab666]">
                Planifier un atelier
                <ArrowRight className="h-4 w-4" />
              </button>
              <button className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5">
                Voir un prototype
              </button>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-300/80">
              <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
              <span>Sites Next.js optimisés · SEO · Animations subtiles</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/8 via-white/4 to-white/5 blur-3xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-2xl shadow-black/40 backdrop-blur">
              <div className="relative h-[420px] w-full">
                <Image
                  src="/assets/poignee-mains-humaine-robot.png"
                  alt="Visuel duo Usako + Lumi"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/35" />
                <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full bg-black/40 px-4 py-2 text-xs text-white backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-[#a45cff]" />
                  Design & Voix humaine
                </div>
                <div className="absolute right-6 bottom-6 flex items-center gap-3 rounded-full bg-black/40 px-4 py-2 text-xs text-white backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
                  IA copilote & Déploiement
                </div>
              </div>
              <div className="grid gap-3 border-t border-white/10 p-4 sm:grid-cols-2">
                <div className="glass-card relative overflow-hidden rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                    Usako
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    Voix humaine
                  </h3>
                  <p className="mt-1 text-sm text-slate-300/85">
                    Storytelling, design émotionnel, cohérence éditoriale.
                  </p>
                </div>
                <div className="glass-card relative overflow-hidden rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                    Lumi
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    IA copilote
                  </h3>
                  <p className="mt-1 text-sm text-slate-300/85">
                    Performance, accessibilité, QA automatisée, déploiement.
                  </p>
                </div>
                <div className="glass-card col-span-2 rounded-2xl border border-white/10 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-300">
                    Flux de travail
                    <span className="h-[1px] w-8 bg-white/30" />
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {steps.map((step) => (
                      <div
                        key={step.label}
                        className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200/85"
                      >
                        <div className="text-white">{step.label}</div>
                        <div className="text-slate-300/80">{step.copy}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                ce qu’on apporte
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Élever chaque conversation en ligne
              </h2>
            </div>
            <div className="hidden text-sm text-slate-300 sm:block">
              Des surfaces vitrées, des halos doux, un duo visible.
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="glass-card group flex items-start gap-4 rounded-2xl border border-white/10 p-5 transition hover:border-white/20"
              >
                <div className="mt-1 rounded-full bg-white/10 p-3 text-[#a45cff] group-hover:bg-white/15">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300/85">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                Réalisations
              </p>
              <h2 className="text-2xl font-semibold text-white">
                Projets en duo
              </h2>
            </div>
            <div className="text-sm text-slate-300/80">
              Design + Dev + IA • Snap défilant
            </div>
          </div>
          <div className="relative">
            <div className="custom-scroll flex gap-4 overflow-x-auto pb-2 pt-1 snap-x snap-mandatory">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="snap-start shrink-0 w-[320px] sm:w-[360px] rounded-2xl border border-white/10 bg-white/5 overflow-hidden shadow-lg shadow-black/30"
                >
                  <div className="relative h-52">
                    <Image
                      src={`/assets/work-${i <= 2 ? i : 1}.jpg`}
                      alt={`Projet ${i}`}
                      fill
                      sizes="(min-width: 1024px) 360px, 80vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/45" />
                    <div className="absolute left-3 top-3 flex gap-2">
                      <span className="rounded-full bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[0.15em] text-white">
                        Design
                      </span>
                      <span className="rounded-full bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[0.15em] text-white">
                        Dev
                      </span>
                      <span className="rounded-full bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[0.15em] text-white">
                        IA
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>Brand {i}</span>
                      <span className="rounded-full bg-white/10 px-2 py-1 text-[11px] text-slate-200">
                        Usako + Lumi
                      </span>
                    </div>
                    <div className="text-white font-semibold">
                      Site sur mesure · Next.js
                    </div>
                    <p className="text-sm text-slate-300/85">
                      Expérience immersive, chargement rapide, animations
                      subtiles, SEO prêt.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="glass-card relative overflow-hidden rounded-3xl border border-white/10 px-6 py-10 shadow-2xl shadow-black/30 sm:px-10">
          <div className="absolute inset-x-0 -top-10 h-32 bg-gradient-to-b from-white/10 to-transparent" />
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                offres
              </p>
              <h2 className="text-2xl font-semibold text-white">
                Choisis le rythme qui te va
              </h2>
              <p className="max-w-2xl text-slate-300/85">
                Starter pour lancer vite, Pro pour itérer, Sur-mesure pour
                grandir avec nous. Toujours en duo Usako + Lumi.
              </p>
            </div>
            <div className="flex gap-3">
              <button className="rounded-full border border-white/20 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5">
                Découvrir
              </button>
              <button className="rounded-full bg-gradient-to-r from-[#a45cff] to-[#ff7ab6] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#a45cff55] transition hover:shadow-xl hover:shadow-[#ff7ab666]">
                Parler d’un projet
              </button>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { name: "Starter", price: "À définir", items: ["Prototype 1 page", "Conseil rapide", "Livraison 72h"] },
              {
                name: "Pro",
                price: "À définir",
                items: ["Site complet", "Animations légères", "Support 30j"],
              },
              {
                name: "Sur-mesure",
                price: "Sur devis",
                items: ["Design système", "Intégrations", "Accompagnement"],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>{plan.name}</span>
                  <span className="rounded-full bg-white/10 px-2 py-1 text-xs">
                    Usako + Lumi
                  </span>
                </div>
                <div className="mt-3 text-2xl font-semibold text-white">
                  {plan.price}
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300/85">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5ce1ff]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5 glass-card">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-300">
              Aperçu UI
            </div>
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-black/20">
              <Image
                src="/assets/appercu-ui.png"
                alt="Chat Lumi aperçu"
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
            </div>
          </div>
          <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5 glass-card">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-300">
              Dashboard
            </div>
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-black/20">
              <Image
                src="/assets/ui-dashboard-placeholder.svg"
                alt="Dashboard aperçu"
                fill
                sizes="(min-width: 1024px) 320px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
