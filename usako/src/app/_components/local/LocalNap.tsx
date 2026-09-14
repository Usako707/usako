import Link from "next/link";
import {
  SITE_EMAIL,
  SITE_LEGAL_NAME,
  SITE_LOCALITY,
  SITE_NAME,
  SITE_REGION,
} from "@/lib/site";

export function LocalNap() {
  return (
    <section className="glass-card rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
        contact
      </p>
      <h2 className="mt-2 text-xl font-semibold text-white">
        {SITE_NAME}, créatrice web à {SITE_LOCALITY}
      </h2>
      <dl className="mt-5 space-y-3 text-sm text-slate-300/85">
        <div>
          <dt className="text-slate-400">Nom</dt>
          <dd className="text-white">{SITE_LEGAL_NAME}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Zone</dt>
          <dd className="text-white">
            {SITE_LOCALITY}, {SITE_REGION} — Annecy et alentours
          </dd>
        </div>
        <div>
          <dt className="text-slate-400">Email</dt>
          <dd>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="text-[#5ce1ff] transition hover:text-[#7fe7ff]"
            >
              {SITE_EMAIL}
            </a>
          </dd>
        </div>
      </dl>
      <p className="mt-5 text-sm text-slate-300/75">
        Échanges uniquement par message. Réponse sous 24-48 h.
      </p>
      <Link
        href="/contact"
        className="mt-6 inline-flex rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff]"
      >
        Écrire pour un projet
      </Link>
    </section>
  );
}
