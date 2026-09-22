import { MapPin } from "lucide-react";

export function LocalAreaSection() {
  return (
    <section className="glass-card rounded-3xl border border-white/10 px-6 py-8 shadow-xl shadow-black/25 sm:px-10">
      <div className="max-w-3xl space-y-3">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-300/80">
          <MapPin className="h-3.5 w-3.5 text-[#5ce1ff]" />
          locale + à distance
        </p>
        <h2 className="text-2xl font-semibold text-white sm:text-3xl">
          Développement web à Annecy, Sillingy et à distance
        </h2>
        <p className="text-slate-300/80">
          Basée à Sillingy, en Haute-Savoie. Je développe des applications
          sur mesure, des back-offices et des espaces clients sécurisés,
          pour des agences, des éditeurs et des entreprises d&apos;Annecy, de
          l&apos;agglomération et du reste de la France. Tout se suit par
          écrit.
        </p>
      </div>
    </section>
  );
}
