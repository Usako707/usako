"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewClientPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);

    const res = await fetch("/api/admin/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        company: form.get("company"),
        phone: form.get("phone"),
        notes: form.get("notes"),
      }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      const data = await res.json();
      setError(data.error || "Une erreur est survenue.");
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]";

  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10">
      <main className="mx-auto max-w-lg space-y-8">
        <header className="space-y-2">
          <Link
            href="/admin"
            className="text-sm text-[#5ce1ff] transition hover:text-[#7fe7ff]"
          >
            &larr; Retour au tableau de bord
          </Link>
          <h1 className="text-2xl font-semibold text-white">Nouveau client</h1>
        </header>

        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Nom *
              <input
                name="name"
                placeholder="Prénom Nom"
                required
                className={inputClass}
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Email *
              <input
                name="email"
                type="email"
                placeholder="client@exemple.fr"
                required
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Société
              <input
                name="company"
                placeholder="Nom de l'entreprise"
                className={inputClass}
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Téléphone
              <input
                name="phone"
                type="tel"
                placeholder="06 12 34 56 78"
                className={inputClass}
              />
            </label>
          </div>

          <label className="space-y-2 text-sm text-slate-300">
            Notes
            <textarea
              name="notes"
              rows={3}
              placeholder="Infos complémentaires, contexte, comment vous l'avez rencontré..."
              className={inputClass}
            />
          </label>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff] disabled:opacity-50"
          >
            {loading ? "Création..." : "Créer le client"}
          </button>
        </form>
      </main>
    </div>
  );
}
