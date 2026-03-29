import { pillars } from "@/app/_content/home";

export function PillarsSection() {
  return (
    <section className="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
            ce que je vous apporte
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Élever chaque conversation en ligne
          </h2>
        </div>
        <div className="hidden max-w-xs text-sm text-slate-300/70 sm:block">
          Design, développement et IA réunis en un seul interlocuteur.
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="glass-card group flex items-start gap-4 rounded-2xl border border-white/10 p-5 transition hover:border-[#5ce1ff40]"
          >
            <div className="mt-1 rounded-full bg-[#5ce1ff14] p-3 text-[#5ce1ff] group-hover:bg-[#5ce1ff22]">
              <pillar.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-1 text-sm text-slate-300/85">{pillar.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
