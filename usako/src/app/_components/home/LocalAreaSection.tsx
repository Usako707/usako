import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export function LocalAreaSection() {
  return (
    <section className="glass-card rounded-3xl border border-white/10 px-6 py-8 shadow-xl shadow-black/25 sm:px-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-300/80">
            <MapPin className="h-3.5 w-3.5 text-[#5ce1ff]" />
            locale + à distance
          </p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Création de site internet à Annecy et Sillingy
          </h2>
          <p className="text-slate-300/80">
            Basée à Sillingy. J&apos;accompagne les indépendants et TPE
            d&apos;Annecy, de l&apos;agglo et de Haute-Savoie — et des clients
            à distance, en France ou plus loin si le projet s&apos;y prête.
            Tout se fait par message, prototype en 72 h.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/creation-site-internet-annecy"
            className="inline-flex items-center gap-2 rounded-full border border-[#5ce1ff40] px-4 py-2.5 text-sm font-semibold text-[#d9f7ff] transition hover:border-[#5ce1ff66] hover:bg-[#5ce1ff14]"
          >
            Page Annecy
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/creation-site-internet-sillingy"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#5ce1ff55]"
          >
            Page Sillingy
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
